import { after, NextResponse, type NextRequest } from "next/server";
import {
  consultPayloadSchema,
  contactPayloadSchema,
  extractZodFieldErrors,
  normalizeSafeHttpUrl,
  type LeadRecord,
} from "@/lib/validation/contact";
import {
  MailConfigError,
  sendContactEmail,
} from "@/lib/email/send-contact-email";
import { logLeadToSheet, SheetConfigError } from "@/lib/sheets/log-to-sheet";
import {
  RateLimitBackendError,
  acquireSubmissionLocks,
  buildRateLimitHeaders,
  checkIpAbuseLimit,
  consumeFormSubmissionQuota,
  releaseSubmissionLocks,
} from "@/lib/rate-limit/contact-rate-limit";

function extractClientIp(request: NextRequest): string {
  const vercelForwarded = request.headers
    .get("x-vercel-forwarded-for")
    ?.split(",")[0]
    ?.trim();
  if (vercelForwarded) return vercelForwarded;

  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;

  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const parts = forwarded
      .split(",")
      .map((part) => part.trim())
      .filter(Boolean);
    if (parts.length > 0) return parts[0];
  }

  return "unknown";
}

function getSafeErrorName(reason: unknown): string {
  if (reason instanceof Error) {
    return `${reason.name}: ${reason.message}`;
  }
  return "Unknown error";
}

export async function POST(request: NextRequest) {
  try {
    const ip = extractClientIp(request);

    // Pre-validation distributed abuse guard protects against raw request floods without penalizing normal typo retries
    const abuseCheck = await checkIpAbuseLimit(ip);
    if (abuseCheck.limited) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Too many requests. Please wait a few minutes before submitting again.",
        },
        { status: 429, headers: buildRateLimitHeaders(abuseCheck) }
      );
    }

    let body: Record<string, unknown>;
    try {
      body = (await request.json()) as Record<string, unknown>;
      if (!body || typeof body !== "object" || Array.isArray(body)) {
        return NextResponse.json(
          { ok: false, error: "Invalid request payload." },
          { status: 400 }
        );
      }
    } catch {
      return NextResponse.json(
        { ok: false, error: "Invalid JSON payload." },
        { status: 400 }
      );
    }

    // Silent success for honeypot spam trap
    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true });
    }

    let lead: LeadRecord;
    let idempotencyKey = "";

    if (body.inquiryType === "consult") {
      const parsed = consultPayloadSchema.safeParse(body);
      if (!parsed.success) {
        const fieldErrors = extractZodFieldErrors(parsed.error);
        return NextResponse.json(
          {
            ok: false,
            error:
              parsed.error.issues[0]?.message ||
              "Please enter a valid email address.",
            fieldErrors,
          },
          { status: 400 }
        );
      }

      idempotencyKey = parsed.data.idempotencyKey;
      lead = {
        timestamp: new Date().toISOString(),
        inquiryType: "consult",
        firstName: "Consultation Lead",
        lastName: "",
        email: parsed.data.email,
        phone: "",
        position: "",
        roleInterest: "",
        portfolioUrl: "",
        message: "Requested a consultation from the PJN Technologies homepage.",
      };
    } else {
      const parsed = contactPayloadSchema.safeParse(body);
      if (!parsed.success) {
        const fieldErrors = extractZodFieldErrors(parsed.error);
        return NextResponse.json(
          {
            ok: false,
            error:
              parsed.error.issues[0]?.message ||
              "Please check the required fields and try again.",
            fieldErrors,
          },
          { status: 400 }
        );
      }

      const safePortfolioUrl = parsed.data.portfolioUrl
        ? normalizeSafeHttpUrl(parsed.data.portfolioUrl) || ""
        : "";

      idempotencyKey = parsed.data.idempotencyKey;
      lead = {
        timestamp: new Date().toISOString(),
        inquiryType: parsed.data.inquiryType,
        firstName: parsed.data.firstName,
        lastName: parsed.data.lastName,
        email: parsed.data.email,
        phone: parsed.data.phone,
        position: parsed.data.position,
        roleInterest: parsed.data.roleInterest,
        portfolioUrl: safePortfolioUrl,
        message: parsed.data.message,
      };
    }

    // Atomic distributed idempotency & duplicate-payload locks prevent concurrent/repeated double sends
    const lockHandle = await acquireSubmissionLocks(ip, idempotencyKey, lead);
    if (!lockHandle.acquired) {
      return NextResponse.json({ ok: true, deduplicated: true });
    }

    // Atomic per-form submission rate limit: only reached by validated, non-duplicate submissions
    let formCheck;
    try {
      formCheck = await consumeFormSubmissionQuota(lead.inquiryType, ip);
    } catch (rateErr) {
      await releaseSubmissionLocks(lockHandle);
      throw rateErr;
    }

    if (formCheck.limited) {
      await releaseSubmissionLocks(lockHandle);
      return NextResponse.json(
        {
          ok: false,
          error:
            "Too many submissions for this form. Please wait a few minutes before submitting again.",
        },
        { status: 429, headers: buildRateLimitHeaders(formCheck) }
      );
    }

    const emailPromise = sendContactEmail(lead);
    const sheetPromise = logLeadToSheet(lead);
    const settledPromise = Promise.allSettled([emailPromise, sheetPromise]);

    // Ensure background logging/completion stays alive and logs any partial failure
    const inspectResults = async () => {
      const [emailResult, sheetResult] = await settledPromise;
      if (emailResult.status === "rejected") {
        console.error(
          "Email delivery failed:",
          getSafeErrorName(emailResult.reason)
        );
      }
      if (sheetResult.status === "rejected") {
        console.error(
          "Google Sheets logging failed:",
          getSafeErrorName(sheetResult.reason)
        );
      }
      return { emailResult, sheetResult };
    };

    try {
      after(inspectResults);
    } catch {
      void inspectResults();
    }

    try {
      // Respond as soon as at least one channel (Gmail or Google Sheets) succeeds
      await Promise.any([emailPromise, sheetPromise]);
      return NextResponse.json({ ok: true });
    } catch {
      await releaseSubmissionLocks(lockHandle);
      const { emailResult, sheetResult } = await inspectResults();

      const bothUnconfigured =
        emailResult.status === "rejected" &&
        sheetResult.status === "rejected" &&
        emailResult.reason instanceof MailConfigError &&
        sheetResult.reason instanceof SheetConfigError;

      if (bothUnconfigured) {
        return NextResponse.json(
          {
            ok: false,
            error:
              "Submission service is not configured on the server yet. Please email contact@pjntech.com directly.",
          },
          { status: 503 }
        );
      }

      return NextResponse.json(
        {
          ok: false,
          error:
            "Unable to send your message at the moment. Please try again shortly or email contact@pjntech.com.",
        },
        { status: 502 }
      );
    }
  } catch (err) {
    if (err instanceof RateLimitBackendError) {
      console.error("Distributed rate limiter unavailable:", err.name);
      return NextResponse.json(
        {
          ok: false,
          error:
            "Submission protection service is temporarily unavailable. Please try again shortly or email contact@pjntech.com.",
        },
        { status: 503 }
      );
    }
    console.error("Unexpected contact API error:", getSafeErrorName(err));
    return NextResponse.json(
      {
        ok: false,
        error:
          "Unable to send your message at the moment. Please try again shortly or email contact@pjntech.com.",
      },
      { status: 500 }
    );
  }
}
