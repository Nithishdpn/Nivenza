"use client";

import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import {
  SpotlightCard,
  type SpotlightCardProps,
} from "@/components/ui/SpotlightCard";

const subscribe = () => () => {};

/**
 * Theme-aware wrapper around React Bits <SpotlightCard /> for Home page cards.
 * Synchronizes dark/light palette automatically with next-themes while preserving
 * React Bits default spotlight physics and edge glow.
 */
export function HomeSpotlightCard({
  children,
  className = "",
  style,
  ...props
}: SpotlightCardProps) {
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  );
  const { resolvedTheme } = useTheme();
  const isLight = mounted && resolvedTheme === "light";

  return (
    <SpotlightCard
      theme={isLight ? "light" : "dark"}
      spotlightColor={isLight ? "#7c3aed" : "#ffffff"}
      intensity={isLight ? 0.22 : 0.15}
      spotlightSize={240}
      softness={0.7}
      shape="circle"
      borderGlow={0.6}
      proximity={80}
      smoothing={0.3}
      grain={0}
      ambient={false}
      flare
      className={className}
      style={style}
      {...props}
    >
      {children}
    </SpotlightCard>
  );
}
