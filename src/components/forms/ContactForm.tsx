"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Loader2 } from "lucide-react";
import { triggerSuccessHaptic } from "@/lib/utils/haptics";
import {
  contactPayloadSchema,
  extractZodFieldErrors,
  type ValidationFieldErrors,
} from "@/lib/validation/contact";

const FIELD_ORDER = [
  "firstName",
  "lastName",
  "email",
  "phone",
  "position",
  "roleInterest",
  "portfolioUrl",
  "message",
] as const;

type ContactFieldName = (typeof FIELD_ORDER)[number];

function createIdempotencyKey(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

interface ContactFormProps {
  mode?: "contact" | "getstart" | "careers";
  heading?: string;
  submitLabel?: string;
  selectedPosition?: string;
  positionOptions?: string[];
}

export function ContactForm({
  mode = "contact",
  heading = "We Are Happy to Help You!",
  submitLabel = "Send Enquiry",
  selectedPosition = "",
  positionOptions = [],
}: ContactFormProps) {
  const router = useRouter();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [position, setPosition] = useState(
    selectedPosition || "General Application"
  );
  const [roleInterest, setRoleInterest] = useState("");
  const [portfolioUrl, setPortfolioUrl] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [fieldErrors, setFieldErrors] = useState<ValidationFieldErrors>({});
  const [status, setStatus] = useState<{
    type: "idle" | "submitting" | "error";
    text?: string;
  }>({ type: "idle" });
  const fieldRefs = useRef<
    Partial<
      Record<
        ContactFieldName,
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | null
      >
    >
  >({});
  const idempotencyKeyRef = useRef<string>(createIdempotencyKey());

  const isCareers = mode === "careers";

  function clearFieldError(field: ContactFieldName) {
    idempotencyKeyRef.current = createIdempotencyKey();
    setFieldErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  function focusFirstInvalidField(errors: ValidationFieldErrors) {
    const firstField = FIELD_ORDER.find((field) => Boolean(errors[field]));
    if (firstField) {
      fieldRefs.current[firstField]?.focus();
    }
  }

  useEffect(() => {
    router.prefetch("/thank-you");
  }, [router]);

  useEffect(() => {
    if (selectedPosition) {
      setPosition(selectedPosition);
      clearFieldError("position");
    }
  }, [selectedPosition]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status.type === "submitting") return;

    const payload = {
      inquiryType: mode,
      firstName,
      lastName,
      email,
      phone,
      position: isCareers ? position : "",
      roleInterest: isCareers ? roleInterest : "",
      portfolioUrl: isCareers ? portfolioUrl : "",
      message,
      website,
      idempotencyKey: idempotencyKeyRef.current,
    };

    const parsed = contactPayloadSchema.safeParse(payload);
    if (!parsed.success) {
      const nextErrors = extractZodFieldErrors(parsed.error);
      setFieldErrors(nextErrors);
      setStatus({ type: "idle" });
      focusFirstInvalidField(nextErrors);
      return;
    }

    setFieldErrors({});
    setStatus({ type: "submitting" });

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
          setStatus({ type: "idle" });
          focusFirstInvalidField(data.fieldErrors);
          return;
        }
        setStatus({
          type: "error",
          text:
            data.error ||
            "We could not submit your request right now. Please try again or email contact@pjntech.com.",
        });
        return;
      }

      triggerSuccessHaptic();
      setFirstName("");
      setLastName("");
      setEmail("");
      setPhone("");
      setPosition("General Application");
      setRoleInterest("");
      setPortfolioUrl("");
      setMessage("");
      setWebsite("");
      setFieldErrors({});
      idempotencyKeyRef.current = createIdempotencyKey();
      router.push("/thank-you");
    } catch {
      setStatus({
        type: "error",
        text: "Network error while submitting the form. Please try again or email contact@pjntech.com.",
      });
    }
  }

  const baseInputClassName =
    "w-full rounded-[12px] border border-slate-300/90 bg-white/95 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 shadow-2xs transition-all focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 dark:border-white/[0.1] dark:bg-[#151517]/95 dark:text-[#fafafa] dark:placeholder-[#a4a4ab]/70 dark:focus:border-cyan-500 dark:focus:ring-cyan-500/20";

  const errorInputClassName =
    "w-full rounded-[12px] border border-red-500 bg-white/95 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 shadow-2xs transition-all focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/20 dark:border-red-500/70 dark:bg-[#151517]/95 dark:text-[#fafafa] dark:placeholder-[#a4a4ab]/70 dark:focus:border-red-400 dark:focus:ring-red-400/20";

  const getInputClass = (field: ContactFieldName, extra = "") => {
    const base = fieldErrors[field] ? errorInputClassName : baseInputClassName;
    return extra ? `${base} ${extra}` : base;
  };

  const getFieldAriaProps = (field: ContactFieldName) => ({
    "aria-invalid": fieldErrors[field] ? true : undefined,
    "aria-describedby": fieldErrors[field] ? `${field}-${mode}-error` : undefined,
  });

  const renderFieldError = (field: ContactFieldName) =>
    fieldErrors[field] ? (
      <p
        id={`${field}-${mode}-error`}
        role="alert"
        className="mt-1.5 text-xs text-red-600 dark:text-red-400"
      >
        {fieldErrors[field]}
      </p>
    ) : null;

  const labelClassName =
    "mb-1.5 block font-mono text-[11px] font-medium uppercase tracking-wider text-slate-600 dark:text-[#a4a4ab]";

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl sm:text-2xl font-medium tracking-[-0.02em] text-slate-950 dark:text-[#fafafa]">
          {heading}
        </h2>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" aria-hidden="true" />
          24h Reply
        </span>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        {/* Honeypot anti-spam field hidden from humans */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor={`website-${mode}`}>Website</label>
          <input
            id={`website-${mode}`}
            name="website"
            type="text"
            suppressHydrationWarning
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor={`firstName-${mode}`} className={labelClassName}>
              First Name <span className="text-red-500">*</span>
            </label>
            <input
              ref={(el) => {
                fieldRefs.current.firstName = el;
              }}
              id={`firstName-${mode}`}
              name="firstName"
              type="text"
              suppressHydrationWarning
              required
              autoComplete="given-name"
              placeholder="First Name"
              value={firstName}
              onChange={(e) => {
                setFirstName(e.target.value);
                clearFieldError("firstName");
              }}
              {...getFieldAriaProps("firstName")}
              className={getInputClass("firstName")}
            />
            {renderFieldError("firstName")}
          </div>
          <div>
            <label htmlFor={`lastName-${mode}`} className={labelClassName}>
              Last Name
            </label>
            <input
              ref={(el) => {
                fieldRefs.current.lastName = el;
              }}
              id={`lastName-${mode}`}
              name="lastName"
              type="text"
              suppressHydrationWarning
              autoComplete="family-name"
              placeholder="Last Name"
              value={lastName}
              onChange={(e) => {
                setLastName(e.target.value);
                clearFieldError("lastName");
              }}
              {...getFieldAriaProps("lastName")}
              className={getInputClass("lastName")}
            />
            {renderFieldError("lastName")}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor={`email-${mode}`} className={labelClassName}>
              Email <span className="text-red-500">*</span>
            </label>
            <input
              ref={(el) => {
                fieldRefs.current.email = el;
              }}
              id={`email-${mode}`}
              name="email"
              type="email"
              suppressHydrationWarning
              required
              autoComplete="email"
              placeholder="you@company.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                clearFieldError("email");
              }}
              {...getFieldAriaProps("email")}
              className={getInputClass("email")}
            />
            {renderFieldError("email")}
          </div>
          <div>
            <label htmlFor={`phone-${mode}`} className={labelClassName}>
              Phone Number{" "}
              {!isCareers && <span className="text-red-500">*</span>}
            </label>
            <input
              ref={(el) => {
                fieldRefs.current.phone = el;
              }}
              id={`phone-${mode}`}
              name="phone"
              type="tel"
              suppressHydrationWarning
              required={!isCareers}
              autoComplete="tel"
              placeholder="+91 98765 43210"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                clearFieldError("phone");
              }}
              {...getFieldAriaProps("phone")}
              className={getInputClass("phone")}
            />
            {renderFieldError("phone")}
          </div>
        </div>

        {isCareers && (
          <div className="space-y-4">
            <div>
              <label htmlFor="careers-position" className={labelClassName}>
                Position Applying For <span className="text-red-500">*</span>
              </label>
              <select
                ref={(el) => {
                  fieldRefs.current.position = el;
                }}
                id="careers-position"
                name="position"
                suppressHydrationWarning
                value={position}
                onChange={(e) => {
                  setPosition(e.target.value);
                  clearFieldError("position");
                }}
                {...getFieldAriaProps("position")}
                className={getInputClass("position")}
              >
                <option value="General Application" className="dark:bg-[#0d1324]">
                  General Application
                </option>
                {positionOptions.map((roleName) => (
                  <option
                    key={roleName}
                    value={roleName}
                    className="dark:bg-[#0d1324]"
                  >
                    {roleName}
                  </option>
                ))}
              </select>
              {renderFieldError("position")}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="careers-role" className={labelClassName}>
                  Area of Interest
                </label>
                <input
                  ref={(el) => {
                    fieldRefs.current.roleInterest = el;
                  }}
                  id="careers-role"
                  name="roleInterest"
                  type="text"
                  suppressHydrationWarning
                  placeholder="e.g. Full-Stack Engineering, AI, Design"
                  value={roleInterest}
                  onChange={(e) => {
                    setRoleInterest(e.target.value);
                    clearFieldError("roleInterest");
                  }}
                  {...getFieldAriaProps("roleInterest")}
                  className={getInputClass("roleInterest")}
                />
                {renderFieldError("roleInterest")}
              </div>
              <div>
                <label htmlFor="careers-portfolio" className={labelClassName}>
                  LinkedIn / Portfolio / Resume Link
                </label>
                <input
                  ref={(el) => {
                    fieldRefs.current.portfolioUrl = el;
                  }}
                  id="careers-portfolio"
                  name="portfolioUrl"
                  type="url"
                  suppressHydrationWarning
                  placeholder="https://linkedin.com/in/..."
                  value={portfolioUrl}
                  onChange={(e) => {
                    setPortfolioUrl(e.target.value);
                    clearFieldError("portfolioUrl");
                  }}
                  {...getFieldAriaProps("portfolioUrl")}
                  className={getInputClass("portfolioUrl")}
                />
                {renderFieldError("portfolioUrl")}
              </div>
            </div>
          </div>
        )}

        <div>
          <label htmlFor={`message-${mode}`} className={labelClassName}>
            {isCareers ? "Tell Us About Yourself" : "Tell Us More"}
          </label>
          <textarea
            ref={(el) => {
              fieldRefs.current.message = el;
            }}
            id={`message-${mode}`}
            name="message"
            suppressHydrationWarning
            rows={4}
            placeholder={
              isCareers
                ? "Share your background, core skills, and what kind of problems you enjoy solving..."
                : "Share your project goals, timeline, or questions..."
            }
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              clearFieldError("message");
            }}
            {...getFieldAriaProps("message")}
            className={getInputClass("message", "resize-y")}
          />
          {renderFieldError("message")}
        </div>

        {status.type === "error" && status.text && (
          <div
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300"
          >
            {status.text}
          </div>
        )}

        <button
          type="submit"
          suppressHydrationWarning
          disabled={status.type === "submitting"}
          className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-[12px] bg-slate-950 px-5 text-sm font-medium text-white shadow-[0_6px_20px_rgba(15,23,42,0.18)] transition-all hover:-translate-y-0.5 hover:bg-slate-800 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-600 dark:bg-[#fafafa] dark:text-[#0b0b0c] dark:hover:bg-white"
        >
          {status.type === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Sending...
            </>
          ) : (
            <>
              {submitLabel}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>
      </form>
    </div>
  );
}
