import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import { HomeSpotlightCard } from "@/components/home/HomeSpotlightCard";

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const numLabel = String(index + 1).padStart(2, "0");
  const hasLiveUrl = Boolean(project.url && project.url !== "#");

  return (
    <HomeSpotlightCard className="group flex h-full flex-col justify-between rounded-[22px] p-2 transition-transform duration-200 hover:-translate-y-1">
      <div>
        <div className="relative h-52 sm:h-56 w-full overflow-hidden rounded-[16px] border border-slate-900/[0.08] bg-[#111111] dark:border-white/[0.075]">
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111111]/80 via-transparent to-[#111111]/20"
          />
          <div className="absolute inset-x-3 top-3 z-10 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-[10px] border border-white/15 bg-[#0b0b0c]/80 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-white/90 backdrop-blur-sm">
              <span
                className="h-1.5 w-1.5 rounded-full bg-orange-500"
                aria-hidden="true"
              />
              {numLabel} / {project.category}
            </span>
            <span className="rounded-[10px] border border-white/15 bg-[#0b0b0c]/80 px-2.5 py-1 font-mono text-[10px] text-slate-300 backdrop-blur-sm">
              {project.year}
            </span>
          </div>
        </div>

        <div className="px-3.5 pt-4 pb-2">
          <span className="inline-block rounded-[8px] border border-slate-200/80 bg-slate-100/80 px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-700 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-[#a4a4ab]">
            {project.technology}
          </span>

          <h3 className="mt-3 text-[20px] font-medium tracking-[-0.02em] text-slate-950 dark:text-[#fafafa]">
            {project.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-[#a4a4ab] line-clamp-3">
            {project.description}
          </p>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between rounded-[14px] border border-slate-900/[0.06] bg-slate-950/[0.03] px-4 py-2.5 dark:border-white/[0.075] dark:bg-[#0b0b0c]">
        <Link
          href={`/case-study/${project.slug}`}
          className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-purple-700 hover:underline dark:text-purple-300"
        >
          View Case Study
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
        {hasLiveUrl ? (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-mono text-xs font-medium text-slate-600 hover:text-slate-950 dark:text-[#a4a4ab] dark:hover:text-white"
            aria-label={`Visit ${project.title} live website`}
          >
            Live Site
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        ) : (
          <span className="font-mono text-xs text-slate-400 dark:text-slate-500">
            Internal
          </span>
        )}
      </div>
    </HomeSpotlightCard>
  );
}
