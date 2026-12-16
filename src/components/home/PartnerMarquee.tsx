import Image from "next/image";
import { PARTNER_LOGOS } from "@/data/home";

export function PartnerMarquee() {
  return (
    <div className="partner-carousel py-2">
      <div className="partner-track">
        {[0, 1].map((groupIndex) => (
          <div
            key={groupIndex}
            className="flex items-center gap-8 sm:gap-12"
            aria-hidden={groupIndex === 1}
          >
            {PARTNER_LOGOS.map((partner) => (
              <div
                key={`${groupIndex}-${partner.name}`}
                className="flex h-16 w-40 shrink-0 items-center justify-center rounded-xl border border-slate-200/80 bg-white px-4 py-2.5 shadow-2xs transition-transform hover:-translate-y-0.5 dark:border-white/10 dark:bg-white/95"
              >
                <Image
                  src={partner.src}
                  alt={groupIndex === 0 ? partner.alt : ""}
                  width={120}
                  height={40}
                  loading="lazy"
                  className="h-9 w-auto max-w-[120px] object-contain"
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
