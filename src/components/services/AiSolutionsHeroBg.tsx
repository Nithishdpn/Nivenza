"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";

const Hyperspeed = dynamic(() => import("@/components/ui/Hyperspeed"), {
  ssr: false,
});

export function AiSolutionsHeroBg() {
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
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_60%_at_50%_20%,rgba(99,102,241,0.14),transparent_70%)] dark:bg-[radial-gradient(ellipse_75%_60%_at_50%_20%,rgba(3,179,195,0.15),transparent_70%)]" />

      <div className="absolute inset-0 opacity-55 dark:opacity-75">
        <Hyperspeed
          curve="winding"
          curvature={1}
          speed={1}
          boost={3}
          fov={90}
          boostFov={130}
          lanes={3}
          roadWidth={10}
          medianWidth={2}
          density={40}
          trailLength={1}
          lightSize={1}
          poles={20}
          dust={100}
          glow={isLight ? 0.42 : 0.6}
          reflections={isLight ? 0.35 : 0.5}
          roadOpacity={isLight ? 0.08 : 0.12}
          steer={0.35}
          tailColors={["#d856bf", "#6750a2", "#c247ac"]}
          headColors={["#03b3c3", "#0e5ea5", "#324555"]}
          poleColors={["#03b3c3"]}
          theme={isLight ? "light" : "dark"}
          interactive
        />
      </div>

      {/* Readability scrim & seamless bottom dissolve into page background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#faf8ff]/55 via-[#faf8ff]/35 to-[#faf8ff] dark:from-[#0b0b0c]/55 dark:via-[#0b0b0c]/30 dark:to-[#0b0b0c]" />
    </div>
  );
}
