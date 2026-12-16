"use client";

import dynamic from "next/dynamic";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import type { GridMotionItem } from "@/components/ui/GridMotion";

const GridMotion = dynamic(() => import("@/components/ui/GridMotion"), {
  ssr: false,
});

const subscribe = () => () => {};

const CONTACT_CAROUSEL_TILES: GridMotionItem[] = [
  "/assets/services/3d-software-engineering.jpg",
  <div
    key="sla"
    className="flex h-full w-full flex-col justify-between p-3 text-left"
  >
    <div className="flex items-center justify-between text-[10px] font-mono opacity-75">
      <span>RESPONSE SLA</span>
      <span className="h-2 w-2 rounded-full bg-emerald-400" />
    </div>
    <div>
      <div className="text-lg font-semibold tracking-tight">&lt; 24 hrs</div>
      <div className="text-[10px] opacity-65">Direct lead engineer reply</div>
    </div>
  </div>,
  "/assets/services/3d-ai-solutions.jpg",
  "/assets/work_img/tantraa.png",
  <div
    key="discovery"
    className="flex h-full w-full flex-col justify-between p-3 text-left"
  >
    <div className="text-[9px] font-mono uppercase tracking-wider opacity-65">
      Roadmap Workshop
    </div>
    <div>
      <div className="text-xs font-semibold">Scope &amp; Architecture</div>
      <div className="mt-1 text-[10px] opacity-65">
        Fixed milestones &amp; transparent sprints
      </div>
    </div>
  </div>,
  "/assets/services/3d-seo-search.jpg",
  "/assets/work_img/fergusjames.jpg",
  "/assets/services/3d-ppc-performance.jpg",
  <div
    key="global"
    className="flex h-full w-full flex-col justify-between p-3 text-left"
  >
    <div className="flex items-center justify-between text-[10px] font-mono opacity-70">
      <span>DELIVERY</span>
      <span>GLOBAL</span>
    </div>
    <div>
      <div className="text-sm font-semibold">450+ Specialists</div>
      <div className="text-[10px] opacity-65">Cloud, AI &amp; Growth Teams</div>
    </div>
  </div>,
  "/assets/services/3d-email-marketing.jpg",
  "/assets/work_img/karunya ram.png",
];

/**
 * Full-viewport diagonal GridMotion parallax carousel background for /Contact.
 * Uses PJN project & service visuals distinct from Mobile App UI mockups.
 */
export function ContactGridMotionBg() {
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  );
  const { resolvedTheme } = useTheme();
  const isLight = mounted && resolvedTheme === "light";

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 h-dvh w-screen overflow-hidden -z-10 pointer-events-none select-none"
    >
      {/* Subtle ambient glow behind wall */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_60%_at_50%_18%,rgba(124,58,237,0.12),transparent_72%)] dark:bg-[radial-gradient(ellipse_75%_60%_at_50%_18%,rgba(14,116,144,0.18),transparent_72%)]" />

      {mounted ? (
        <div className="absolute inset-0 opacity-45 dark:opacity-50">
          <GridMotion
            items={CONTACT_CAROUSEL_TILES}
            rows={4}
            aspectRatio={1.38}
            gap={16}
            radius={16}
            angle={-12}
            tilt={0}
            speed={22}
            direction="alternate"
            parallax={0.5}
            spotlight={0.6}
            dim={0.45}
            fade={0.55}
            theme={isLight ? "light" : "dark"}
            tileColor={isLight ? "#ffffff" : "#151517"}
            textColor={isLight ? "#1e293b" : "#fafafa"}
          />
        </div>
      ) : null}

      {/* Readability veil so header & dotted contact card stay razor-sharp */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#faf8ff]/72 via-[#faf8ff]/58 to-[#faf8ff]/88 dark:from-[#0b0b0c]/74 dark:via-[#0b0b0c]/58 dark:to-[#0b0b0c]/90" />
    </div>
  );
}
