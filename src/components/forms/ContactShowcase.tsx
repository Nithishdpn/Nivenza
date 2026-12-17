"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { Mail, Sparkles } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { ContactForm } from "@/components/forms/ContactForm";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

const CLIENT_LOGO_IDS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] as const;

interface ContactShowcaseProps {
  mode: "contact" | "getstart";
  formHeading: string;
  submitLabel: string;
}

export function ContactShowcase({
  mode,
  formHeading,
  submitLabel,
}: ContactShowcaseProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const panels = gsap.utils.toArray<HTMLElement>("[data-contact-panel]", el);
      gsap.fromTo(
        panels,
        {
          x: (i) => (i % 2 === 0 ? -24 : 24),
          y: 12,
          opacity: 0,
        },
        {
          x: 0,
          y: 0,
          opacity: 1,
          duration: 0.58,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform",
        }
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <div
      ref={wrapperRef}
      className="mx-auto max-w-[1180px] overflow-hidden rounded-[22px] border border-purple-200/80 bg-white/95 p-2 sm:p-2.5 shadow-[0_12px_40px_rgba(15,23,42,0.08)] backdrop-blur-md dark:border-transparent dark:bg-[#151517]/95 dark:shadow-[0_12px_44px_rgba(0,0,0,0.45),inset_0_0_0_1px_rgba(255,255,255,0.075)] grid md:grid-cols-12 gap-2 sm:gap-2.5"
    >
      {/* Left panel: Recessed dotted Clients & Metrics stage */}
      <div
        data-contact-panel
        className="reactbits-dot-surface relative overflow-hidden md:col-span-5 rounded-[16px] border border-slate-900/[0.07] bg-slate-950/[0.03] p-5 sm:p-7 flex flex-col justify-between dark:border-white/[0.075] dark:bg-[#0b0b0c]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_90%_90%_at_50%_50%,transparent_48%,rgba(248,247,255,0.82)_100%)] dark:bg-[radial-gradient(ellipse_90%_90%_at_50%_50%,transparent_45%,rgba(11,11,12,0.88)_100%)]"
        />

        <div className="relative z-10">
          <div className="flex items-center justify-between gap-2 mb-5">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-widest text-purple-700 dark:text-[#a4a4ab]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Our Clients
            </span>
            <span className="h-2 w-2 rounded-full bg-orange-500" aria-hidden="true" />
          </div>

          <div className="grid grid-cols-3 gap-2.5 mb-7">
            {CLIENT_LOGO_IDS.map((num) => {
              const isInvesto = num === 2;
              const isTrinity = num === 10;
              const tileClass = isInvesto
                ? "border-slate-800/90 bg-slate-900 hover:border-purple-400/70 dark:border-white/[0.08] dark:bg-[#151517] dark:hover:border-white/[0.16]"
                : "border-slate-200/90 bg-white/95 hover:border-purple-300 dark:border-white/[0.08] dark:bg-[#151517] dark:hover:border-white/[0.16]";
              const imgClass = isTrinity
                ? "h-7 w-auto max-w-full object-contain contrast-[1.35] brightness-[0.82] saturate-125 dark:contrast-100 dark:brightness-110 dark:saturate-100"
                : "h-7 w-auto max-w-full object-contain dark:brightness-110";

              return (
                <div
                  key={num}
                  className={`flex h-12 items-center justify-center rounded-[12px] border px-2 py-1.5 shadow-2xs transition-colors ${tileClass}`}
                >
                  <Image
                    src={`/assets/clients_contact/${num}.png`}
                    alt={`PJN Technologies client ${num}`}
                    width={90}
                    height={36}
                    className={imgClass}
                  />
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-3 gap-2.5 border-t border-slate-200/80 dark:border-white/[0.08] pt-5">
            <div className="rounded-[12px] border border-slate-200/80 bg-white/90 px-2.5 py-3 text-center dark:border-white/[0.075] dark:bg-[#151517]">
              <p className="text-lg sm:text-xl font-medium tracking-tight text-blue-600 dark:text-[#fafafa]">
                <AnimatedCounter value="50+" />
              </p>
              <p className="mt-0.5 text-[11px] text-slate-600 dark:text-[#a4a4ab]">
                Projects
              </p>
            </div>
            <div className="rounded-[12px] border border-slate-200/80 bg-white/90 px-2.5 py-3 text-center dark:border-white/[0.075] dark:bg-[#151517]">
              <p className="text-lg sm:text-xl font-medium tracking-tight text-indigo-600 dark:text-[#fafafa]">
                <AnimatedCounter value="12+" />
              </p>
              <p className="mt-0.5 text-[11px] text-slate-600 dark:text-[#a4a4ab]">
                Years
              </p>
            </div>
            <div className="rounded-[12px] border border-slate-200/80 bg-white/90 px-2.5 py-3 text-center dark:border-white/[0.075] dark:bg-[#151517]">
              <p className="text-lg sm:text-xl font-medium tracking-tight text-purple-600 dark:text-[#fafafa]">
                <AnimatedCounter value="450+" />
              </p>
              <p className="mt-0.5 text-[11px] text-slate-600 dark:text-[#a4a4ab]">
                Specialists
              </p>
            </div>
          </div>
        </div>

        <div className="relative z-10 mt-7 border-t border-slate-200/80 dark:border-white/[0.08] pt-5">
          <p className="font-mono text-[10px] uppercase tracking-widest text-slate-500 dark:text-[#a4a4ab] mb-2">
            Direct Email
          </p>
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="inline-flex w-full items-center justify-between gap-2 rounded-[12px] border border-slate-200/90 bg-white/95 px-3.5 py-2.5 text-sm font-medium text-slate-900 transition-all hover:-translate-y-0.5 hover:border-purple-300 dark:border-white/[0.08] dark:bg-[#151517] dark:text-[#fafafa] dark:hover:border-white/[0.2]"
          >
            <span className="inline-flex items-center gap-2 truncate">
              <Mail className="h-4 w-4 shrink-0 text-blue-600 dark:text-cyan-400" aria-hidden="true" />
              <span className="truncate">{SITE_CONFIG.email}</span>
            </span>
            <span className="font-mono text-[11px] text-slate-500 dark:text-[#a4a4ab]">→</span>
          </a>
        </div>
      </div>

      {/* Right panel: Dotted ReactBits Surface Contact Form */}
      <div
        data-contact-panel
        className="reactbits-dot-surface relative overflow-hidden md:col-span-7 rounded-[16px] border border-slate-900/[0.07] bg-white/90 p-5 sm:p-8 dark:border-white/[0.075] dark:bg-[#0b0b0c]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_90%_90%_at_50%_50%,transparent_45%,rgba(255,255,255,0.82)_100%)] dark:bg-[radial-gradient(ellipse_90%_90%_at_50%_50%,transparent_42%,rgba(11,11,12,0.86)_100%)]"
        />

        <div className="relative z-10">
          <ContactForm
            mode={mode}
            heading={formHeading}
            submitLabel={submitLabel}
          />
        </div>
      </div>
    </div>
  );
}
