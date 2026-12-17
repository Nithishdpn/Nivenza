"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Loader2 } from "lucide-react";
import { triggerSuccessHaptic } from "@/lib/utils/haptics";
import {
  consultPayloadSchema,
  extractZodFieldErrors,
  type ValidationFieldErrors,
} from "@/lib/validation/contact";

function createIdempotencyKey(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export function ConsultCtaForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [fieldErrors, setFieldErrors] = useState<ValidationFieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "error">("idle");
  const [errorText, setErrorText] = useState("");
  const emailInputRef = useRef<HTMLInputElement | null>(null);
  const idempotencyKeyRef = useRef<string>(createIdempotencyKey());

  useEffect(() => {
    router.prefetch("/thank-you");
  }, [router]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return;

    const payload = {
      inquiryType: "consult" as const,
      email,
      website,
      idempotencyKey: idempotencyKeyRef.current,
    };

    const parsed = consultPayloadSchema.safeParse(payload);
    if (!parsed.success) {
      setFieldErrors(extractZodFieldErrors(parsed.error));
      setErrorText("");
      setStatus("idle");
      emailInputRef.current?.focus();
      return;
    }

    setFieldErrors({});
    setStatus("submitting");
    setErrorText("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        fieldErrors?: ValidationFieldErrors;
      };
      if (!res.ok || !data.ok) {
        if (data.fieldErrors && Object.keys(data.fieldErrors).length > 0) {
          setFieldErrors(data.fieldErrors);
          setErrorText("");
          setStatus("idle");
          emailInputRef.current?.focus();
          return;
        }
        setStatus("error");
        setErrorText(
          data.error || "Unable to submit right now. Please use /Contact."
        );
        return;
      }

      triggerSuccessHaptic();
      setEmail("");
      setWebsite("");
      setFieldErrors({});
      idempotencyKeyRef.current = createIdempotencyKey();
      router.push("/thank-you");
    } catch {
      setStatus("error");
      setErrorText("Network error. Please try again.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3" noValidate>
      <div className="hidden" aria-hidden="true">
        <label htmlFor="consult-website">Website</label>
        <input
          id="consult-website"
          type="text"
          suppressHydrationWarning
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto">
        <div className="flex-1 text-left">
          <label htmlFor="consult-email" className="sr-only">
            Work or personal email address
          </label>
          <input
            ref={emailInputRef}
            id="consult-email"
            name="email"
            type="email"
            suppressHydrationWarning
            required
            autoComplete="email"
            placeholder="Your email address"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              idempotencyKeyRef.current = createIdempotencyKey();
              if (fieldErrors.email) {
                setFieldErrors((prev) => {
                  const next = { ...prev };
                  delete next.email;
                  return next;
                });
              }
            }}
            aria-invalid={fieldErrors.email ? true : undefined}
            aria-describedby={fieldErrors.email ? "consult-email-error" : undefined}
            className={`w-full rounded-lg border px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 dark:bg-white/5 dark:text-white dark:placeholder-slate-500 ${
              fieldErrors.email
                ? "border-red-500 bg-white focus:border-red-500 focus:ring-red-500/20 dark:border-red-500/70 dark:focus:border-red-400 dark:focus:ring-red-400/20"
                : "border-slate-300 bg-white focus:border-blue-500 focus:ring-blue-500/30 dark:border-white/15"
            }`}
          />
          {fieldErrors.email && (
            <p
              id="consult-email-error"
              role="alert"
              className="mt-1.5 text-xs text-red-600 dark:text-red-400"
            >
              {fieldErrors.email}
            </p>
          )}
        </div>
        <button
          type="submit"
          suppressHydrationWarning
          disabled={status === "submitting"}
          className="inline-flex h-[46px] shrink-0 sm:self-start items-center justify-center gap-2 rounded-lg bg-slate-900 px-6 py-3 text-sm font-medium text-white transition-all hover:bg-slate-800 disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Sending...
            </>
          ) : (
            <>
              Request a consult
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>
      </div>

      {status === "error" && errorText && (
        <p role="alert" className="text-sm text-red-600 dark:text-red-400">
          {errorText}
        </p>
      )}
    </form>
  );
}
