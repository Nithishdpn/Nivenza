"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { PILLARS } from "@/data/home";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import {
  AgentRelay,
  type RelayAgent,
  type RelayHighlightSegment,
} from "@/components/ui/AgentRelay";
import { setupBidirectionalCardScroll } from "@/components/home/animateBidirectionalCards";

const PILLAR_META: Record<
  string,
  { task: string; color: string; details: RelayHighlightSegment[] }
> = {
  "Innovation Hub": {
    task: "Product & R&D",
    color: "#3b82f6",
    details: [
      { text: "Bold ideas engineered into " },
      { text: "production-ready platforms", highlight: true },
      {
        text: ". Our engineering labs prototype scalable cloud architectures, ",
      },
      { text: "intelligent workflows", highlight: true },
      { text: ", and modern digital interfaces built for real velocity." },
    ],
  },
  "Tech Excellence": {
    task: "Architecture & QA",
    color: "#a855f7",
    details: [
      { text: "Clean architectures, " },
      { text: "automated QA", highlight: true },
      {
        text: ", and reliable releases. Every platform is engineered for maintainability, ",
      },
      { text: "strict security reviews", highlight: true },
      { text: ", and resilient production deployments." },
    ],
  },
  Collaboration: {
    task: "Unified Delivery",
    color: "#14b8a6",
    details: [
      { text: "Cross-functional teams aligned on " },
      { text: "measurable impact", highlight: true },
      {
        text: ". Designers, engineers, and growth specialists partner directly with stakeholders through ",
      },
      { text: "weekly demos", highlight: true },
      { text: " and rapid feedback loops." },
    ],
  },
  Growth: {
    task: "Scalable Strategy",
    color: "#f97316",
    details: [
      { text: "Continuous mentorship, R&D, and " },
      { text: "scalable strategy", highlight: true },
      { text: ". We pair long-term technology roadmaps with " },
      { text: "analytics-driven performance", highlight: true },
      { text: " so every platform compounds sustainable growth." },
    ],
  },
};

const SHAPING_AGENTS: RelayAgent[] = PILLARS.map((pillar) => {
  const meta = PILLAR_META[pillar.title] ?? {
    task: "Core Pillar",
    color: "#6366f1",
    details: [{ text: pillar.description }],
  };
  return {
    id: pillar.title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    name: pillar.title,
    task: meta.task,
    details: meta.details,
    color: meta.color,
    icon: <ServiceIcon name={pillar.icon} className="h-4 w-4" />,
  };
});

export function ScrollPillarsGrid() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    return setupBidirectionalCardScroll(el, "[data-pillar-card]", 32);
  }, []);

  return (
    <div ref={containerRef} data-shaping-grid className="overflow-x-clip py-2">
      <AgentRelay
        agents={SHAPING_AGENTS}
        defaultValue={null}
        allowCollapse
        expandSelected
        showTasks
        width="100%"
        spacing={14}
        duration={720}
        label="PJN Tech"
        sourceIcon={
          <span className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-[14px] bg-[#0b0b0c] p-1.5">
            <Image
              src="/assets/logo4.png"
              alt="PJN Technologies Logo"
              width={40}
              height={40}
              className="h-full w-full object-contain"
            />
          </span>
        }
      />
    </div>
  );
}
