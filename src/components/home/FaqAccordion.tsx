"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQS } from "@/data/home";

export function FaqAccordion() {
  const [pinnedIndex, setPinnedIndex] = useState<number | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div className="space-y-3">
      {FAQS.map((faq, idx) => {
        const isPinned = pinnedIndex === idx;
        const isOpen = isPinned || hoveredIndex === idx;
        const panelId = `faq-panel-${idx}`;
        const triggerId = `faq-trigger-${idx}`;

        return (
          <div
            key={faq.question}
            onMouseEnter={() => setHoveredIndex(idx)}
            onMouseLeave={() =>
              setHoveredIndex((prev) => (prev === idx ? null : prev))
            }
            className={`rounded-2xl border bg-white transition-colors duration-200 dark:bg-[#0b101d] ${
              isOpen
                ? "border-blue-400/60 shadow-sm dark:border-blue-400/40"
                : "border-slate-200/90 hover:border-slate-300 dark:border-white/10 dark:hover:border-white/20"
            }`}
          >
            <h3 className="m-0">
              <button
                id={triggerId}
                type="button"
                suppressHydrationWarning
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() =>
                  setPinnedIndex((prev) => (prev === idx ? null : idx))
                }
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-base sm:text-lg font-medium text-slate-900 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-2xl dark:text-white"
              >
                <span>{faq.question}</span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 transition-transform duration-300 ${
                    isOpen
                      ? "rotate-180 text-blue-600 dark:text-blue-400"
                      : "text-slate-500 dark:text-slate-400"
                  }`}
                  aria-hidden="true"
                />
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                isOpen
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="px-6 pb-5 pt-0 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
                  {faq.answer}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
