"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQS } from "@/data/home";

function supportsTrueHover(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

export function FaqAccordion() {
  const [pinnedIndex, setPinnedIndex] = useState<number | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [suppressedHoverIndex, setSuppressedHoverIndex] = useState<number | null>(null);

  return (
    <div className="space-y-3">
      {FAQS.map((faq, idx) => {
        const isPinned = pinnedIndex === idx;
        const isHovered = hoveredIndex === idx && suppressedHoverIndex !== idx;
        const isOpen = isPinned || isHovered;
        const panelId = `faq-panel-${idx}`;
        const triggerId = `faq-trigger-${idx}`;

        return (
          <div
            key={faq.question}
            onMouseEnter={() => {
              if (supportsTrueHover()) {
                setHoveredIndex(idx);
              }
            }}
            onMouseLeave={() => {
              setHoveredIndex((prev) => (prev === idx ? null : prev));
              setSuppressedHoverIndex((prev) => (prev === idx ? null : prev));
            }}
            className={`rounded-[22px] border transition-colors duration-200 dark:bg-[#151517] dark:shadow-[0_6px_18px_rgba(0,0,0,0.067),inset_0_0_0_1px_rgba(255,255,255,0.075)] ${
              isOpen
                ? "border-purple-400/60 bg-white shadow-sm dark:border-white/20"
                : "border-slate-200/90 bg-white/95 hover:border-slate-300 dark:border-transparent dark:hover:shadow-[0_6px_18px_rgba(0,0,0,0.12),inset_0_0_0_1px_rgba(255,255,255,0.14)]"
            }`}
          >
            <h3 className="m-0">
              <button
                id={triggerId}
                type="button"
                suppressHydrationWarning
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => {
                  if (isPinned) {
                    setPinnedIndex(null);
                    setHoveredIndex(null);
                    setSuppressedHoverIndex(idx);
                  } else {
                    setPinnedIndex(idx);
                    setSuppressedHoverIndex(null);
                  }
                }}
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
