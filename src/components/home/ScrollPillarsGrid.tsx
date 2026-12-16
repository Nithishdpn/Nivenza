"use client";

import { useEffect, useRef } from "react";
import { PILLARS } from "@/data/home";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { HomeSpotlightCard } from "@/components/home/HomeSpotlightCard";
import { setupBidirectionalCardScroll } from "@/components/home/animateBidirectionalCards";

export function ScrollPillarsGrid() {
  const gridRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;
    return setupBidirectionalCardScroll(el, "[data-pillar-card]", 40);
  }, []);

  return (
    <div
      ref={gridRef}
      data-shaping-grid
      className="grid grid-cols-2 gap-2.5 sm:gap-4 overflow-x-clip"
    >
      {PILLARS.map((pillar) => (
        <div
          key={pillar.title}
          data-pillar-card
          className="min-w-0 will-change-transform"
        >
          <HomeSpotlightCard className="group h-full rounded-[16px] sm:rounded-[22px] p-1.5 sm:p-2 transition-transform duration-200 hover:-translate-y-1">
            <div className="flex items-center justify-between rounded-[12px] sm:rounded-[14px] border border-slate-900/[0.06] bg-slate-950/[0.035] px-2.5 py-2 sm:px-4 sm:py-2.5 dark:border-white/[0.075] dark:bg-[#0b0b0c]">
              <span className="inline-flex h-6 w-6 sm:h-7 sm:w-7 items-center justify-center rounded-lg bg-blue-500/10 text-blue-700 dark:bg-white/[0.06] dark:text-[#fafafa]">
                <ServiceIcon
                  name={pillar.icon}
                  className="h-3.5 w-3.5 sm:h-4 sm:w-4"
                />
              </span>
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-orange-500 transition-transform duration-200 group-hover:scale-125"
              />
            </div>

            <div className="px-2.5 pt-2.5 pb-3 sm:px-4 sm:pt-4 sm:pb-5">
              <h3 className="text-[13.5px] sm:text-[17px] font-medium tracking-[-0.02em] leading-snug text-slate-950 dark:text-[#fafafa]">
                {pillar.title}
              </h3>
              <p className="mt-1 sm:mt-2 text-[11.5px] sm:text-[14px] leading-snug sm:leading-[1.55] text-slate-600 dark:text-[#a4a4ab]">
                {pillar.description}
              </p>
            </div>
          </HomeSpotlightCard>
        </div>
      ))}
    </div>
  );
}
