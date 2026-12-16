import Image from "next/image";
import { Quote, Star } from "lucide-react";
import { TESTIMONIALS } from "@/data/home";

export function AnimatedTestimonials() {
  return (
    <div className="review-carousel py-2">
      <div className="review-track">
        {[0, 1].map((groupIndex) => (
          <div
            key={groupIndex}
            className="flex items-stretch gap-6 pr-6"
            aria-hidden={groupIndex === 1}
          >
            {TESTIMONIALS.map((item) => (
              <article
                key={`${groupIndex}-${item.name}`}
                data-testimonial-card
                className="flex w-[320px] sm:w-[380px] shrink-0 flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-7 shadow-sm dark:border-white/10 dark:bg-[#0b101d]"
              >
                <div>
                  <div className="mb-5 flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3.5">
                      {item.avatar ? (
                        <Image
                          src={item.avatar}
                          alt={groupIndex === 0 ? item.name : ""}
                          width={48}
                          height={48}
                          loading="lazy"
                          className="h-12 w-12 shrink-0 rounded-full object-cover ring-2 ring-slate-200 dark:ring-white/15"
                        />
                      ) : (
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 text-sm font-semibold text-white">
                          {item.initials}
                        </div>
                      )}
                      <div>
                        <p className="text-base font-semibold text-slate-900 dark:text-white">
                          {item.name}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">
                          {item.role}
                        </p>
                      </div>
                    </div>

                    <Quote
                      className="h-5 w-5 shrink-0 text-blue-500/40 dark:text-blue-400/40"
                      aria-hidden="true"
                    />
                  </div>

                  {/* Static 5-star rating */}
                  <div
                    className="mb-4 flex items-center gap-1 text-amber-400"
                    aria-label={groupIndex === 0 ? "5 out of 5 stars" : undefined}
                  >
                    {Array.from({ length: 5 }).map((_, starIdx) => (
                      <Star
                        key={starIdx}
                        className="h-4 w-4 fill-current"
                        aria-hidden="true"
                      />
                    ))}
                  </div>

                  {/* Complete static testimonial copy */}
                  <blockquote className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-200">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                </div>
              </article>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
