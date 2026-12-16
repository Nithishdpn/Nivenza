"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";

const Ballpit = dynamic(() => import("@/components/ui/Ballpit"), {
  ssr: false,
});

export function GraphicDesignHeroBg() {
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
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_60%_at_50%_20%,rgba(167,139,250,0.14),transparent_70%)] dark:bg-[radial-gradient(ellipse_75%_60%_at_50%_20%,rgba(139,92,246,0.16),transparent_70%)]" />

      {/* Intentionally faded Ballpit layer so foreground typography remains crisp and legible */}
      <div className="absolute inset-0 opacity-35 dark:opacity-30">
        <Ballpit
          count={95}
          colors={
            isLight
              ? ["#d8b4fe", "#c4b5fd", "#fbcfe8", "#bae6fd"]
              : ["#7c3aed", "#6366f1", "#a78bfa", "#38bdf8"]
          }
          material="frosted"
          gravity={0}
          drift={0.4}
          exposure={isLight ? 0.92 : 0.72}
          shadows={0.35}
          followCursor
          grab
          clickEffect="burst"
        />
      </div>

      {/* Center readability veil & seamless bottom dissolve into page background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#faf8ff]/50 via-[#faf8ff]/35 to-[#faf8ff] dark:from-[#0b0b0c]/55 dark:via-[#0b0b0c]/40 dark:to-[#0b0b0c]" />
    </div>
  );
}
