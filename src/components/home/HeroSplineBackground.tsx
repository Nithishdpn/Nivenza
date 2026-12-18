"use client";

import { useEffect, useState } from "react";

const SPLINE_SCENE_URL =
  "https://my.spline.design/claritystream-a72K0KUwFoZV82QBzvu52Kai/";

export function HeroSplineBackground() {
  const [shouldRenderSpline, setShouldRenderSpline] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    // Defer mounting external 3D iframe slightly so hero text and LCP paint immediately
    const schedule =
      typeof window.requestIdleCallback === "function"
        ? window.requestIdleCallback
        : (cb: () => void) => window.setTimeout(cb, 120);

    const handle = schedule(() => {
      setShouldRenderSpline(true);
    });

    return () => {
      if (
        typeof window.cancelIdleCallback === "function" &&
        typeof handle === "number"
      ) {
        window.cancelIdleCallback(handle);
      } else {
        window.clearTimeout(handle as number);
      }
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden -z-10"
    >
      {/* Lightweight immediate CSS ambient layer (also serves reduced-motion / fallback devices) */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_15%,rgba(167,139,250,0.16),transparent_70%)] dark:bg-[radial-gradient(ellipse_80%_60%_at_50%_15%,rgba(79,70,229,0.22),transparent_70%)]" />

      {/* Original ClarityStream Spline 3D wave background */}
      {shouldRenderSpline && (
        <div
          className={`absolute inset-0 transition-opacity duration-700 ${
            loaded ? "opacity-55 dark:opacity-85" : "opacity-0"
          }`}
        >
          <iframe
            src={SPLINE_SCENE_URL}
            title="ClarityStream 3D Background"
            loading="lazy"
            tabIndex={-1}
            onLoad={() => setLoaded(true)}
            className="h-full w-full border-0 pointer-events-none invert hue-rotate-180 dark:filter-none"
          />
        </div>
      )}

      {/* Subtle readability veil & seamless bottom dissolve into page background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#faf8ff]/40 via-[#faf8ff]/15 to-[#faf8ff] dark:from-[#0b0b0c]/35 dark:via-transparent dark:to-[#0b0b0c]" />
    </div>
  );
}
