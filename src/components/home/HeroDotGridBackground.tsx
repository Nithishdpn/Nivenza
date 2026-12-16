"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";

const DotGrid = dynamic(() => import("@/components/ui/DotGrid"), {
  ssr: false,
});

export function HeroDotGridBackground() {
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
      {/* Subtle light-purple radial glow fallback */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_18%,rgba(167,139,250,0.16),transparent_70%)] dark:bg-[radial-gradient(ellipse_80%_60%_at_50%_18%,rgba(168,85,247,0.15),transparent_70%)]" />

      {/* Very light purple interactive DotGrid */}
      <div className="absolute inset-0">
        <DotGrid
          baseColor={isLight ? "#d8ccf2" : "#4c3d6e"}
          activeColor={isLight ? "#a78bfa" : "#d8b4fe"}
          shape="circle"
          dotSize={5}
          gap={18}
          proximity={140}
          strength={1}
          bounce={0.6}
          tension={0.4}
          returnDuration={0.8}
          shockRadius={320}
          shockStrength={5}
          swell={0.8}
          stretch={0.5}
          glow={isLight ? 0.25 : 0.35}
          fade={0.35}
          opacity={isLight ? 0.45 : 0.32}
          intro
        />
      </div>

      {/* Gentle readability veil & seamless bottom dissolve into page background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#faf8ff]/40 via-[#faf8ff]/20 to-[#faf8ff] dark:from-[#0b0b0c]/40 dark:via-[#0b0b0c]/20 dark:to-[#0b0b0c]" />
    </div>
  );
}
