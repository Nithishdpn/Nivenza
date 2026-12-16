import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Mail } from "lucide-react";
import { SITE_URL } from "@/data/site";
import { ThankYouCountdown } from "@/components/pages/ThankYouCountdown";

export const metadata: Metadata = {
  title: "Thank You - PJN Technologies",
  description:
    "Thank you for contacting PJN Technologies. We have received your inquiry and will respond within 24 hours during business hours.",
  alternates: {
    canonical: `${SITE_URL}/thank-you`,
  },
  robots: {
    index: false,
    follow: true,
  },
};

const NEXT_STEPS = [
  "Our team reviews your inquiry",
  "We'll respond within 24 hours during business hours",
  "We'll discuss your requirements in detail",
];

export default function ThankYouPage() {
  return (
    <section className="mx-auto max-w-2xl px-4 sm:px-6 py-16 sm:py-24 text-center">
      <div className="mb-8 flex justify-center">
        <svg className="h-24 w-24" viewBox="0 0 52 52" aria-hidden="true">
          <circle
            className="checkmark-circle"
            cx="26"
            cy="26"
            r="25"
            fill="none"
            stroke="#22c55e"
            strokeWidth="2.5"
          />
          <path
            className="checkmark-check"
            fill="none"
            stroke="#22c55e"
            strokeWidth="2.5"
            d="M14.1 27.2l7.1 7.2 16.7-16.8"
          />
        </svg>
      </div>

      <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent dark:from-blue-400 dark:to-purple-400">
        Thank You!
      </h1>

      <p className="mt-4 text-lg text-slate-700 dark:text-slate-200">
        We&apos;ve received your message successfully.
      </p>

      <p className="mt-2 inline-flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
        <Mail className="h-4 w-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
        A confirmation email has been sent when configured on the mail server.
      </p>

      <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 text-left shadow-2xs dark:border-white/10 dark:bg-white/[0.04]">
        <h2 className="text-base font-semibold text-slate-900 dark:text-white mb-4">
          What Happens Next?
        </h2>
        <ol className="space-y-3">
          {NEXT_STEPS.map((step, i) => (
            <li key={step} className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-300">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-semibold text-blue-700 dark:bg-blue-500/15 dark:text-blue-300">
                {i + 1}
              </span>
              <span className="pt-0.5">{step}</span>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3.5">
        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 text-sm font-medium text-white hover:from-blue-500 hover:to-indigo-500"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Home
        </Link>
        <Link
          href="/work"
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10"
        >
          View Our Work
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      <div className="mt-8 text-sm text-slate-500 dark:text-slate-400">
        <p className="mb-2">In the meantime, explore more:</p>
        <div className="flex flex-wrap justify-center gap-5 font-medium text-blue-600 dark:text-blue-400">
          <Link href="/case-study" className="hover:underline">
            Case Studies
          </Link>
          <Link href="/Company" className="hover:underline">
            About Us
          </Link>
          <Link href="/getstart" className="hover:underline">
            Get Started
          </Link>
        </div>
      </div>

      <ThankYouCountdown />
    </section>
  );
}
