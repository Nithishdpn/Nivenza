import { NextResponse, type NextRequest } from "next/server";
import {
  consultPayloadSchema,
  contactPayloadSchema,
} from "@/lib/validation/contact";
import {
  MailConfigError,
  sendContactEmail,
} from "@/lib/email/send-contact-email";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS_PER_WINDOW = 5;
const requestLog = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (requestLog.get(ip) ?? []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= MAX_REQUESTS_PER_WINDOW) {
    requestLog.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  requestLog.set(ip, timestamps);
  return false;
}

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Too many requests. Please wait a few minutes before submitting again.",
        },
        { status: 429 }
      );
    }

    const body = (await request.json()) as Record<string, unknown>;

    // Silent success for honeypot spam trap
    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true });
    }

    if (body.inquiryType === "consult") {
      const parsed = consultPayloadSchema.safeParse(body);
      if (!parsed.success) {
        return NextResponse.json(
          {
            ok: false,
            error:
              parsed.error.issues[0]?.message ||
              "Please enter a valid email address.",
          },
          { status: 400 }
        );
      }

      await sendContactEmail({
        inquiryType: "consult",
        firstName: "Consultation Lead",
        lastName: "",
        email: parsed.data.email,
        phone: "",
        message: "Requested a consultation from the PJN Technologies homepage.",
      });

      return NextResponse.json({ ok: true });
    }

    const parsed = contactPayloadSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error:
            parsed.error.issues[0]?.message ||
            "Please check the required fields and try again.",
        },
        { status: 400 }
      );
    }

    if (
      parsed.data.inquiryType !== "careers" &&
      parsed.data.phone.trim().length < 5
    ) {
      return NextResponse.json(
        { ok: false, error: "Phone number is required." },
        { status: 400 }
      );
    }

    await sendContactEmail({
      inquiryType: parsed.data.inquiryType,
      firstName: parsed.data.firstName,
      lastName: parsed.data.lastName,
      email: parsed.data.email,
      phone: parsed.data.phone,
      roleInterest: parsed.data.roleInterest,
      portfolioUrl: parsed.data.portfolioUrl,
      message: parsed.data.message,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Contact submission error:", err);

    if (err instanceof MailConfigError) {
      return NextResponse.json(
        { ok: false, error: err.message },
        { status: 503 }
      );
    }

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
