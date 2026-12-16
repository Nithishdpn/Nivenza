"use client";

import { useEffect, useRef, useState } from "react";

interface AnimatedCounterProps {
  value: string;
  className?: string;
}

function parseCounter(raw: string): {
  prefix: string;
  target: number;
  decimals: number;
  suffix: string;
} | null {
  const match = raw.trim().match(/^([+-]?)\s*(\d+(?:\.\d+)?)(.*)$/);
  if (!match) return null;
  const numStr = match[2];
  const decimals = numStr.includes(".") ? numStr.split(".")[1].length : 0;
  return {
    prefix: match[1] || "",
    target: Number(numStr),
    decimals,
    suffix: match[3] || "",
  };
}

export function AnimatedCounter({
  value,
  className = "",
}: AnimatedCounterProps) {
  const elRef = useRef<HTMLSpanElement | null>(null);
  const [display, setDisplay] = useState<string>(value);

  useEffect(() => {
    const el = elRef.current;
    const parsed = parseCounter(value);
    if (!el || !parsed) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      setDisplay(value);
      return;
    }

    // Do not animate ratio formats like "4.8/5" or "4.2:1" partway
    if (parsed.suffix.startsWith("/") || parsed.suffix.startsWith(":")) {
      setDisplay(value);
      return;
    }

    let rafId = 0;

    const runCount = () => {
      cancelAnimationFrame(rafId);
      const duration = 950;
      const start = performance.now();

      const tick = (now: number) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = parsed.target * eased;
        const formatted =
          parsed.decimals > 0
            ? current.toFixed(parsed.decimals)
            : Math.round(current).toString();
        setDisplay(`${parsed.prefix}${formatted}${parsed.suffix}`);

        if (progress < 1) {
          rafId = requestAnimationFrame(tick);
        } else {
          setDisplay(value);
        }
      };

      rafId = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            runCount();
          } else {
            cancelAnimationFrame(rafId);
            const zero = parsed.decimals > 0 ? (0).toFixed(parsed.decimals) : "0";
            setDisplay(`${parsed.prefix}${zero}${parsed.suffix}`);
          }
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(rafId);
    };
  }, [value]);

  return (
    <span ref={elRef} className={className} aria-label={value}>
      {display}
    </span>
  );
}
