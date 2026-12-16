"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MARKETING_CARDS } from "@/data/home";
import { ReactBitsServiceCard } from "@/components/home/ReactBitsServiceCard";

gsap.registerPlugin(ScrollTrigger);

// Matches ReactBits layout: Row 1 (2 wide), Row 2 (3 compact), Row 3 (2 wide)
const MARKETING_SPANS = [
  "lg:col-span-3",
  "lg:col-span-3",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-3",
  "lg:col-span-3",
];

export function ScrollMarketingShowcase() {
  const sectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const cards = gsap.utils.toArray<HTMLElement>(
        "[data-marketing-card]",
        el
      );
      gsap.set(cards, {
        x: (i) => (i % 2 === 0 ? -30 : 30),
        y: 12,
        opacity: 0,
      });

      ScrollTrigger.batch(cards, {
        start: "top 90%",
        once: true,
        onEnter: (batch) => {
          gsap.to(batch, {
            x: 0,
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform",
          });
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <div
      ref={sectionRef}
      data-services-marketing-grid
      className="grid grid-cols-2 lg:grid-cols-6 gap-2.5 sm:gap-5 overflow-x-clip"
    >
      {MARKETING_CARDS.map((card, idx) => (
        <div
          key={card.href}
          data-marketing-card
          style={{ zIndex: 10 - idx }}
          className={`min-w-0 will-change-transform h-full ${MARKETING_SPANS[idx] ?? "lg:col-span-3"}`}
        >
          <ReactBitsServiceCard
            title={card.title}
            description={card.description}
            href={card.href}
            image={card.image}
            leftPeek={card.leftPeek}
            rightPeek={card.rightPeek}
          />
        </div>
      ))}
    </div>
  );
}
