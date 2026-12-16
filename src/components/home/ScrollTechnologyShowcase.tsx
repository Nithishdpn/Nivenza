"use client";

import { useEffect, useRef } from "react";
import { TECHNOLOGY_CARDS } from "@/data/home";
import { ReactBitsServiceCard } from "@/components/home/ReactBitsServiceCard";
import { setupBidirectionalCardScroll } from "@/components/home/animateBidirectionalCards";

// Matches ReactBits layout: Row 1 (2 wide), Row 2 (3 compact), Row 3 (widescreen feature)
const TECH_SPANS = [
  "lg:col-span-3",
  "lg:col-span-3",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-6",
];

export function ScrollTechnologyShowcase() {
  const sectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    return setupBidirectionalCardScroll(el, "[data-tech-card]", 44);
  }, []);

  return (
    <div
      ref={sectionRef}
      data-services-tech-grid
      className="grid grid-cols-2 lg:grid-cols-6 gap-2.5 sm:gap-5 overflow-x-clip"
    >
      {TECHNOLOGY_CARDS.map((card, idx) => (
        <div
          key={card.href}
          data-tech-card
          style={{ zIndex: 10 - idx }}
          className={`min-w-0 will-change-transform h-full ${TECH_SPANS[idx] ?? "lg:col-span-3"}`}
        >
          <ReactBitsServiceCard
            title={card.title}
            description={card.description}
            href={card.href}
            image={card.image}
            leftPeek={card.leftPeek}
            rightPeek={card.rightPeek}
            wideHorizontal={idx === TECHNOLOGY_CARDS.length - 1}
          />
        </div>
      ))}
    </div>
  );
}
