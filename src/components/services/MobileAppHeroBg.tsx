"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import type { GridMotionItem } from "@/components/ui/GridMotion";

const GridMotion = dynamic(() => import("@/components/ui/GridMotion"), {
  ssr: false,
});

const MOBILE_APP_UI_TILES: GridMotionItem[] = [
  // 1. FinPay Wallet App UI Screen
  <div
    key="finpay"
    className="flex h-full w-full flex-col justify-between p-3 text-left"
  >
    <div className="flex items-center justify-between text-[10px] opacity-70">
      <span className="font-mono">9:41</span>
      <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[9px] font-semibold text-emerald-500">
        FinPay iOS
      </span>
    </div>
    <div>
      <div className="text-[10px] opacity-60">Total Balance</div>
      <div className="text-base font-semibold tracking-tight">$42,890.40</div>
      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-900/10 dark:bg-white/10">
        <div className="h-full w-3/4 rounded-full bg-indigo-500" />
      </div>
    </div>
  </div>,

  // 2. Mobile Device Mockup Artwork
  "/assets/services/mobile app development.png",

  // 3. App Launcher Icon Grid (App Logos Screen)
  <div
    key="launcher"
    className="flex h-full w-full flex-col justify-between p-3 text-left"
  >
    <div className="text-[9px] font-mono uppercase tracking-wider opacity-60">
      App Suite Icons
    </div>
    <div className="grid grid-cols-3 gap-2">
      {[
        { label: "Pay", bg: "bg-indigo-500/80" },
        { label: "Fit", bg: "bg-emerald-500/80" },
        { label: "AI", bg: "bg-violet-500/80" },
        { label: "Map", bg: "bg-sky-500/80" },
        { label: "Shop", bg: "bg-amber-500/80" },
        { label: "Mail", bg: "bg-rose-500/80" },
      ].map((app) => (
        <div
          key={app.label}
          className={`flex h-7 items-center justify-center rounded-lg text-[9px] font-semibold text-white shadow-xs ${app.bg}`}
        >
          {app.label}
        </div>
      ))}
    </div>
  </div>,

  // 4. Health & Fitness Ring Screen
  <div
    key="health"
    className="flex h-full w-full flex-col justify-between p-3 text-left"
  >
    <div className="flex items-center justify-between">
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-emerald-500/20 text-xs font-bold text-emerald-500">
        +
      </span>
      <span className="text-[9px] font-mono opacity-60">Vitals UI</span>
    </div>
    <div className="flex items-end justify-between gap-2">
      <div>
        <div className="text-sm font-semibold">98 BPM</div>
        <div className="text-[10px] opacity-60">10,420 steps</div>
      </div>
      <div className="flex items-end gap-1">
        <span className="h-3 w-1.5 rounded-sm bg-emerald-400/70" />
        <span className="h-5 w-1.5 rounded-sm bg-emerald-400/85" />
        <span className="h-4 w-1.5 rounded-sm bg-emerald-400/70" />
        <span className="h-6 w-1.5 rounded-sm bg-emerald-400" />
      </div>
    </div>
  </div>,

  // 5. AI Copilot Chat Mobile Screen
  <div
    key="copilot"
    className="flex h-full w-full flex-col justify-between p-3 text-left"
  >
    <div className="flex items-center gap-1.5 text-[10px] font-medium">
      <span className="h-2 w-2 rounded-full bg-violet-400" />
      <span>PJN Copilot</span>
    </div>
    <div className="space-y-1.5">
      <div className="w-4/5 rounded-lg bg-violet-500/20 px-2 py-1 text-[9px]">
        Syncing Flutter builds...
      </div>
      <div className="ml-auto w-3/4 rounded-lg bg-slate-900/10 dark:bg-white/10 px-2 py-1 text-[9px]">
        Ready for App Store
      </div>
    </div>
  </div>,

  // 6. Real-time Fleet & Delivery Map Screen
  <div
    key="route"
    className="flex h-full w-full flex-col justify-between p-3 text-left"
  >
    <div className="flex items-center justify-between text-[9px] font-mono opacity-70">
      <span>LIVE GPS</span>
      <span className="rounded bg-sky-500/20 px-1.5 py-0.5 text-sky-400">
        12 min
      </span>
    </div>
    <div className="flex items-center justify-between">
      <div className="space-y-1">
        <div className="text-xs font-semibold">Order #4821</div>
        <div className="text-[9px] opacity-60">3 stops away</div>
      </div>
      <div className="h-7 w-7 rounded-full border-2 border-sky-400/60 bg-sky-500/15" />
    </div>
  </div>,

  // 7. Mobile Checkout & Pay Screen
  <div
    key="commerce"
    className="flex h-full w-full flex-col justify-between p-3 text-left"
  >
    <div className="flex items-center justify-between text-[10px] opacity-70">
      <span>Storefront</span>
      <span>★ 4.9</span>
    </div>
    <div>
      <div className="h-2 w-2/3 rounded bg-slate-900/15 dark:bg-white/15" />
      <div className="mt-2 rounded-full bg-blue-600 px-2.5 py-1 text-center text-[9px] font-medium text-white">
        One-Tap Pay
      </div>
    </div>
  </div>,

  // 8. App Analytics Growth Card
  <div
    key="analytics"
    className="flex h-full w-full flex-col justify-between p-3 text-left"
  >
    <div className="flex items-center justify-between text-[10px]">
      <span className="opacity-70">MAU</span>
      <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 text-[9px] font-medium text-emerald-400">
        +18.4%
      </span>
    </div>
    <div className="flex items-baseline justify-between">
      <span className="text-base font-semibold">24.8K</span>
      <span className="text-[9px] font-mono opacity-60">iOS + Android</span>
    </div>
  </div>,
];

export function MobileAppHeroBg() {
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
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_60%_at_50%_20%,rgba(59,130,246,0.12),transparent_70%)] dark:bg-[radial-gradient(ellipse_75%_60%_at_50%_20%,rgba(99,102,241,0.16),transparent_70%)]" />

      {/* Diagonal parallax app-UI screen wall */}
      <div className="absolute inset-0 opacity-45 dark:opacity-50">
        <GridMotion
          items={MOBILE_APP_UI_TILES}
          rows={4}
          aspectRatio={1.33}
          gap={16}
          radius={14}
          angle={-12}
          tilt={0}
          speed={24}
          direction="alternate"
          parallax={0.5}
          spotlight={0.6}
          dim={0.45}
          fade={0.55}
          theme={isLight ? "light" : "dark"}
          tileColor={isLight ? "#ffffff" : "#15151a"}
          textColor={isLight ? "#1e293b" : "#e2e8f0"}
        />
      </div>

      {/* Center readability veil & seamless bottom dissolve into page background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#faf8ff]/65 via-[#faf8ff]/45 to-[#faf8ff] dark:from-[#0b0b0c]/65 dark:via-[#0b0b0c]/45 dark:to-[#0b0b0c]" />
    </div>
  );
}
