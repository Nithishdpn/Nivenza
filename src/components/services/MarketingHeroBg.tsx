"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";

const PatternWaves = dynamic(() => import("@/components/ui/PatternWaves"), {
  ssr: false,
});

export function MarketingHeroBg() {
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
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_60%_at_50%_20%,rgba(99,102,241,0.12),transparent_70%)] dark:bg-[radial-gradient(ellipse_75%_60%_at_50%_20%,rgba(167,139,250,0.14),transparent_70%)]" />

      <div className="absolute inset-0">
        <PatternWaves
          preset="silk"
          color={isLight ? "#4f46e5" : "#c4b5fd"}
          backgroundColor="transparent"
          opacity={isLight ? 0.42 : 0.45}
          fade="edges"
          interactive
          cursorSize={50}
          cursorStrength={0.6}
        />
      </div>

      {/* Readability scrim & seamless bottom dissolve into page background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#faf8ff]/45 via-[#faf8ff]/20 to-[#faf8ff] dark:from-[#0b0b0c]/45 dark:via-[#0b0b0c]/20 dark:to-[#0b0b0c]" />
    </div>
  );
}
