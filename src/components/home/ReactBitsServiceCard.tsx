import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { HomeSpotlightCard } from "@/components/home/HomeSpotlightCard";

interface ReactBitsServiceCardProps {
  title: string;
  description: string;
  href: string;
  image: string;
  imageScale?: number;
  wideHorizontal?: boolean;
}

export function ReactBitsServiceCard({
  title,
  description,
  href,
  image,
  imageScale = 1.4,
  wideHorizontal = false,
}: ReactBitsServiceCardProps) {
  const previewStage = (
    <div
      className={`relative flex items-center justify-center overflow-hidden rounded-[12px] sm:rounded-[16px] border border-slate-900/[0.08] bg-[#111111] dark:border-white/[0.06] dark:bg-[#111111] ${
        wideHorizontal
          ? "h-36 sm:h-56 lg:h-60 lg:w-[54%] shrink-0"
          : "h-36 sm:h-56 w-full"
      }`}
    >
      <span className="flex h-full w-full items-center justify-center transition-transform duration-500 ease-out group-hover:scale-105">
        <Image
          src={image}
          alt={title}
          width={800}
          height={800}
          style={{ transform: `scale(${imageScale})` }}
          className="h-full w-full object-contain object-center"
        />
      </span>

      {/* Subtle bottom vignette blending cleanly with card body */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-5 sm:h-8 bg-gradient-to-t from-[#111111]/70 via-transparent to-transparent"
      />
    </div>
  );

  return (
    <Link
      href={href}
      className="group block h-full min-w-0 rounded-[16px] sm:rounded-[22px] transition-transform duration-200 hover:-translate-y-1 active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-700"
    >
      <HomeSpotlightCard
        className={`flex h-full min-w-0 rounded-[16px] sm:rounded-[22px] p-1 sm:p-1.5 ${
          wideHorizontal
            ? "flex-col lg:flex-row-reverse lg:items-center gap-1.5 sm:gap-3"
            : "flex-col justify-between gap-1.5 sm:gap-2"
        }`}
      >
        {previewStage}

        <div
          className={`flex flex-col justify-center px-2 pt-1.5 pb-2.5 sm:px-3.5 sm:pt-2.5 sm:pb-3.5 ${
            wideHorizontal ? "lg:flex-1 lg:px-6" : ""
          }`}
        >
          <div className="flex items-start justify-between gap-1.5 sm:gap-3">
            <h4 className="text-[13px] sm:text-[17px] font-medium tracking-[-0.015em] leading-snug text-slate-900 dark:text-[#fafafa]">
              {title}
            </h4>
            <ArrowUpRight
              className="mt-0.5 h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 text-slate-400 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-slate-900 dark:text-[#a4a4ab] dark:group-hover:text-[#fafafa]"
              aria-hidden="true"
            />
          </div>
          <p className="mt-1 sm:mt-1.5 text-[11.5px] sm:text-[14px] leading-snug sm:leading-relaxed text-slate-600 dark:text-[#a4a4ab] line-clamp-2">
            {description}
          </p>
        </div>
      </HomeSpotlightCard>
    </Link>
  );
}
