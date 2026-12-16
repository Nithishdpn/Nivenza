import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft, AlertCircle } from "lucide-react";
import { LEGAL_LINKS, SITE_CONFIG } from "@/data/site";

interface LegalDocumentLayoutProps {
  title: string;
  lastUpdated: string;
  currentPath: string;
  children: ReactNode;
}

export function LegalDocumentLayout({
  title,
  lastUpdated,
  currentPath,
  children,
}: LegalDocumentLayoutProps) {
  return (
    <article className="mx-auto max-w-3xl px-4 sm:px-6 py-12 sm:py-16">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Home
        </Link>

        <nav aria-label="Legal documents" className="flex flex-wrap gap-3 text-xs">
          {LEGAL_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-md px-2.5 py-1 font-medium transition-colors ${
                item.href === currentPath
                  ? "bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300"
                  : "text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-white/10"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>

      <header className="border-b border-slate-200 pb-6 dark:border-white/10">
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 dark:text-white">
          {title}
        </h1>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          Last Updated: <time dateTime="2026-12-14">{lastUpdated}</time> •{" "}
          {SITE_CONFIG.legalName}
        </p>
      </header>

      <div
        role="note"
        className="mt-6 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/80 p-4 text-xs sm:text-sm text-amber-900 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200"
      >
        <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
        <p>
          <strong>Review Notice:</strong> Bracketed fields below (such as
          registered physical address, governing jurisdiction, and data-retention
          timelines) are placeholders that require confirmation and legal
          sign-off from {SITE_CONFIG.legalName} prior to final production
          publication.
        </p>
      </div>

      <div className="mt-8 space-y-8 text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-slate-900 [&_h2]:dark:text-white [&_h2]:mb-3 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-2">
        {children}
      </div>

      <footer className="mt-12 border-t border-slate-200 pt-6 flex flex-wrap items-center justify-between gap-4 text-sm dark:border-white/10">
        <p className="text-slate-600 dark:text-slate-400">
          Questions? Email{" "}
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="font-medium text-blue-600 hover:underline dark:text-blue-400"
          >
            {SITE_CONFIG.email}
          </a>
        </p>
        <Link
          href="/Contact"
          className="font-medium text-blue-600 hover:underline dark:text-blue-400"
        >
          Contact Us →
        </Link>
      </footer>
    </article>
  );
}
