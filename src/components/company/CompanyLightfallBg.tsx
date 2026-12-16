"use client";

import dynamic from "next/dynamic";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

const Lightfall = dynamic(
  () => import("@/components/ui/Lightfall").then((mod) => mod.Lightfall),
  { ssr: false },
);

const subscribe = () => () => {};

/**
 * Full-viewport fixed Lightfall WebGL2 ambient background for the Company page.
 * Bounded to `h-dvh w-screen` so GPU framebuffers remain viewport-sized across long scrolls.
 */
export function CompanyLightfallBg() {
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const { resolvedTheme } = useTheme();
  const isLight = mounted && resolvedTheme === "light";

  return (
    <div
      className="fixed inset-0 h-dvh w-screen overflow-hidden -z-10 pointer-events-none select-none"
      aria-hidden="true"
    >
      {/* Subtle radial fallback glow matching PJN brand tones */}
      <div
        className={
          isLight
            ? "absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.12),rgba(139,92,246,0.06)_48%,transparent_76%)]"
            : "absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(56,189,248,0.12),rgba(99,102,241,0.08)_46%,transparent_76%)]"
        }
      />

      {mounted ? (
        <Lightfall
          colors={
            isLight
              ? ["#4f46e5", "#7c3aed", "#0284c7", "#6366f1"]
              : ["#ffffff", "#a5d8ff", "#818cf8", "#38bdf8"]
          }
          backgroundColor={isLight ? "#c4b5fd" : "#94a3b8"}
          speed={0.3}
          streakCount={2}
          streakWidth={0.8}
          twinkle={0.3}
          backgroundGlow={0.1}
          headGlow={0.6}
          bloom={0.35}
          opacity={isLight ? 0.42 : 0.72}
          lightMode={isLight}
          mouseInteraction
          holdToWarp
          intro
          className="h-full w-full"
        />
      ) : null}

      {/* Soft readability scrim so foreground copy & headings remain crisp over falling light */}
      <div
        className={
          isLight
            ? "absolute inset-0 bg-[#faf8ff]/45"
            : "absolute inset-0 bg-[#0b0b0c]/45"
        }
      />
    </div>
  );
}
