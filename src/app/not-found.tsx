import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "404 — Page Not Found | PJN Technologies",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <section className="mx-auto max-w-2xl px-4 sm:px-6 py-24 text-center">
      <p className="text-sm font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400">
        404 — Page Not Found
      </p>
      <h1 className="mt-3 text-4xl sm:text-5xl font-semibold tracking-tight text-slate-900 dark:text-white">
        We couldn&apos;t find that page
      </h1>
      <p className="mt-4 text-slate-600 dark:text-slate-400">
        The link may have moved or been typed incorrectly. Explore our services
        or return to the homepage.
      </p>
      <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3.5">
        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-6 py-3 text-sm font-medium text-white hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Home
        </Link>
        <Link
          href="/Contact"
          className="rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10"
        >
          Contact Us
        </Link>
      </div>
    </section>
  );
}
