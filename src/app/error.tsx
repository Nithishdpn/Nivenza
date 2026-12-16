"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Global error boundary caught:", error);
  }, [error]);

  return (
    <section className="mx-auto max-w-xl px-4 sm:px-6 py-24 text-center">
      <h1 className="text-3xl font-semibold text-slate-900 dark:text-white">
        Something went wrong
      </h1>
      <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400">
        An unexpected error occurred while loading this page.
      </p>
      <div className="mt-7 flex justify-center gap-3">
        <button
          type="button"
          suppressHydrationWarning
          onClick={reset}
          className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-500"
        >
          Try again
        </button>
        <Link
          href="/"
          className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10"
        >
          Go Home
        </Link>
      </div>
    </section>
  );
}
