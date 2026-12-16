"use client";

import dynamic from "next/dynamic";
import { Component, useEffect, useRef, useState, type ReactNode } from "react";

const TechGlobe = dynamic(
  () => import("./TechGlobe").then((mod) => mod.TechGlobe),
  {
    ssr: false,
    loading: () => (
      <div
        aria-hidden="true"
        className="mx-auto w-full max-w-[360px] sm:max-w-[400px] aspect-square"
      />
    ),
  }
);

class GlobeErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div
          aria-hidden="true"
          className="mx-auto w-full max-w-[360px] sm:max-w-[400px] aspect-square"
        />
      );
    }
    return this.props.children;
  }
}

export function LazyTechGlobe() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [shouldMount, setShouldMount] = useState(false);

  useEffect(() => {
    // Only mount heavy WebGL globe on desktop (>= 1024px); removed completely in mobile view
    const isDesktop = window.matchMedia("(min-width: 1024px)");
    if (!isDesktop.matches) return;

    const el = containerRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setShouldMount(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldMount(true);
          observer.disconnect();
        }
      },
      { rootMargin: "240px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="hidden lg:flex w-full items-center justify-center"
    >
      {shouldMount ? (
        <GlobeErrorBoundary>
          <TechGlobe />
        </GlobeErrorBoundary>
      ) : (
        <div
          aria-hidden="true"
          className="mx-auto w-full max-w-[360px] sm:max-w-[400px] aspect-square"
        />
      )}
    </div>
  );
}
