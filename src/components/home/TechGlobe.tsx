"use client";

import { useMemo } from "react";
import { motion } from "motion/react";
import { useTheme } from "next-themes";
import { World } from "@/components/ui/globe";
import { GLOBE_DEMO_ARCS } from "@/components/globe-demo";

/**
 * Replaces the legacy cobe sphere inside LazyTechGlobe on the Homepage with the
 * Aceternity UI 3D interactive <World /> globe, styled cleanly for light & dark themes.
 */
export function TechGlobe() {
  const { resolvedTheme } = useTheme();
  const isLight = resolvedTheme === "light";

  const globeConfig = useMemo(
    () => ({
      pointSize: 4,
      globeColor: isLight ? "#1e3a8a" : "#062056",
      showAtmosphere: true,
      atmosphereColor: isLight ? "#818cf8" : "#FFFFFF",
      atmosphereAltitude: 0.1,
      emissive: isLight ? "#1e40af" : "#062056",
      emissiveIntensity: 0.12,
      shininess: 0.9,
      polygonColor: isLight
        ? "rgba(255,255,255,0.82)"
        : "rgba(255,255,255,0.7)",
      ambientLight: "#38bdf8",
      directionalLeftLight: "#ffffff",
      directionalTopLight: "#ffffff",
      pointLight: "#ffffff",
      arcTime: 1000,
      arcLength: 0.9,
      rings: 1,
      maxRings: 3,
      initialPosition: { lat: 22.3193, lng: 114.1694 },
      autoRotate: true,
      autoRotateSpeed: 0.5,
    }),
    [isLight]
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: "easeOut" }}
      data-aceternity-globe
      className="relative mx-auto w-full max-w-[460px] aspect-square flex items-center justify-center"
    >
      <div className="relative h-full w-full">
        <World data={GLOBE_DEMO_ARCS} globeConfig={globeConfig} />
      </div>
    </motion.div>
  );
}
