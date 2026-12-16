import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, ExternalLink } from "lucide-react";
import { getProjectById, PROJECTS } from "@/data/projects";
import { SITE_CONFIG, SITE_URL } from "@/data/site";
import { JsonLd } from "@/components/seo/JsonLd";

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

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={articleSchema} />

      <article className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Portfolio
          </Link>

          <div className="flex flex-wrap gap-2">
            {PROJECTS.map((item) => (
              <Link
                key={item.id}
                href={`/case-study?id=${item.id}`}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  item.id === project.id
                    ? "bg-blue-600 text-white"
                    : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-white/15 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/10"
                }`}
              >
                {item.title}
              </Link>
            ))}
          </div>
        </div>

        {/* Hero */}
        <div className="grid md:grid-cols-2 gap-8 items-center pb-12 border-b border-slate-200 dark:border-white/10">
          <div className="space-y-5">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-slate-900 dark:text-white">
              {project.title}
            </h1>
            <div className="flex flex-wrap gap-2.5">
              <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700 dark:bg-blue-500/15 dark:text-blue-300">
                {project.category}
              </span>
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
                {project.technology}
              </span>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 dark:bg-white/10 dark:text-slate-300">
                {project.year}
              </span>
            </div>
            <p className="text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300">
              {project.description}
            </p>
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100"
            >
              Visit Live Project
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="relative h-64 sm:h-80 w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm dark:border-white/10 dark:bg-slate-900">
            <Image
              src={project.image}
              alt={project.title}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* Details */}
        <div className="py-12 space-y-10">
          <div className="grid md:grid-cols-3 gap-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 text-center dark:border-white/10 dark:bg-white/[0.04]">
              <p className="text-2xl font-semibold text-blue-600 dark:text-blue-400">
                {project.caseStudy.duration}
              </p>
              <p className="mt-1 text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Duration
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 text-center dark:border-white/10 dark:bg-white/[0.04]">
              <p className="text-2xl font-semibold text-emerald-600 dark:text-emerald-400">
                {project.caseStudy.teamSize}
              </p>
              <p className="mt-1 text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Team Size
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 text-center dark:border-white/10 dark:bg-white/[0.04]">
              <p className="text-xl font-semibold text-purple-600 dark:text-purple-400">
                {project.caseStudy.client}
              </p>
              <p className="mt-1 text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Client
              </p>
            </div>
          </div>

          <section className="space-y-3">
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">
              Project Overview
            </h2>
            <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300">
              {project.caseStudy.overview}
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">
              The Challenge
            </h2>
            <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300">
              {project.caseStudy.challenge}
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">
              Our Solution
            </h2>
            <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300">
              {project.caseStudy.solution}
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">
              Technologies Used
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {project.caseStudy.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-slate-200 bg-white px-3.5 py-1.5 text-sm font-medium text-slate-700 dark:border-white/15 dark:bg-white/5 dark:text-slate-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">
              Results &amp; Impact
            </h2>
            <ul className="space-y-3">
              {project.caseStudy.results.map((res) => (
                <li
                  key={res}
                  className="flex items-start gap-3 text-slate-700 dark:text-slate-300"
                >
                  <CheckCircle2
                    className="h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{res}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Bottom CTA */}
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm dark:border-white/10 dark:bg-white/[0.04]">
          <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">
            Ready to Start Your Project?
          </h2>
          <p className="mt-2 mb-6 text-slate-600 dark:text-slate-400">
            Let&apos;s discuss how we can help you achieve similar results and
            deliver exceptional outcomes.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3.5">
            <Link
              href="/Contact"
              className="rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 text-sm font-medium text-white hover:from-blue-500 hover:to-indigo-500"
            >
              Start a Conversation
            </Link>
            <Link
              href="/work"
              className="rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10"
            >
              View More Projects
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
