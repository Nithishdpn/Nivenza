"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";

const LightTunnel = dynamic(() => import("@/components/ui/LightTunnel"), {
  ssr: false,
});

export function PpcHeroBg() {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isLight = mounted && resolvedTheme === "light";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden -z-10"
    >
      {/* Fallback subtle radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_60%_at_50%_20%,rgba(99,102,241,0.12),transparent_70%)] dark:bg-[radial-gradient(ellipse_75%_60%_at_50%_20%,rgba(56,189,248,0.14),transparent_70%)]" />

      <div className="absolute inset-0">
        <LightTunnel
          cableColor={isLight ? "#6366f1" : "#94a3b8"}
          pulseColor={isLight ? "#4f46e5" : "#38bdf8"}
          tunnelColor={isLight ? "#a78bfa" : "#6366f1"}
          tunnelOpacity={0.14}
          cableCount={56}
          pulseDensity={0.5}
          flowDirection="inward"
          fadeNear={0.62}
          opacity={isLight ? 0.55 : 0.72}
          lightMode={isLight}
          mouseInteraction
          clickSurge
        />
      </div>

      {/* Readability scrim & seamless bottom dissolve into page background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#faf8ff]/45 via-[#faf8ff]/25 to-[#faf8ff] dark:from-[#0b0b0c]/45 dark:via-[#0b0b0c]/20 dark:to-[#0b0b0c]" />
    </div>
  );
}
