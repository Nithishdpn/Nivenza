"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";

const GradientASCII = dynamic(
  () => import("@/components/ui/GradientASCII"),
  { ssr: false }
);

export function SoftwareEngineeringHeroBg() {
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
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_60%_at_50%_20%,rgba(99,102,241,0.14),transparent_70%)] dark:bg-[radial-gradient(ellipse_75%_60%_at_50%_20%,rgba(56,189,248,0.16),transparent_70%)]" />

      <div className="absolute inset-0 opacity-85 dark:opacity-90">
        <GradientASCII
          colors={
            isLight
              ? ["#6366f1", "#4f46e5", "#7c3aed", "#38bdf8"]
              : ["#1e3fd8", "#f6f8ff", "#a5d8ff", "#38bdf8"]
          }
          shape="horizon"
          characters=" =+xX0S8#@"
          cellSize={18}
          density={0.8}
          lightMode={isLight}
        />
      </div>

      {/* Readability scrim & seamless bottom dissolve into page background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#faf8ff]/40 via-[#faf8ff]/25 to-[#faf8ff] dark:from-[#0b0b0c]/45 dark:via-[#0b0b0c]/20 dark:to-[#0b0b0c]" />
    </div>
  );
}
