import Image from "next/image";
import { Quote, Star } from "lucide-react";
import { TESTIMONIALS } from "@/data/home";

const ROW_ONE = TESTIMONIALS;
const ROW_TWO = [...TESTIMONIALS.slice(3), ...TESTIMONIALS.slice(0, 3)];

function ReviewCard({
  item,
  isDuplicate,
}: {
  item: (typeof TESTIMONIALS)[number];
  isDuplicate: boolean;
}) {
  return (
    <article
      data-testimonial-card
      className="group relative flex w-[300px] sm:w-[370px] shrink-0 flex-col justify-between overflow-hidden rounded-[22px] border border-slate-200/90 bg-white/95 p-6 shadow-[0_6px_18px_rgba(0,0,0,0.067)] transition-transform duration-300 hover:-translate-y-1 dark:border-transparent dark:bg-[#151517] dark:shadow-[0_6px_18px_rgba(0,0,0,0.067),inset_0_0_0_1px_rgba(255,255,255,0.075)]"
    >
      <div
        aria-hidden="true"
        className="reactbits-dot-surface pointer-events-none absolute inset-0 opacity-30 [mask-image:radial-gradient(circle_at_90%_10%,black_10%,transparent_65%)]"
      />

      <div className="relative z-10">
        <div className="mb-4 flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            {item.avatar ? (
              <Image
                src={item.avatar}
                alt={isDuplicate ? "" : item.name}
                width={44}
                height={44}
                loading="lazy"
                className="h-11 w-11 shrink-0 rounded-full object-cover ring-2 ring-purple-200/80 dark:ring-white/15"
              />
            ) : (
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-purple-600 to-indigo-600 text-xs font-semibold text-white">
                {item.initials}
              </div>
            )}
            <div className="min-w-0">
              <p className="truncate text-[15px] font-medium text-slate-900 dark:text-[#fafafa]">
                {item.name}
              </p>
              <p className="truncate text-xs text-slate-500 dark:text-[#a4a4ab]">
                {item.role}
              </p>
            </div>
          </div>

          <Quote
            className="h-4.5 w-4.5 shrink-0 text-purple-500/45 dark:text-purple-400/45"
            aria-hidden="true"
          />
        </div>

        {/* Static 5-star rating */}
        <div
          className="mb-3 flex items-center gap-1 text-amber-400"
          aria-label={!isDuplicate ? "5 out of 5 stars" : undefined}
        >
          {Array.from({ length: 5 }).map((_, starIdx) => (
            <Star
              key={starIdx}
              className="h-3.5 w-3.5 fill-current"
              aria-hidden="true"
            />
          ))}
        </div>

        <blockquote className="text-[14px] leading-relaxed text-slate-700 dark:text-[#fafafa]/90">
          &ldquo;{item.quote}&rdquo;
        </blockquote>
      </div>
    </article>
  );
}

export function AnimatedTestimonials() {
  return (
    <div className="reactbits-dot-surface relative overflow-hidden rounded-[22px] border border-purple-200/60 bg-white/55 py-8 sm:py-10 shadow-inner dark:border-transparent dark:bg-[#0b0b0c] dark:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.075)]">
      {/* Soft top/bottom vignette matching ReactBits wall aesthetic */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-[#faf8ff]/50 via-transparent to-[#faf8ff]/50 dark:from-[#0b0b0c]/75 dark:via-transparent dark:to-[#0b0b0c]/75"
      />

      <div className="reactbits-wall-stage relative z-20 space-y-5">
        {/* Track 1: Smooth slow left scroll */}
        <div className="overflow-hidden">
          <div className="review-track">
            {[0, 1].map((groupIndex) => (
              <div
                key={`row1-${groupIndex}`}
                className="flex items-stretch gap-5 pr-5"
                aria-hidden={groupIndex === 1}
              >
                {ROW_ONE.map((item) => (
                  <ReviewCard
                    key={`row1-${groupIndex}-${item.name}`}
                    item={item}
                    isDuplicate={groupIndex === 1}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Track 2: Smooth slow opposite scroll */}
        <div className="overflow-hidden">
          <div className="review-track-reverse">
            {[0, 1].map((groupIndex) => (
              <div
                key={`row2-${groupIndex}`}
                className="flex items-stretch gap-5 pr-5"
                aria-hidden={groupIndex === 1}
              >
                {ROW_TWO.map((item) => (
                  <ReviewCard
                    key={`row2-${groupIndex}-${item.name}`}
                    item={item}
                    isDuplicate={true}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
