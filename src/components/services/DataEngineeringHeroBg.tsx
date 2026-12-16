"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";

const RippleGrid = dynamic(() => import("@/components/ui/RippleGrid"), {
  ssr: false,
});

export function DataEngineeringHeroBg() {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isLight = mounted && resolvedTheme === "light";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 h-dvh w-screen overflow-hidden -z-10"
    >
      {/* Fallback subtle radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_55%_at_50%_15%,rgba(99,102,241,0.12),transparent_72%)] dark:bg-[radial-gradient(ellipse_80%_55%_at_50%_15%,rgba(56,189,248,0.14),transparent_72%)]" />

      <div className="absolute inset-0">
        <RippleGrid
          color={isLight ? "#6366f1" : "#38bdf8"}
          cellSize={48}
          rippleStrength={1}
          autoRipple="center"
          fade={0.35}
          glow={0.55}
          opacity={isLight ? 0.45 : 0.48}
          lightMode={isLight}
        />
      </div>

      {/* Subtle readability wash so page copy & headings never mix with bright ripple crests */}
      <div className="absolute inset-0 bg-[#faf8ff]/45 dark:bg-[#0b0b0c]/45" />
    </div>
  );
}
