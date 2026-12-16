"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Loader2 } from "lucide-react";

interface ContactFormProps {
  mode?: "contact" | "getstart" | "careers";
  heading?: string;
  submitLabel?: string;
}

export function ContactForm({
  mode = "contact",
  heading = "We Are Happy to Help You!",
  submitLabel = "Send Enquiry",
}: ContactFormProps) {
  const router = useRouter();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [roleInterest, setRoleInterest] = useState("");
  const [portfolioUrl, setPortfolioUrl] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<{
    type: "idle" | "submitting" | "error";
    text?: string;
  }>({ type: "idle" });

  const isCareers = mode === "careers";

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus({ type: "submitting" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          inquiryType: mode,
          firstName,
          lastName,
          email,
          phone,
          roleInterest: isCareers ? roleInterest : "",
          portfolioUrl: isCareers ? portfolioUrl : "",
          message,
          website,
        }),
      });

      const data = (await res.json()) as { ok?: boolean; error?: string };

      if (!res.ok || !data.ok) {
        setStatus({
          type: "error",
          text:
            data.error ||
            "We could not submit your request right now. Please try again or email contact@pjntech.com.",
        });
        return;
      }

      router.push("/thank-you");
    } catch {
      setStatus({
        type: "error",
        text: "Network error while submitting the form. Please try again or email contact@pjntech.com.",
      });
    }
  }

  const inputClassName =
    "w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30 dark:border-white/15 dark:bg-white/5 dark:text-white dark:placeholder-slate-500 dark:focus:border-blue-400";

  const labelClassName =
    "mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300";

  return (
    <div>
      <h2 className="text-xl sm:text-2xl font-semibold text-slate-900 dark:text-white mb-6">
        {heading}
      </h2>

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
              id={`firstName-${mode}`}
              name="firstName"
              type="text"
              suppressHydrationWarning
              required
              autoComplete="given-name"
              placeholder="First Name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              className={inputClassName}
            />
          </div>
          <div>
            <label htmlFor={`lastName-${mode}`} className={labelClassName}>
              Last Name
            </label>
            <input
              id={`lastName-${mode}`}
              name="lastName"
              type="text"
              suppressHydrationWarning
              autoComplete="family-name"
              placeholder="Last Name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              className={inputClassName}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor={`email-${mode}`} className={labelClassName}>
              Email <span className="text-red-500">*</span>
            </label>
            <input
              id={`email-${mode}`}
              name="email"
              type="email"
              suppressHydrationWarning
              required
              autoComplete="email"
              placeholder="you@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={inputClassName}
            />
          </div>
          <div>
            <label htmlFor={`phone-${mode}`} className={labelClassName}>
              Phone Number{" "}
              {!isCareers && <span className="text-red-500">*</span>}
            </label>
            <input
              id={`phone-${mode}`}
              name="phone"
              type="tel"
              suppressHydrationWarning
              required={!isCareers}
              autoComplete="tel"
              placeholder="+1 (555) 000-0000"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className={inputClassName}
            />
          </div>
        </div>

        {isCareers && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="careers-role" className={labelClassName}>
                Area of Interest
              </label>
              <input
                id="careers-role"
                name="roleInterest"
                type="text"
                suppressHydrationWarning
                placeholder="e.g. Full-Stack Engineering, AI, Design"
                value={roleInterest}
                onChange={(e) => setRoleInterest(e.target.value)}
                className={inputClassName}
              />
            </div>
            <div>
              <label htmlFor="careers-portfolio" className={labelClassName}>
                LinkedIn / Portfolio / Resume Link
              </label>
              <input
                id="careers-portfolio"
                name="portfolioUrl"
                type="url"
                suppressHydrationWarning
                placeholder="https://linkedin.com/in/..."
                value={portfolioUrl}
                onChange={(e) => setPortfolioUrl(e.target.value)}
                className={inputClassName}
              />
            </div>
          </div>
        )}

        <div>
          <label htmlFor={`message-${mode}`} className={labelClassName}>
            {isCareers ? "Tell Us About Yourself" : "Tell Us More"}
          </label>
          <textarea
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
            onChange={(e) => setMessage(e.target.value)}
            className={`${inputClassName} resize-y`}
          />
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
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-3 text-sm font-medium text-white shadow-sm transition-all hover:from-blue-500 hover:to-indigo-500 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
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
