import Image from "next/image";
import {
  Cpu,
  Gauge,
  Layers,
  ShieldCheck,
  Sparkles,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import type { ServiceCategory, ServiceOffering } from "@/data/services";

interface ServiceOfferingsCarouselProps {
  offerings: ServiceOffering[];
  category: ServiceCategory;
  slug: string;
  isDataEngineering?: boolean;
}

const SLUG_ARTWORK: Record<string, string> = {
  "software-engineering": "/assets/services/3d-software-engineering.jpg",
  "custom-software-development": "/assets/services/3d-custom-software.jpg",
  "ai-solutions-development": "/assets/services/3d-ai-solutions.jpg",
  "data-engineering": "/assets/services/3d-data-engineering.jpg",
  "mobile-app-development": "/assets/services/3d-mobile-app.jpg",
  "graphic-designing": "/assets/services/3d-graphic-design.jpg",
  seo: "/assets/services/3d-seo-search.jpg",
  content: "/assets/services/3d-content-marketing.jpg",
  ppc: "/assets/services/3d-ppc-performance.jpg",
  performance: "/assets/services/3d-performance-marketing.jpg",
  "social-media": "/assets/services/3d-social-content.jpg",
  email: "/assets/services/3d-email-marketing.jpg",
  mobile: "/assets/services/3d-mobile-marketing.jpg",
};

const SLOT_ICONS: readonly LucideIcon[] = [
  Layers,
  Cpu,
  Sparkles,
  Workflow,
  ShieldCheck,
  Gauge,
];

function getCardMeta(
  index: number,
  category: ServiceCategory,
  isDataEngineering: boolean
) {
  const Icon = SLOT_ICONS[index % SLOT_ICONS.length];
  const stepCode = String(index + 1).padStart(2, "0");
  const categoryCode = category === "technology" ? "TECH" : "GROWTH";
  const cardSurface = isDataEngineering
    ? "border-slate-200/90 bg-white/92 backdrop-blur-md dark:border-white/12 dark:bg-[#111216]/90"
    : "border-slate-200/90 bg-white/95 dark:border-transparent dark:bg-[#151517] dark:shadow-[0_6px_18px_rgba(0,0,0,0.067),inset_0_0_0_1px_rgba(255,255,255,0.075)]";
  const descTone = isDataEngineering
    ? "text-slate-700 dark:text-slate-200"
    : "text-slate-600 dark:text-[#a4a4ab]";

  return { Icon, stepCode, categoryCode, cardSurface, descTone };
}

function OfferingCarouselCard({
  item,
  index,
  artwork,
  category,
  isDataEngineering,
  isDuplicate,
}: {
  item: ServiceOffering;
  index: number;
  artwork: string;
  category: ServiceCategory;
  isDataEngineering: boolean;
  isDuplicate: boolean;
}) {
  const { Icon, stepCode, categoryCode, cardSurface, descTone } = getCardMeta(
    index,
    category,
    isDataEngineering
  );

  return (
    <article
      data-service-offering-card
      className={`group relative flex w-[310px] sm:w-[410px] lg:w-[440px] shrink-0 flex-col justify-between overflow-hidden rounded-[22px] border p-2 shadow-[0_6px_18px_rgba(0,0,0,0.067)] transition-[transform,box-shadow,border-color,background-color] duration-300 hover:-translate-y-1 hover:shadow-[0_6px_32px_rgba(0,0,0,0.13)] dark:hover:bg-[#19191d] dark:hover:shadow-[0_6px_32px_rgba(0,0,0,0.28),inset_0_0_0_1px_rgba(255,255,255,0.18)] ${cardSurface}`}
    >
      {/* Recessed ReactBits dark editorial preview header */}
      <div className="relative h-36 sm:h-40 w-full overflow-hidden rounded-[16px] border border-slate-900/[0.08] bg-[#0b0b0c] p-4 dark:border-white/[0.075]">
        <Image
          src={artwork}
          alt={isDuplicate ? "" : item.title}
          width={640}
          height={360}
          loading="lazy"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-35 transition-transform duration-500 group-hover:scale-105 group-hover:opacity-50"
        />
        <div
          aria-hidden="true"
          className="reactbits-dot-surface pointer-events-none absolute inset-0 opacity-45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0b0c] via-[#0b0b0c]/55 to-[#0b0b0c]/30"
        />

        <div className="relative z-10 flex h-full flex-col justify-between">
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-[10px] border border-white/15 bg-white/[0.06] px-2.5 py-1 font-mono text-[11px] font-medium tracking-wider text-white/85 backdrop-blur-sm">
              <span
                className="h-1.5 w-1.5 rounded-full bg-orange-500"
                aria-hidden="true"
              />
              {stepCode} / {categoryCode}
            </span>

            <span className="inline-flex h-9 w-9 items-center justify-center rounded-[12px] border border-white/15 bg-white/[0.08] text-white shadow-xs backdrop-blur-sm transition-transform duration-300 group-hover:scale-105">
              <Icon className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono text-[#a4a4ab]">
            <span>PJN ARCHITECTURE</span>
            <span className="text-white/75">PRODUCTION READY</span>
          </div>
        </div>
      </div>

      {/* Card Copy & Tags */}
      <div className="flex flex-1 flex-col justify-between px-4 pt-4 pb-3.5">
        <div>
          <h3 className="text-[18px] sm:text-[20px] font-medium tracking-[-0.02em] leading-snug text-slate-950 dark:text-[#fafafa]">
            {item.title}
          </h3>
          <p className={`mt-2 text-[14px] leading-[1.6] ${descTone}`}>
            {item.description}
          </p>
        </div>

        {item.tags && item.tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-[10px] border border-slate-200/80 bg-slate-100/80 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-[#a4a4ab]"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

function MobileOfferingCard({
  item,
  index,
  artwork,
  category,
  isDataEngineering,
}: {
  item: ServiceOffering;
  index: number;
  artwork: string;
  category: ServiceCategory;
  isDataEngineering: boolean;
}) {
  const { Icon, stepCode, categoryCode, cardSurface, descTone } = getCardMeta(
    index,
    category,
    isDataEngineering
  );

  return (
    <article
      data-mobile-offering-card
      className={`group flex min-w-0 flex-col justify-between overflow-hidden rounded-[16px] border p-1.5 shadow-[0_4px_14px_rgba(0,0,0,0.06)] ${cardSurface}`}
    >
      {/* Compact Recessed Dark Header preserving ReactBits identity */}
      <div className="relative overflow-hidden rounded-[12px] border border-slate-900/[0.08] bg-[#0b0b0c] px-2.5 py-2 dark:border-white/[0.075]">
        <Image
          src={artwork}
          alt={item.title}
          width={320}
          height={180}
          loading="lazy"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-30"
        />
        <div
          aria-hidden="true"
          className="reactbits-dot-surface pointer-events-none absolute inset-0 opacity-40"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0b0c]/85 via-[#0b0b0c]/40 to-transparent"
        />

        <div className="relative z-10 flex items-center justify-between gap-1.5">
          <span className="inline-flex items-center gap-1 rounded-[8px] border border-white/15 bg-white/[0.07] px-1.5 py-0.5 font-mono text-[10px] font-medium tracking-wide text-white/90 backdrop-blur-xs">
            <span
              className="h-1.5 w-1.5 rounded-full bg-orange-500"
              aria-hidden="true"
            />
            <span>{stepCode}</span>
            <span className="hidden min-[380px]:inline text-white/55">
              / {categoryCode}
            </span>
          </span>

          <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-[8px] border border-white/15 bg-white/[0.08] text-white backdrop-blur-xs">
            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </div>
      </div>

      {/* Compact Copy & Concise Tags */}
      <div className="flex flex-1 flex-col justify-between px-2 pt-2.5 pb-2">
        <div className="min-w-0">
          <h3 className="text-[13px] min-[380px]:text-[14px] font-medium tracking-[-0.015em] leading-snug text-slate-950 dark:text-[#fafafa]">
            {item.title}
          </h3>
          <p
            className={`mt-1 line-clamp-3 text-[11px] min-[380px]:text-[11.5px] leading-[1.45] ${descTone}`}
          >
            {item.description}
          </p>
        </div>

        {item.tags && item.tags.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1">
            {item.tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="truncate max-w-full rounded-[7px] border border-slate-200/80 bg-slate-100/80 px-1.5 py-0.5 font-mono text-[9.5px] font-medium text-slate-700 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-[#a4a4ab]"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

export function ServiceOfferingsCarousel({
  offerings,
  category,
  slug,
  isDataEngineering = false,
}: ServiceOfferingsCarouselProps) {
  const artwork =
    SLUG_ARTWORK[slug] ??
    (category === "technology"
      ? "/assets/services/3d-software-engineering.jpg"
      : "/assets/services/3d-seo-search.jpg");

  const splitIdx = Math.max(1, Math.floor(offerings.length / 2));
  const rowOne = offerings.map((item, idx) => ({ item, index: idx }));
  const rowTwo = [...rowOne.slice(splitIdx), ...rowOne.slice(0, splitIdx)];

  const stageSurface = isDataEngineering
    ? "border-purple-200/70 bg-white/70 backdrop-blur-md dark:border-white/12 dark:bg-[#0b0b0c]/80"
    : "border-purple-200/60 bg-white/55 dark:border-transparent dark:bg-[#0b0b0c] dark:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.075)]";

  return (
    <div
      className={`reactbits-dot-surface relative overflow-hidden rounded-[22px] border p-3 sm:p-4 md:px-0 md:py-10 shadow-inner ${stageSurface}`}
    >
      {/* Mobile (< md): Compact 2-column vertical scan grid (no slow auto-scroll) */}
      <div
        data-mobile-offerings-grid
        className="relative z-20 grid grid-cols-2 gap-2.5 min-[390px]:gap-3 md:hidden"
      >
        {offerings.map((item, idx) => (
          <MobileOfferingCard
            key={`mob-${item.title}`}
            item={item}
            index={idx}
            artwork={artwork}
            category={category}
            isDataEngineering={isDataEngineering}
          />
        ))}
      </div>

      {/* Desktop & Tablet (>= md): Unchanged continuous dual-row marquee carousel */}
      <div className="hidden md:block">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-[#faf8ff]/50 via-transparent to-[#faf8ff]/50 dark:from-[#0b0b0c]/75 dark:via-transparent dark:to-[#0b0b0c]/75"
        />

        <div className="reactbits-wall-stage relative z-20 space-y-5">
          {/* Track 1: Smooth slow left scroll */}
          <div className="review-carousel">
            <div className="review-track gap-5 pr-5">
              {[0, 1].map((dup) => (
                <div
                  key={`row1-${dup}`}
                  aria-hidden={dup === 1}
                  className="flex shrink-0 items-stretch gap-5"
                >
                  {rowOne.map(({ item, index }) => (
                    <OfferingCarouselCard
                      key={`r1-${dup}-${item.title}`}
                      item={item}
                      index={index}
                      artwork={artwork}
                      category={category}
                      isDataEngineering={isDataEngineering}
                      isDuplicate={dup === 1}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Track 2: Counter-scrolling big cards row */}
          <div className="review-carousel">
            <div className="review-track-reverse gap-5 pr-5">
              {[0, 1].map((dup) => (
                <div
                  key={`row2-${dup}`}
                  aria-hidden={dup === 1}
                  className="flex shrink-0 items-stretch gap-5"
                >
                  {rowTwo.map(({ item, index }) => (
                    <OfferingCarouselCard
                      key={`r2-${dup}-${item.title}`}
                      item={item}
                      index={index}
                      artwork={artwork}
                      category={category}
                      isDataEngineering={isDataEngineering}
                      isDuplicate={dup === 1}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
