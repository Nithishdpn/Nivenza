"use client";

import { useEffect, useState } from "react";
import { HERO_TYPING_SERVICES } from "@/data/home";

const TYPING_MS = 52;
const DELETING_MS = 28;
const PAUSE_FULL_MS = 1650;
const PAUSE_EMPTY_MS = 240;

export function HeroTypingEffect() {
  const [serviceIndex, setServiceIndex] = useState(0);
  const [displayText, setDisplayText] = useState<string>(
    HERO_TYPING_SERVICES[0]
  );
  const [isDeleting, setIsDeleting] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const handleChange = () => setPrefersReducedMotion(mq.matches);
    mq.addEventListener("change", handleChange);
    return () => mq.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplayText(HERO_TYPING_SERVICES[0]);
      return;
    }

    const currentPhrase = HERO_TYPING_SERVICES[serviceIndex];
    let timeoutMs = isDeleting ? DELETING_MS : TYPING_MS;

    if (!isDeleting && displayText === currentPhrase) {
      timeoutMs = PAUSE_FULL_MS;
    } else if (isDeleting && displayText === "") {
      timeoutMs = PAUSE_EMPTY_MS;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting) {
        if (displayText === currentPhrase) {
          setIsDeleting(true);
        } else {
          setDisplayText(currentPhrase.slice(0, displayText.length + 1));
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(currentPhrase.slice(0, displayText.length - 1));
        } else {
          setIsDeleting(false);
          setServiceIndex((prev) => (prev + 1) % HERO_TYPING_SERVICES.length);
        }
      }
    }, timeoutMs);

    return () => window.clearTimeout(timer);
  }, [displayText, isDeleting, serviceIndex, prefersReducedMotion]);

  return (
    <div className="mt-7 flex flex-col items-center justify-center">
      <div
        aria-hidden="true"
        data-cmd-typing="true"
        className="inline-flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 font-mono text-base sm:text-lg md:text-xl tracking-tight text-slate-700 dark:text-slate-200"
      >
        <span className="font-semibold text-blue-600 dark:text-blue-400">
          &gt;
        </span>
        <span className="text-slate-600 dark:text-slate-400">
          Building solutions with
        </span>
        <span className="inline-flex min-h-[1.5em] min-w-[240px] sm:min-w-[295px] items-center justify-start font-medium text-slate-950 dark:text-white">
          <span>{displayText || "\u00A0"}</span>
          <span className="cmd-cursor" />
        </span>
      </div>
      <span className="sr-only">
        Building solutions with {HERO_TYPING_SERVICES.join(", ")}
      </span>
    </div>
  );
}
