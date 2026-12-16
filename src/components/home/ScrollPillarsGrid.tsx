"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PILLARS } from "@/data/home";
import { ServiceIcon } from "@/components/ui/ServiceIcon";

gsap.registerPlugin(ScrollTrigger);

export function ScrollPillarsGrid() {
  const gridRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-pillar-card]", el);
      gsap.fromTo(
        cards,
        {
          y: (i) => 56 + (i % 2) * 26,
          scale: 0.9,
          opacity: 0.25,
        },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          stagger: 0.08,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 95%",
            end: "center 55%",
            scrub: 0.5,
            invalidateOnRefresh: true,
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={gridRef} className="grid sm:grid-cols-2 gap-4">
      {PILLARS.map((pillar) => (
        <div key={pillar.title} data-pillar-card className="will-change-transform">
          <div className="h-full rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-1 hover:border-blue-300 hover:shadow-md dark:border-white/10 dark:bg-[#0b101d] dark:hover:border-blue-400/40">
            <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400">
              <ServiceIcon name={pillar.icon} className="h-5 w-5" />
            </div>
            <h3 className="text-base font-semibold text-slate-900 dark:text-white">
              {pillar.title}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {pillar.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
