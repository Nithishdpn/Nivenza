"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type MouseEvent,
} from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/data/site";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

interface PillMetrics {
  x: number;
  w: number;
}

function resolveRouteActiveHref(pathname: string, homeSection: string): string | null {
  const lower = pathname.toLowerCase();
  if (lower === "/") return homeSection;
  if (lower.startsWith("/technology") || lower.startsWith("/marketing")) {
    return "/#services";
  }
  if (lower.startsWith("/work") || lower.startsWith("/case-study")) return "/work";
  if (lower.startsWith("/company")) return "/Company";
  if (lower.startsWith("/contact")) return "/Contact";
  return null;
}

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [homeSection, setHomeSection] = useState<string>("/");
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const navContainerRef = useRef<HTMLDivElement | null>(null);
  const desktopLinkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const desktopPillRef = useRef<HTMLSpanElement | null>(null);
  const hoverPillRef = useRef<HTMLSpanElement | null>(null);

  const mobileListRef = useRef<HTMLDivElement | null>(null);

  // Spring physics refs (idle when settled -> zero continuous JS work)
  const springTarget = useRef<PillMetrics | null>(null);
  const springCurrent = useRef<{ x: number; w: number; vx: number; vw: number } | null>(null);
  const springRaf = useRef<number | null>(null);
  const springLastTs = useRef<number | null>(null);

  const [activePillVisible, setActivePillVisible] = useState(false);
  const [hoverPillStyle, setHoverPillStyle] = useState<PillMetrics & { visible: boolean }>({
    x: 0,
    w: 0,
    visible: false,
  });

  const activeHref = resolveRouteActiveHref(pathname, homeSection);

  // Track reduced motion preference
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const onChange = () => setPrefersReducedMotion(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Sync homepage hash on direct URL navigation & back/forward popstate
  useEffect(() => {
    const syncHash = () => {
      if (window.location.pathname !== "/") return;
      const hash = window.location.hash;
      if (
        hash === "#services" ||
        hash === "#technology-services" ||
        hash === "#marketing-services"
      ) {
        setHomeSection("/#services");
      } else {
        setHomeSection("/");
      }
    };
    syncHash();
    window.addEventListener("hashchange", syncHash);
    window.addEventListener("popstate", syncHash);
    return () => {
      window.removeEventListener("hashchange", syncHash);
      window.removeEventListener("popstate", syncHash);
    };
  }, [pathname]);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileOpen(false);
    setHoveredHref(null);
  }, [pathname]);

  // Scroll state + homepage section synchronization
  useEffect(() => {
    let rafPending = false;

    const updateOnScroll = () => {
      rafPending = false;
      const y = window.scrollY;
      setScrolled(y > 20);

      if (pathname !== "/") return;

      const docTop = (id: string) => {
        const el = document.getElementById(id);
        return el ? el.getBoundingClientRect().top + y : Infinity;
      };
      const probeY = y + 180;

      if (
        probeY >= docTop("marketing-services") ||
        probeY >= docTop("technology-services") ||
        probeY >= docTop("services")
      ) {
        setHomeSection((prev) => (prev === "/#services" ? prev : "/#services"));
      } else {
        setHomeSection((prev) => (prev === "/" ? prev : "/"));
      }
    };

    const onScroll = () => {
      if (rafPending) return;
      rafPending = true;
      window.requestAnimationFrame(updateOnScroll);
    };

    updateOnScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  // Escape key closes mobile drawer
  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  // Drive damped spring interpolation on active desktop pill (stiffness 380, damping 32)
  const applyDesktopPillTransform = useCallback((x: number, w: number) => {
    const el = desktopPillRef.current;
    if (!el) return;
    el.style.transform = `translate3d(${x}px, 0, 0)`;
    el.style.width = `${w}px`;
  }, []);

  const stepSpring = useCallback(
    (now: number) => {
      const target = springTarget.current;
      const current = springCurrent.current;
      if (!target || !current) {
        springRaf.current = null;
        springLastTs.current = null;
        return;
      }

      const prevTs = springLastTs.current ?? now;
      springLastTs.current = now;
      const elapsedMs = Math.min(250, Math.max(8, now - prevTs));
      const subSteps = Math.max(1, Math.round(elapsedMs / 16.667));

      const stiffness = 0.22;
      const damping = 0.78;

      for (let s = 0; s < subSteps; s++) {
        const dx = target.x - current.x;
        const dw = target.w - current.w;
        current.vx = current.vx * damping + dx * stiffness;
        current.vw = current.vw * damping + dw * stiffness;
        current.x += current.vx;
        current.w += current.vw;
      }

      const settled =
        Math.abs(target.x - current.x) < 0.15 &&
        Math.abs(target.w - current.w) < 0.15 &&
        Math.abs(current.vx) < 0.08 &&
        Math.abs(current.vw) < 0.08;

      if (settled) {
        current.x = target.x;
        current.w = target.w;
        current.vx = 0;
        current.vw = 0;
        applyDesktopPillTransform(current.x, current.w);
        springRaf.current = null;
        springLastTs.current = null;
        return;
      }

      applyDesktopPillTransform(current.x, current.w);
      springRaf.current = window.requestAnimationFrame(stepSpring);
    },
    [applyDesktopPillTransform]
  );

  const measureActiveDesktopPill = useCallback(() => {
    if (!activeHref) {
      springTarget.current = null;
      setActivePillVisible(false);
      return;
    }

    const linkEl = desktopLinkRefs.current[activeHref];
    if (!linkEl || linkEl.offsetWidth === 0) {
      setActivePillVisible(false);
      return;
    }

    const target: PillMetrics = {
      x: linkEl.offsetLeft,
      w: linkEl.offsetWidth,
    };
    springTarget.current = target;
    setActivePillVisible(true);

    if (prefersReducedMotion || !springCurrent.current) {
      springCurrent.current = { x: target.x, w: target.w, vx: 0, vw: 0 };
      applyDesktopPillTransform(target.x, target.w);
      return;
    }

    if (springRaf.current === null) {
      springLastTs.current = null;
      springRaf.current = window.requestAnimationFrame(stepSpring);
    }
  }, [activeHref, prefersReducedMotion, applyDesktopPillTransform, stepSpring]);

  // Synchronize desktop active pill on route/section change + font readiness + resize
  useLayoutEffect(() => {
    measureActiveDesktopPill();
  }, [measureActiveDesktopPill]);

  useEffect(() => {
    const container = navContainerRef.current;
    let observer: ResizeObserver | null = null;
    if (container && typeof ResizeObserver !== "undefined") {
      observer = new ResizeObserver(() => measureActiveDesktopPill());
      observer.observe(container);
    }

    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(() => measureActiveDesktopPill()).catch(() => {});
    }

    window.addEventListener("resize", measureActiveDesktopPill);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", measureActiveDesktopPill);
      if (springRaf.current !== null) {
        window.cancelAnimationFrame(springRaf.current);
        springRaf.current = null;
      }
    };
  }, [measureActiveDesktopPill]);

  // Measure sliding hover glass highlight
  useEffect(() => {
    if (!hoveredHref || hoveredHref === activeHref) {
      setHoverPillStyle((prev) => (prev.visible ? { ...prev, visible: false } : prev));
      return;
    }
    const linkEl = desktopLinkRefs.current[hoveredHref];
    if (!linkEl) return;
    setHoverPillStyle({
      x: linkEl.offsetLeft,
      w: linkEl.offsetWidth,
      visible: true,
    });
  }, [hoveredHref, activeHref]);

  const handleNavClick = (
    e: MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    setMobileOpen(false);
    setHoveredHref(null);

    if (isHome && href.startsWith("/#")) {
      const targetId = href.slice(2);
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        e.preventDefault();
        setHomeSection(href);
        window.history.pushState(null, "", href);
        const top =
          targetEl.getBoundingClientRect().top + window.scrollY - 96;
        window.scrollTo({
          top: Math.max(0, top),
          behavior: prefersReducedMotion ? "auto" : "smooth",
        });
      }
    } else if (isHome && href === "/") {
      e.preventDefault();
      setHomeSection("/");
      if (window.location.hash) {
        window.history.pushState(null, "", "/");
      }
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    }
  };

  const positionClass = isHome
    ? "fixed top-0 inset-x-0"
    : "sticky top-0";

  const mobileSurfaceClass =
    isHome && !scrolled && !mobileOpen
      ? "bg-transparent"
      : scrolled || mobileOpen
        ? "bg-white/85 backdrop-blur-xl shadow-xs dark:bg-[#05070e]/85"
        : "bg-white/75 backdrop-blur-lg dark:bg-[#05070e]/75";

  const desktopSurfaceClass =
    isHome && !scrolled
      ? "bg-transparent"
      : scrolled
        ? "bg-[#faf8ff]/90 backdrop-blur-xl border-b border-slate-900/[0.06] shadow-[0_8px_24px_-12px_rgba(15,23,42,0.12)] dark:bg-[#0b0b0c]/90 dark:border-white/[0.08] dark:shadow-[0_12px_28px_-12px_rgba(0,0,0,0.55)]"
        : "bg-[#faf8ff]/80 backdrop-blur-md border-b border-slate-900/[0.05] dark:bg-[#0b0b0c]/80 dark:border-white/[0.06]";

  return (
    <header className={`${positionClass} z-[60] isolate w-full pointer-events-none`}>
      {/* Desktop (>= lg): Floating Apple-inspired Liquid Glass Capsule */}
      <div
        className={`hidden lg:block w-full transition-[background-color,border-color,box-shadow] duration-300 ${
          isHome && !scrolled ? "" : "pointer-events-auto"
        } ${desktopSurfaceClass}`}
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-8 pt-3.5 pb-2.5">
          <div
            data-scrolled={scrolled || !isHome ? "true" : "false"}
            className="liquid-glass-capsule pointer-events-auto flex h-[60px] items-center justify-between gap-3 rounded-full px-4"
          >
          {/* Left: Brand Logo */}
          <div className="relative z-10 flex items-center pl-1.5">
            <BrandLogo className="h-8 w-auto" priority />
          </div>

          {/* Center: Liquid Glass Navigation Track with Sliding Active Pill */}
          <nav
            aria-label="Primary navigation"
            className="relative z-10 flex items-center"
          >
            <div
              ref={navContainerRef}
              onMouseLeave={() => setHoveredHref(null)}
              className="relative flex items-center rounded-full border border-slate-900/[0.06] bg-slate-900/[0.035] p-1 shadow-[inset_0_1px_2px_rgba(15,23,42,0.04)] dark:border-white/[0.08] dark:bg-white/[0.04] dark:shadow-[inset_0_1px_2px_rgba(0,0,0,0.28)]"
            >
              {/* Soft Hover Highlight Pill */}
              <span
                ref={hoverPillRef}
                aria-hidden="true"
                style={{
                  transform: `translate3d(${hoverPillStyle.x}px, 0, 0)`,
                  width: `${hoverPillStyle.w}px`,
                }}
                className={`liquid-glass-hover-pill pointer-events-none absolute top-1 bottom-1 left-0 z-[1] rounded-full transition-[transform,width,opacity] duration-200 ease-out ${
                  hoverPillStyle.visible ? "opacity-100" : "opacity-0"
                }`}
              />

              {/* Active Sliding Liquid Glass Capsule */}
              <span
                ref={desktopPillRef}
                data-active-nav-pill="true"
                aria-hidden="true"
                className={`liquid-glass-pill pointer-events-none absolute top-1 bottom-1 left-0 z-[2] rounded-full transition-opacity duration-200 ${
                  activePillVisible ? "opacity-100" : "opacity-0"
                }`}
              />

              {NAV_LINKS.map((item) => {
                const isActive = activeHref === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    ref={(el) => {
                      desktopLinkRefs.current[item.href] = el;
                    }}
                    aria-current={isActive ? "page" : undefined}
                    onMouseEnter={() => setHoveredHref(item.href)}
                    onFocus={() => setHoveredHref(item.href)}
                    onBlur={() => setHoveredHref(null)}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={`relative z-10 rounded-full px-3.5 py-1.5 text-[13.5px] font-medium tracking-[-0.01em] whitespace-nowrap transition-colors duration-200 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                      isActive
                        ? "text-slate-950 dark:text-white font-semibold"
                        : "text-slate-700 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </nav>

          {/* Right: Theme Toggle & Get Started CTA */}
          <div className="relative z-10 flex items-center gap-2">
            <ThemeToggle />

            <Link
              href="/getstart"
              className={`group inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[13.5px] font-medium transition-all duration-200 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                pathname.toLowerCase() === "/getstart"
                  ? "bg-blue-600 text-white shadow-[0_6px_18px_-4px_rgba(37,99,235,0.55),inset_0_1px_0_rgba(255,255,255,0.35)]"
                  : "bg-slate-900/95 text-white shadow-[0_6px_16px_-4px_rgba(15,23,42,0.35),inset_0_1px_0_rgba(255,255,255,0.2)] hover:bg-slate-800 dark:bg-white/95 dark:text-slate-950 dark:shadow-[0_6px_18px_-4px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,1)] dark:hover:bg-white"
              }`}
            >
              Get Started
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
        </div>
      </div>

      {/* Mobile & Tablet (< lg): Clean Standard Full-Width Header */}
      <div
        className={`lg:hidden pointer-events-auto w-full transition-colors duration-300 ${mobileSurfaceClass}`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex h-16 items-center justify-between gap-4">
            <BrandLogo className="h-8 w-auto" priority />

            <div className="flex items-center gap-2.5">
              <ThemeToggle />

              <Link
                href="/getstart"
                className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white shadow-xs transition-all hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100"
              >
                Get Started
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>

              <button
                type="button"
                suppressHydrationWarning
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-expanded={mobileOpen}
                aria-controls="mobile-navigation"
                aria-label={
                  mobileOpen ? "Close navigation menu" : "Open navigation menu"
                }
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300/70 bg-white/75 text-slate-800 backdrop-blur-sm transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-white/15 dark:bg-white/10 dark:text-slate-100 dark:hover:bg-white/15"
              >
                {mobileOpen ? (
                  <X className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <Menu className="h-5 w-5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {mobileOpen && (
            <nav
              id="mobile-navigation"
              aria-label="Mobile navigation"
              className="pb-5 pt-2"
            >
              <div className="rounded-2xl border border-slate-200/80 bg-white/95 p-4 shadow-xl backdrop-blur-xl dark:border-white/15 dark:bg-[#0b1020]/95">
                <div className="mb-3 flex items-center justify-between px-1 pb-2 border-b border-slate-200/70 dark:border-white/10">
                  <BrandLogo className="h-7 w-auto" />
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    Navigation
                  </span>
                </div>
                <div ref={mobileListRef} className="flex flex-col space-y-1">
                  {NAV_LINKS.map((item) => {
                    const isActive = activeHref === item.href;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        aria-current={isActive ? "page" : undefined}
                        onClick={(e) => handleNavClick(e, item.href)}
                        className={`rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                          isActive
                            ? "bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-400"
                            : "text-slate-700 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-200 dark:hover:bg-white/10 dark:hover:text-white"
                        }`}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                  <div className="pt-2">
                    <Link
                      href="/getstart"
                      onClick={() => setMobileOpen(false)}
                      className="flex w-full items-center justify-center gap-2 rounded-full bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100"
                    >
                      Get Started
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </nav>
          )}
        </div>
      </div>
    </header>
  );
}
