"use client";

import Image from "next/image";
import { useEffect, useId, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PARTNER_LOGOS } from "@/data/home";
import "./PartnerHexagonCluster.css";

gsap.registerPlugin(ScrollTrigger);

const TONE_FILTER_CLASSES = {
  light: "invert hue-rotate-180 brightness-90 dark:filter-none",
  dark: "dark:invert dark:hue-rotate-180 dark:brightness-115",
  color: "dark:brightness-125 dark:contrast-110",
} as const;

interface HexSlot {
  x: number;
  y: number;
  ring: number;
}

// 14 partner slots mapped into two symmetrical 2-3-2 honeycomb wings (7 left + 7 right)
const DESKTOP_SLOTS: readonly HexSlot[] = [
  // Left wing (indices 0..6)
  { x: -178, y: 0, ring: 0 },
  { x: -232, y: -94, ring: 1 },
  { x: -232, y: 94, ring: 1 },
  { x: -286, y: 0, ring: 1 },
  { x: -340, y: -94, ring: 2 },
  { x: -394, y: 0, ring: 2 },
  { x: -340, y: 94, ring: 2 },
  // Right wing (indices 7..13)
  { x: 178, y: 0, ring: 0 },
  { x: 232, y: -94, ring: 1 },
  { x: 232, y: 94, ring: 1 },
  { x: 286, y: 0, ring: 1 },
  { x: 340, y: -94, ring: 2 },
  { x: 394, y: 0, ring: 2 },
  { x: 340, y: 94, ring: 2 },
] as const;

// 14 partner slots arranged vertically above & below hub for narrow mobile viewports
const MOBILE_SLOTS: readonly HexSlot[] = [
  // Upper crown (indices 0..6)
  { x: -45, y: -132, ring: 0 },
  { x: 45, y: -132, ring: 0 },
  { x: -90, y: -210, ring: 1 },
  { x: 0, y: -210, ring: 1 },
  { x: 90, y: -210, ring: 1 },
  { x: -45, y: -288, ring: 2 },
  { x: 45, y: -288, ring: 2 },
  // Lower crown (indices 7..13)
  { x: -45, y: 132, ring: 0 },
  { x: 45, y: 132, ring: 0 },
  { x: -90, y: 210, ring: 1 },
  { x: 0, y: 210, ring: 1 },
  { x: 90, y: 210, ring: 1 },
  { x: -45, y: 288, ring: 2 },
  { x: 45, y: 288, ring: 2 },
] as const;

/**
 * Generates an SVG path string for a pointy-top regular hexagon with smoothly rounded corners.
 */
function buildRoundedHexPath(
  cx: number,
  cy: number,
  radius: number,
  cornerRatio = 0.16
): string {
  const vertices = Array.from({ length: 6 }, (_, i) => {
    const angle = (Math.PI / 180) * (-90 + i * 60);
    return {
      x: cx + radius * Math.cos(angle),
      y: cy + radius * Math.sin(angle),
    };
  });

  const parts: string[] = [];
  for (let i = 0; i < 6; i++) {
    const prev = vertices[(i + 5) % 6];
    const curr = vertices[i];
    const next = vertices[(i + 1) % 6];

    const startX = curr.x + (prev.x - curr.x) * cornerRatio;
    const startY = curr.y + (prev.y - curr.y) * cornerRatio;
    const endX = curr.x + (next.x - curr.x) * cornerRatio;
    const endY = curr.y + (next.y - curr.y) * cornerRatio;

    if (i === 0) {
      parts.push(`M ${startX.toFixed(2)} ${startY.toFixed(2)}`);
    } else {
      parts.push(`L ${startX.toFixed(2)} ${startY.toFixed(2)}`);
    }
    parts.push(
      `Q ${curr.x.toFixed(2)} ${curr.y.toFixed(2)} ${endX.toFixed(2)} ${endY.toFixed(2)}`
    );
  }
  parts.push("Z");
  return parts.join(" ");
}

const HEX_PATH_TILE = buildRoundedHexPath(56, 64, 53.5, 0.16);
const HEX_PATH_HUB = buildRoundedHexPath(106, 122, 102, 0.16);

interface StageProps {
  mode: "desktop" | "mobile";
  slots: readonly HexSlot[];
  tileW: number;
  tileH: number;
  hubW: number;
  hubH: number;
  strokeGradientId: string;
  hubGradientId: string;
  hubGlowGradientId: string;
}

function HexStage({
  mode,
  slots,
  tileW,
  tileH,
  hubW,
  hubH,
  strokeGradientId,
  hubGradientId,
  hubGlowGradientId,
}: StageProps) {
  return (
    <div
      data-hex-stage={mode}
      className={
        mode === "desktop"
          ? "relative mx-auto h-[328px] w-[920px] origin-center md:scale-[0.8] lg:scale-100"
          : "relative mx-auto h-[680px] w-[300px]"
      }
    >
      {/* Partner Company Petals */}
      {PARTNER_LOGOS.map((partner, idx) => {
        const slot = slots[idx] ?? slots[slots.length - 1];
        return (
          <div
            key={`${mode}-${partner.name}`}
            data-hex-petal
            data-tx={slot.x}
            data-ty={slot.y}
            data-ring={slot.ring}
            className="partner-hex-petal z-10"
            style={{
              width: tileW,
              height: tileH,
              marginLeft: -tileW / 2,
              marginTop: -tileH / 2,
              transform: `translate3d(${slot.x}px, ${slot.y}px, 0)`,
            }}
          >
            <div
              data-hex-cell
              tabIndex={0}
              role="img"
              aria-label={partner.name}
              title={partner.name}
              className="partner-hex-cell px-2.5"
            >
              <svg
                className="partner-hex-svg"
                viewBox="0 0 112 128"
                aria-hidden="true"
              >
                <path d={HEX_PATH_TILE} className="partner-hex-fill" />
                <path d={HEX_PATH_TILE} className="partner-hex-base-stroke" />
                <path
                  d={HEX_PATH_TILE}
                  pathLength={100}
                  stroke={`url(#${strokeGradientId})`}
                  className="partner-hex-glow-halo"
                />
                <path
                  d={HEX_PATH_TILE}
                  pathLength={100}
                  stroke={`url(#${strokeGradientId})`}
                  className="partner-hex-glow-ring"
                />
              </svg>

              <Image
                src={partner.src}
                alt={partner.alt}
                width={100}
                height={36}
                className={`relative z-10 max-w-[66%] object-contain select-none ${
                  mode === "desktop" ? "h-[30px]" : "h-[24px]"
                } ${TONE_FILTER_CLASSES[partner.tone]}`}
              />
            </div>
          </div>
        );
      })}

      {/* Central PJN Technologies Hub Hexagon */}
      <div
        data-hex-hub
        className="partner-hex-hub z-20"
        style={{
          width: hubW,
          height: hubH,
          marginLeft: -hubW / 2,
          marginTop: -hubH / 2,
        }}
      >
        <div
          data-hex-cell
          tabIndex={0}
          aria-label="PJN Technologies Core Hub"
          className="partner-hex-hub-cell relative flex h-full w-full items-center justify-center rounded-3xl cursor-default focus-visible:outline-none"
        >
          <svg
            className="partner-hex-svg"
            viewBox="0 0 212 244"
            aria-hidden="true"
          >
            <path d={HEX_PATH_HUB} fill={`url(#${hubGradientId})`} />
            <path d={HEX_PATH_HUB} className="partner-hex-hub-stroke" />
            <path
              d={HEX_PATH_HUB}
              pathLength={100}
              stroke={`url(#${hubGlowGradientId})`}
              className="partner-hex-glow-halo"
            />
            <path
              d={HEX_PATH_HUB}
              pathLength={100}
              stroke={`url(#${hubGlowGradientId})`}
              className="partner-hex-glow-ring"
            />
          </svg>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-[22%] rounded-full bg-[radial-gradient(circle,rgba(124,58,237,0.34)_0%,rgba(59,130,246,0.12)_48%,transparent_75%)] blur-xl"
          />

          <div className="relative flex flex-col items-center justify-center">
            <Image
              src="/assets/logo4.png"
              alt="PJN Technologies"
              width={116}
              height={116}
              className={
                mode === "desktop"
                  ? "h-[92px] w-[92px] object-contain mix-blend-lighten"
                  : "h-[60px] w-[60px] object-contain mix-blend-lighten"
              }
            />
            <span className="mt-2 font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-slate-300">
              PJN Tech
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function PartnerHexagonCluster() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const uid = useId().replace(/:/g, "");
  const strokeGradientId = `pjn-hex-stroke-${uid}`;
  const hubGradientId = `pjn-hex-hub-bg-${uid}`;
  const hubGlowGradientId = `pjn-hex-hub-glow-${uid}`;

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();

    const bindBloom = (stageSelector: string) => {
      const stage = root.querySelector<HTMLElement>(stageSelector);
      if (!stage) return;

      const hub = stage.querySelector<HTMLElement>("[data-hex-hub]");
      const petals = gsap.utils.toArray<HTMLElement>("[data-hex-petal]", stage);

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stage,
          start: "top 92%",
          end: "center 56%",
          scrub: 0.45,
          invalidateOnRefresh: true,
        },
      });

      if (hub) {
        tl.fromTo(
          hub,
          { scale: 0.72, opacity: 0.25 },
          { scale: 1, opacity: 1, duration: 0.45, ease: "power2.out" },
          0
        );
      }

      petals.forEach((petal) => {
        const tx = Number(petal.dataset.tx ?? 0);
        const ty = Number(petal.dataset.ty ?? 0);
        const ring = Number(petal.dataset.ring ?? 0);
        const foldAngle = tx < 0 ? -15 : tx > 0 ? 15 : ty < 0 ? -12 : 12;
        const startAt = 0.08 + ring * 0.14;

        tl.fromTo(
          petal,
          {
            x: tx * 0.06,
            y: ty * 0.06,
            scale: 0.26,
            rotation: foldAngle,
            opacity: 0,
          },
          {
            x: tx,
            y: ty,
            scale: 1,
            rotation: 0,
            opacity: 1,
            duration: 0.65,
            ease: "back.out(1.22)",
          },
          startAt
        );
      });
    };

    mm.add(
      "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
      () => bindBloom('[data-hex-stage="desktop"]')
    );

    mm.add(
      "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
      () => bindBloom('[data-hex-stage="mobile"]')
    );

    return () => mm.revert();
  }, []);

  return (
    <div ref={rootRef} data-partner-hex-grid className="relative w-full">
      {/* Shared SVG gradient definitions for crisp rounded hex strokes & glow */}
      <svg
        width="0"
        height="0"
        className="pointer-events-none absolute"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id={strokeGradientId}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="50%" stopColor="#818cf8" />
            <stop offset="100%" stopColor="#c084fc" />
          </linearGradient>

          <linearGradient
            id={hubGlowGradientId}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#60a5fa" />
            <stop offset="50%" stopColor="#a855f7" />
            <stop offset="100%" stopColor="#38bdf8" />
          </linearGradient>

          <radialGradient id={hubGradientId} cx="50%" cy="38%" r="72%">
            <stop offset="0%" stopColor="#1b1c26" />
            <stop offset="55%" stopColor="#0f1015" />
            <stop offset="100%" stopColor="#08080a" />
          </radialGradient>
        </defs>
      </svg>

      {/* Desktop & Tablet Honeycomb Wing Cluster */}
      <div className="hidden md:flex md:h-[270px] lg:h-[336px] items-center justify-center overflow-x-clip">
        <HexStage
          mode="desktop"
          slots={DESKTOP_SLOTS}
          tileW={100}
          tileH={114}
          hubW={204}
          hubH={234}
          strokeGradientId={strokeGradientId}
          hubGradientId={hubGradientId}
          hubGlowGradientId={hubGlowGradientId}
        />
      </div>

      {/* Mobile Vertical Honeycomb Cluster */}
      <div className="flex md:hidden items-center justify-center overflow-x-clip">
        <HexStage
          mode="mobile"
          slots={MOBILE_SLOTS}
          tileW={82}
          tileH={94}
          hubW={134}
          hubH={154}
          strokeGradientId={strokeGradientId}
          hubGradientId={hubGradientId}
          hubGlowGradientId={hubGlowGradientId}
        />
      </div>
    </div>
  );
}
