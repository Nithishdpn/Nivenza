"use client";

import { useEffect, useRef, useState } from "react";
import createGlobe from "cobe";
import { useTheme } from "next-themes";

function GlobeFallback() {
  return (
    <svg
      viewBox="0 0 200 200"
      aria-label="Global delivery network"
      className="h-full w-full max-w-[320px] opacity-80 text-blue-500/40 dark:text-blue-400/35"
      fill="none"
    >
      <circle cx="100" cy="100" r="82" stroke="currentColor" strokeWidth="1.2" />
      <ellipse cx="100" cy="100" rx="42" ry="82" stroke="currentColor" strokeWidth="1" />
      <ellipse cx="100" cy="100" rx="82" ry="34" stroke="currentColor" strokeWidth="1" />
      <line x1="18" y1="100" x2="182" y2="100" stroke="currentColor" strokeWidth="1" />
      <line x1="100" y1="18" x2="100" y2="182" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

export function TechGlobe() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { resolvedTheme } = useTheme();
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container || webglFailed) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = container.offsetWidth || 360;
    const onResize = () => {
      if (container && container.offsetWidth > 0) {
        width = container.offsetWidth;
      }
    };

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(onResize)
        : null;
    resizeObserver?.observe(container);

    let phi = 0;
    const isDark = resolvedTheme !== "light";
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    let globe: ReturnType<typeof createGlobe> | null = null;
    try {
      globe = createGlobe(canvas, {
        devicePixelRatio: dpr,
        width: width * dpr,
        height: width * dpr,
        phi: 0,
        theta: 0.25,
        dark: isDark ? 1 : 0,
        diffuse: 1.25,
        mapSamples: 14000,
        mapBrightness: isDark ? 6 : 2.2,
        baseColor: isDark ? [0.16, 0.22, 0.42] : [0.91, 0.94, 0.99],
        markerColor: isDark ? [0.38, 0.65, 0.98] : [0.18, 0.42, 0.92],
        glowColor: isDark ? [0.18, 0.28, 0.62] : [0.88, 0.92, 1],
        markers: [
          { location: [37.7595, -122.4367], size: 0.045 },
          { location: [40.7128, -74.006], size: 0.05 },
          { location: [51.5072, -0.1276], size: 0.045 },
          { location: [12.9716, 77.5946], size: 0.06 },
          { location: [25.2048, 55.2708], size: 0.045 },
        ],
        onRender: (state) => {
          state.phi = phi;
          state.width = width * dpr;
          state.height = width * dpr;
          if (!prefersReducedMotion) {
            phi += 0.0038;
          }
        },
      });
    } catch {
      setWebglFailed(true);
    }

    return () => {
      resizeObserver?.disconnect();
      globe?.destroy();
    };
  }, [resolvedTheme, webglFailed]);

  return (
    <div
      ref={containerRef}
      className="relative mx-auto w-full max-w-[360px] sm:max-w-[400px] aspect-square flex items-center justify-center"
    >
      {webglFailed ? (
        <GlobeFallback />
      ) : (
        <canvas
          ref={canvasRef}
          width={720}
          height={720}
          aria-label="Interactive global delivery network globe"
          className="h-full w-full block select-none pointer-events-none"
        />
      )}
    </div>
  );
}
