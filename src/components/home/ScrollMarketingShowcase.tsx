"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { MARKETING_CARDS } from "@/data/home";
import { ServiceIcon } from "@/components/ui/ServiceIcon";

gsap.registerPlugin(ScrollTrigger);

const INITIAL_ARRANGEMENT = [
  { x: 110, y: 90, rotate: -2.5, scale: 0.86 },
  { x: 0, y: 60, rotate: 0, scale: 0.9 },
  { x: -110, y: 90, rotate: 2.5, scale: 0.86 },
  { x: 95, y: 120, rotate: 2, scale: 0.84 },
  { x: 0, y: 95, rotate: 0, scale: 0.88 },
  { x: -95, y: 120, rotate: -2, scale: 0.84 },
  { x: 0, y: 110, rotate: 0, scale: 0.88 },
];

export function ScrollMarketingShowcase() {
  const sectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference) and (min-width: 1024px)",
      () => {
        const cards = gsap.utils.toArray<HTMLElement>(
          "[data-marketing-card]",
          el
        );
        gsap.fromTo(
          cards,
          {
            x: (i) => INITIAL_ARRANGEMENT[i]?.x ?? 0,
            y: (i) => INITIAL_ARRANGEMENT[i]?.y ?? 80,
            rotate: (i) => INITIAL_ARRANGEMENT[i]?.rotate ?? 0,
            scale: (i) => INITIAL_ARRANGEMENT[i]?.scale ?? 0.88,
            opacity: 0.25,
          },
          {
            x: 0,
            y: 0,
            rotate: 0,
            scale: 1,
            opacity: 1,
            stagger: 0.05,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 95%",
              end: "center 68%",
              scrub: 0.55,
              invalidateOnRefresh: true,
            },
          }
        );
      }
    );

    mm.add(
      "(prefers-reduced-motion: no-preference) and (max-width: 1023px)",
      () => {
        const cards = gsap.utils.toArray<HTMLElement>(
          "[data-marketing-card]",
          el
        );
        cards.forEach((card) => {
          gsap.fromTo(
            card,
            { y: 54, scale: 0.92, opacity: 0.25 },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: card,
                start: "top 94%",
                end: "top 64%",
                scrub: 0.45,
                invalidateOnRefresh: true,
              },
            }
          );
        });
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <div
      ref={sectionRef}
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
    >
      {MARKETING_CARDS.map((card, idx) => (
        <div
          key={card.href}
          data-marketing-card
          style={{ zIndex: 10 - idx }}
          className={`will-change-transform h-full ${
            idx === MARKETING_CARDS.length - 1 ? "sm:col-span-2 lg:col-span-1" : ""
          }`}
        >
          <Link
            href={card.href}
            className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-7 shadow-xs transition-[border-color,box-shadow,transform,background-color] duration-200 hover:-translate-y-1.5 hover:border-blue-500/60 hover:shadow-xl active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-white/10 dark:bg-[#0d1220] dark:hover:border-blue-400/50 dark:hover:bg-[#11182c]"
          >
            {/* Subtle top hairline accent */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-blue-500/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />

            <div>
              <div className="mb-6 flex items-center justify-between">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-blue-600 transition-colors duration-200 group-hover:bg-blue-600 group-hover:text-white dark:bg-white/[0.06] dark:text-blue-400 dark:group-hover:bg-blue-500 dark:group-hover:text-white">
                  <ServiceIcon name={card.icon} className="h-5 w-5" />
                </div>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 text-slate-400 transition-all duration-200 group-hover:border-blue-500/40 group-hover:bg-blue-50 group-hover:text-blue-600 dark:border-white/10 dark:text-slate-500 dark:group-hover:border-blue-400/40 dark:group-hover:bg-blue-500/15 dark:group-hover:text-blue-300">
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </span>
              </div>

              <h4 className="text-xl font-semibold tracking-tight text-slate-900 dark:text-white">
                {card.title}
              </h4>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {card.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {card.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 dark:bg-white/[0.06] dark:text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-blue-600 dark:border-white/10 dark:text-blue-400">
              <span>{card.cta}</span>
              <span className="font-mono text-slate-400 dark:text-slate-500">
                0{idx + 1}
              </span>
            </div>
          </Link>
        </div>
      ))}
    </div>
  );
}
