import Image from "next/image";
import { PARTNER_LOGOS } from "@/data/home";

const TONE_FILTER_CLASSES = {
  light: "invert hue-rotate-180 brightness-90 dark:filter-none",
  dark: "dark:invert dark:hue-rotate-180 dark:brightness-115",
  color: "dark:brightness-125 dark:contrast-110",
} as const;

export function PartnerMarquee() {
  return (
    <div className="partner-carousel py-2">
      <div className="partner-track">
        {[0, 1].map((groupIndex) => (
          <div
            key={groupIndex}
            className="flex items-center gap-6 sm:gap-10"
            aria-hidden={groupIndex === 1}
          >
            {PARTNER_LOGOS.map((partner) => (
              <div
                key={`${groupIndex}-${partner.name}`}
                className="flex h-16 w-40 shrink-0 items-center justify-center rounded-xl border border-slate-200/80 bg-white/90 px-4 py-2.5 shadow-2xs transition-transform hover:-translate-y-0.5 dark:border-white/10 dark:bg-white/[0.04]"
              >
                <Image
                  src={partner.src}
                  alt={groupIndex === 0 ? partner.alt : ""}
                  width={120}
                  height={40}
                  className={`h-9 w-auto max-w-[120px] object-contain ${TONE_FILTER_CLASSES[partner.tone]}`}
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
