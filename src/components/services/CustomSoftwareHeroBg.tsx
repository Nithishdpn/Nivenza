"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";

const LightRays = dynamic(() => import("@/components/ui/LightRays"), {
  ssr: false,
});

export function CustomSoftwareHeroBg() {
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
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_60%_at_50%_10%,rgba(99,102,241,0.14),transparent_70%)] dark:bg-[radial-gradient(ellipse_75%_60%_at_50%_10%,rgba(147,197,253,0.16),transparent_70%)]" />

      <div className="absolute inset-0 opacity-90 dark:opacity-95">
        <LightRays
          raysOrigin="top-center"
          raysColor={isLight ? "#6366f1" : "#ffffff"}
          raysSpeed={1}
          lightSpread={0.5}
          rayLength={3}
          glow={0.6}
          haze={0.25}
          followMouse
          mouseInfluence={0.1}
          lightMode={isLight}
        />
      </div>

      {/* Readability scrim & seamless bottom dissolve into page background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#faf8ff]/35 via-transparent to-[#faf8ff] dark:from-[#0b0b0c]/35 dark:via-transparent dark:to-[#0b0b0c]" />
    </div>
  );
}
