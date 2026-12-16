import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface ReactBitsServiceCardProps {
  title: string;
  description: string;
  href: string;
  image: string;
  leftPeek: string;
  rightPeek: string;
  wideHorizontal?: boolean;
}

export function ReactBitsServiceCard({
  title,
  description,
  href,
  image,
  leftPeek,
  rightPeek,
  wideHorizontal = false,
}: ReactBitsServiceCardProps) {
  const previewStage = (
    <div
      className={`relative overflow-hidden rounded-[12px] sm:rounded-[16px] border border-slate-900/[0.08] bg-[#0b0b0c] px-1.5 pt-2 pb-1.5 sm:px-3 sm:pt-4 sm:pb-3 dark:border-white/[0.075] dark:bg-[#0b0b0c] ${
        wideHorizontal
          ? "h-24 sm:h-52 lg:h-56 lg:w-[54%] shrink-0"
          : "h-24 sm:h-52 w-full"
      }`}
    >
      {/* 3-layer overlapping preview deck matching ReactBits showcase */}
      <div className="relative flex h-full w-full items-center justify-center">
        {/* Left peeking frame */}
        <div
          aria-hidden="true"
          className="absolute left-0.5 sm:left-3 h-[76%] w-[44%] overflow-hidden rounded-[10px] sm:rounded-[14px] border border-white/[0.075] bg-[#151517] opacity-55 transition-transform duration-300 group-hover:-translate-x-1.5 group-hover:opacity-75"
        >
          <Image
            src={leftPeek}
            alt=""
            width={400}
            height={225}
            className="h-full w-full object-cover object-left"
          />
        </div>

        {/* Right peeking frame */}
        <div
          aria-hidden="true"
          className="absolute right-0.5 sm:right-3 h-[76%] w-[44%] overflow-hidden rounded-[10px] sm:rounded-[14px] border border-white/[0.075] bg-[#151517] opacity-55 transition-transform duration-300 group-hover:translate-x-1.5 group-hover:opacity-75"
        >
          <Image
            src={rightPeek}
            alt=""
            width={400}
            height={225}
            className="h-full w-full object-cover object-right"
          />
        </div>

        {/* Center focal service artwork card */}
        <div className="relative z-10 h-[92%] w-[78%] sm:w-[72%] overflow-hidden rounded-[10px] sm:rounded-[14px] border border-white/[0.14] bg-[#09090b] shadow-[0_6px_32px_rgba(0,0,0,0.45)] transition-transform duration-300 group-hover:scale-[1.02]">
          <Image
            src={image}
            alt={title}
            width={640}
            height={360}
            className="h-full w-full object-contain object-center"
          />
        </div>
      </div>

      {/* Bottom dissolve inside recessed preview stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-6 sm:h-10 bg-gradient-to-t from-[#0b0b0c] via-[#0b0b0c]/45 to-transparent"
      />
    </div>
  );

  return (
    <Link
      href={href}
      className={`group flex h-full min-w-0 rounded-[16px] sm:rounded-[22px] border border-slate-200/90 bg-white/95 p-1 sm:p-1.5 shadow-[0_6px_18px_rgba(0,0,0,0.067)] transition-[border-color,box-shadow,transform,background-color] duration-200 hover:-translate-y-1 hover:border-purple-400/70 hover:shadow-[0_6px_32px_rgba(0,0,0,0.13)] active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-700 dark:border-transparent dark:bg-[#151517] dark:shadow-[0_6px_18px_rgba(0,0,0,0.067),inset_0_0_0_1px_rgba(255,255,255,0.075)] dark:hover:bg-[#19191d] dark:hover:shadow-[0_6px_32px_rgba(0,0,0,0.28),inset_0_0_0_1px_rgba(255,255,255,0.18)] ${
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
    </Link>
  );
}
