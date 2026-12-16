import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink } from "lucide-react";
import { getProjectById, PROJECTS } from "@/data/projects";
import { SITE_CONFIG, SITE_URL } from "@/data/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { HomeSpotlightCard } from "@/components/home/HomeSpotlightCard";

interface CaseStudyPageProps {
  searchParams: Promise<{ id?: string | string[] }>;
}

export async function generateMetadata({
  searchParams,
}: CaseStudyPageProps): Promise<Metadata> {
  const resolved = await searchParams;
  const project = getProjectById(resolved.id);

  return {
    title: `${project.title} — Case Studies & Success Stories - PJN Technologies`,
    description: project.description,
    alternates: {
      canonical: `${SITE_URL}/case-study`,
    },
    openGraph: {
      title: `${project.title} - Case Study | PJN Technologies`,
      description: project.description,
      url: `${SITE_URL}/case-study?id=${project.id}`,
    },
  };
}

export default async function CaseStudyPage({
  searchParams,
}: CaseStudyPageProps) {
  const resolved = await searchParams;
  const project = getProjectById(resolved.id);

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: "Case Studies",
        item: `${SITE_URL}/case-study`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: project.title,
        item: `${SITE_URL}/case-study?id=${project.id}`,
      },
    ],
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: project.title,
    description: project.description,
    url: `${SITE_URL}/case-study?id=${project.id}`,
    author: { "@type": "Organization", name: SITE_CONFIG.name },
    publisher: { "@type": "Organization", name: SITE_CONFIG.name },
  };

  const CASE_METRICS = [
    { label: "Duration", value: project.caseStudy.duration },
    { label: "Team Size", value: project.caseStudy.teamSize },
    { label: "Client", value: project.caseStudy.client },
  ];

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={articleSchema} />

      <article className="mx-auto max-w-[1324px] px-4 sm:px-6 lg:px-8 pt-12 pb-20 md:pt-16 space-y-8">
        {/* Top Back Navigation & Case Study Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white/90 px-4 py-2 text-xs font-medium text-slate-700 shadow-2xs transition-colors hover:bg-white hover:text-slate-950 dark:border-white/[0.1] dark:bg-[#151517] dark:text-slate-300 dark:hover:bg-[#19191d] dark:hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to Portfolio
          </Link>

          <div className="flex flex-wrap gap-2">
            {PROJECTS.map((item) => {
              const active = item.id === project.id;
              return (
                <Link
                  key={item.id}
                  href={`/case-study?id=${item.id}`}
                  className={`rounded-full px-3.5 py-1.5 font-mono text-xs font-medium transition-all ${
                    active
                      ? "bg-slate-950 text-white shadow-sm dark:bg-[#fafafa] dark:text-[#0b0b0c]"
                      : "border border-slate-200/80 bg-white/90 text-slate-600 hover:bg-white hover:text-slate-950 dark:border-white/[0.1] dark:bg-[#151517] dark:text-[#a4a4ab] dark:hover:bg-[#19191d] dark:hover:text-white"
                  }`}
                >
                  {item.title}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Hero Stage — ReactBits Dotted Backdrop + SpotlightCard Preview */}
        <section className="reactbits-dot-surface relative overflow-hidden rounded-[22px] border border-purple-200/70 bg-white/80 p-6 sm:p-10 lg:p-12 shadow-[0_8px_32px_rgba(15,23,42,0.06)] dark:border-transparent dark:bg-[#0b0b0c] dark:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.075)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_85%_85%_at_50%_50%,transparent_42%,rgba(250,248,255,0.82)_100%)] dark:bg-[radial-gradient(ellipse_85%_85%_at_50%_50%,transparent_42%,rgba(11,11,12,0.88)_100%)]"
          />

          <div className="relative z-10 grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white/95 px-3.5 py-1 font-mono text-[11px] font-medium uppercase tracking-widest text-purple-700 shadow-2xs dark:border-white/[0.1] dark:bg-[#151517] dark:text-[#a4a4ab]">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-orange-500"
                  aria-hidden="true"
                />
                Case Study 0{project.id}
              </p>

              <h1 className="text-3xl sm:text-5xl font-medium tracking-[-0.035em] leading-[1.08] text-slate-950 dark:text-[#fafafa]">
                {project.title}
              </h1>

              <div className="flex flex-wrap gap-2">
                <span className="rounded-[10px] border border-slate-200/80 bg-white/90 px-3 py-1 font-mono text-xs font-medium text-blue-700 dark:border-white/[0.1] dark:bg-[#151517] dark:text-blue-300">
                  {project.category}
                </span>
                <span className="rounded-[10px] border border-slate-200/80 bg-white/90 px-3 py-1 font-mono text-xs font-medium text-emerald-700 dark:border-white/[0.1] dark:bg-[#151517] dark:text-emerald-300">
                  {project.technology}
                </span>
                <span className="rounded-[10px] border border-slate-200/80 bg-white/90 px-3 py-1 font-mono text-xs font-medium text-slate-700 dark:border-white/[0.1] dark:bg-[#151517] dark:text-[#a4a4ab]">
                  {project.year}
                </span>
              </div>

              <p className="text-base sm:text-[17px] leading-relaxed text-slate-700 dark:text-[#cbd5e1]">
                {project.description}
              </p>

              <div className="pt-2">
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="liquid-glass-cta-primary inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105"
                >
                  Visit Live Project
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <HomeSpotlightCard className="rounded-[22px] p-2">
                <div className="relative h-64 sm:h-80 w-full overflow-hidden rounded-[16px] border border-slate-900/[0.08] bg-[#111111] dark:border-white/[0.075]">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-center"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#111111]/75 via-transparent to-transparent"
                  />
                </div>
              </HomeSpotlightCard>
            </div>
          </div>
        </section>

        {/* Engagement Telemetry */}
        <section className="grid md:grid-cols-3 gap-4 sm:gap-5">
          {CASE_METRICS.map((m, idx) => (
            <HomeSpotlightCard key={m.label} className="rounded-[22px] p-2">
              <div className="reactbits-dot-surface rounded-[16px] border border-slate-900/[0.06] bg-slate-950/[0.035] px-5 py-6 text-center dark:border-white/[0.075] dark:bg-[#0b0b0c]">
                <span className="mb-1.5 block font-mono text-[10px] uppercase tracking-widest text-slate-500 dark:text-[#a4a4ab]">
                  0{idx + 1} / {m.label}
                </span>
                <p className="text-xl sm:text-2xl font-medium tracking-tight text-slate-950 dark:text-[#fafafa]">
                  {m.value}
                </p>
              </div>
            </HomeSpotlightCard>
          ))}
        </section>

        {/* Architectural Breakdown */}
        <section className="grid lg:grid-cols-12 gap-5 items-stretch">
          <HomeSpotlightCard className="lg:col-span-6 rounded-[22px] p-6 sm:p-8 space-y-6">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-widest text-purple-600 dark:text-purple-300">
                01 / Context
              </span>
              <h2 className="mt-1.5 text-2xl font-medium tracking-[-0.025em] text-slate-950 dark:text-[#fafafa]">
                Project Overview
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
                {project.caseStudy.overview}
              </p>
            </div>

            <div className="border-t border-slate-200/80 pt-6 dark:border-white/[0.08]">
              <span className="font-mono text-[11px] uppercase tracking-widest text-orange-600 dark:text-orange-400">
                02 / Bottleneck
              </span>
              <h2 className="mt-1.5 text-2xl font-medium tracking-[-0.025em] text-slate-950 dark:text-[#fafafa]">
                The Challenge
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
                {project.caseStudy.challenge}
              </p>
            </div>

            <div className="border-t border-slate-200/80 pt-6 dark:border-white/[0.08]">
              <span className="font-mono text-[11px] uppercase tracking-widest text-cyan-700 dark:text-cyan-400">
                03 / Architecture
              </span>
              <h2 className="mt-1.5 text-2xl font-medium tracking-[-0.025em] text-slate-950 dark:text-[#fafafa]">
                Our Solution
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
                {project.caseStudy.solution}
              </p>
            </div>
          </HomeSpotlightCard>

          <div className="lg:col-span-6 flex flex-col gap-5">
            <HomeSpotlightCard className="flex-1 rounded-[22px] p-6 sm:p-8">
              <span className="font-mono text-[11px] uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                04 / Outcomes
              </span>
              <h2 className="mt-1.5 text-2xl font-medium tracking-[-0.025em] text-slate-950 dark:text-[#fafafa]">
                Results &amp; Impact
              </h2>
              <div className="mt-5 space-y-3">
                {project.caseStudy.results.map((res) => (
                  <div
                    key={res}
                    className="flex items-start gap-3 rounded-[14px] border border-slate-900/[0.06] bg-slate-950/[0.03] px-4 py-3.5 dark:border-white/[0.075] dark:bg-[#0b0b0c]"
                  >
                    <CheckCircle2
                      className="h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="text-sm sm:text-[15px] leading-relaxed text-slate-700 dark:text-slate-200">
                      {res}
                    </span>
                  </div>
                ))}
              </div>
            </HomeSpotlightCard>

            <HomeSpotlightCard className="rounded-[22px] p-6 sm:p-8">
              <span className="font-mono text-[11px] uppercase tracking-widest text-purple-600 dark:text-[#a4a4ab]">
                05 / Stack
              </span>
              <h2 className="mt-1.5 text-2xl font-medium tracking-[-0.025em] text-slate-950 dark:text-[#fafafa]">
                Technologies Used
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.caseStudy.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-[10px] border border-slate-200/80 bg-slate-100/80 px-3.5 py-1.5 font-mono text-xs font-medium text-slate-800 dark:border-white/[0.1] dark:bg-[#0b0b0c] dark:text-[#fafafa]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </HomeSpotlightCard>
          </div>
        </section>

        {/* Bottom CTA */}
        <HomeSpotlightCard className="rounded-[22px] p-2">
          <div className="reactbits-dot-surface rounded-[16px] border border-slate-900/[0.06] bg-white/85 p-8 sm:p-12 text-center dark:border-white/[0.075] dark:bg-[#0b0b0c]">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-purple-600 dark:text-[#a4a4ab]">
              Next Engagement
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-medium tracking-[-0.03em] text-slate-950 dark:text-[#fafafa]">
              Ready to Start Your Project?
            </h2>
            <p className="mt-3 mx-auto max-w-xl mb-7 text-slate-600 dark:text-[#a4a4ab]">
              Let&apos;s discuss how we can help you achieve similar results and
              deliver exceptional outcomes.
            </p>
            <div className="flex flex-wrap justify-center gap-3.5">
              <Link
                href="/Contact"
                className="liquid-glass-cta-primary inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105"
              >
                Start a Conversation
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/work"
                className="liquid-glass-cta-secondary inline-flex items-center rounded-full px-6 py-3 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105"
              >
                View More Projects
              </Link>
            </div>
          </div>
        </HomeSpotlightCard>
      </article>
    </>
  );
}
