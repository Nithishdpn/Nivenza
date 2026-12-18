import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink } from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import { PROJECTS } from "@/data/projects";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { HomeSpotlightCard } from "@/components/home/HomeSpotlightCard";
import { SITE_CONFIG, SITE_URL } from "@/data/site";

export function CaseStudyDetail({ project }: { project: ProjectItem }) {
  const canonical = `${SITE_URL}/case-study/${project.slug}`;
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Work", item: `${SITE_URL}/work` },
      { "@type": "ListItem", position: 3, name: project.title, item: canonical },
    ],
  };
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: project.title,
    description: project.description,
    url: canonical,
    image: `${SITE_URL}${project.image}`,
    author: { "@type": "Organization", name: SITE_CONFIG.name },
    publisher: { "@type": "Organization", name: SITE_CONFIG.name },
  };

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={articleSchema} />
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Work", href: "/work" },
          { name: project.title, href: `/case-study/${project.slug}` },
        ]}
      />
      <article className="mx-auto max-w-[1324px] px-4 pb-20 pt-24 sm:px-6 lg:px-8 md:pt-28 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white/90 px-4 py-2 text-xs font-medium text-slate-700 dark:border-white/[0.1] dark:bg-[#151517] dark:text-slate-300"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to Portfolio
          </Link>
          <div className="flex flex-wrap gap-2">
            {PROJECTS.map((item) => (
              <Link
                key={item.slug}
                href={`/case-study/${item.slug}`}
                className={`rounded-full px-3.5 py-1.5 font-mono text-xs font-medium ${
                  item.slug === project.slug
                    ? "bg-slate-950 text-white dark:bg-[#fafafa] dark:text-[#0b0b0c]"
                    : "border border-slate-200/80 bg-white/90 text-slate-600 dark:border-white/[0.1] dark:bg-[#151517] dark:text-[#a4a4ab]"
                }`}
              >
                {item.title}
              </Link>
            ))}
          </div>
        </div>

        <section className="grid gap-8 rounded-[22px] border border-purple-200/70 bg-white/80 p-6 lg:grid-cols-12 lg:items-center lg:p-10 dark:border-transparent dark:bg-[#0b0b0c]">
          <div className="space-y-5 lg:col-span-6">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-purple-600 dark:text-purple-300">
              {project.category} / {project.year}
            </p>
            <h1 className="text-3xl font-medium leading-[1.08] tracking-[-0.035em] sm:text-5xl text-slate-950 dark:text-[#fafafa]">
              {project.title}
            </h1>
            <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300">
              {project.description}
            </p>
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="liquid-glass-cta-primary inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium"
            >
              Visit Live Project
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
          <div className="relative h-64 overflow-hidden rounded-[16px] lg:col-span-6 sm:h-80">
            <Image
              src={project.image}
              alt={`${project.title} project showcase`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          {[
            ["Duration", project.caseStudy.duration],
            ["Team Size", project.caseStudy.teamSize],
            ["Client", project.caseStudy.client],
          ].map(([label, value], index) => (
            <HomeSpotlightCard key={label} className="rounded-[22px] p-5 text-center">
              <span className="font-mono text-[11px] uppercase tracking-widest text-slate-500">0{index + 1} / {label}</span>
              <p className="mt-2 text-xl font-medium text-slate-950 dark:text-white">{value}</p>
            </HomeSpotlightCard>
          ))}
        </section>

        <section className="grid gap-5 lg:grid-cols-12">
          <HomeSpotlightCard className="space-y-6 rounded-[22px] p-6 sm:p-8 lg:col-span-7">
            <div>
              <h2 className="text-2xl font-medium text-slate-950 dark:text-white">Project Overview</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">{project.caseStudy.overview}</p>
            </div>
            <div>
              <h2 className="text-2xl font-medium text-slate-950 dark:text-white">The Challenge</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">{project.caseStudy.challenge}</p>
            </div>
            <div>
              <h2 className="text-2xl font-medium text-slate-950 dark:text-white">Our Solution</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">{project.caseStudy.solution}</p>
            </div>
          </HomeSpotlightCard>
          <HomeSpotlightCard className="rounded-[22px] p-6 sm:p-8 lg:col-span-5">
            <h2 className="text-2xl font-medium text-slate-950 dark:text-white">Results &amp; Impact</h2>
            <ul className="mt-5 space-y-3">
              {project.caseStudy.results.map((result) => (
                <li key={result} className="flex items-start gap-3 rounded-[14px] border border-slate-900/[0.06] bg-slate-950/[0.03] px-4 py-3.5 dark:border-white/[0.075] dark:bg-[#0b0b0c]">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
                  <span className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">{result}</span>
                </li>
              ))}
            </ul>
            <h2 className="mt-7 text-2xl font-medium text-slate-950 dark:text-white">Technologies Used</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.caseStudy.technologies.map((technology) => (
                <span key={technology} className="rounded-[10px] border border-slate-200/80 px-3.5 py-1.5 font-mono text-xs font-medium text-slate-800 dark:border-white/[0.1] dark:text-white">
                  {technology}
                </span>
              ))}
            </div>
          </HomeSpotlightCard>
        </section>

        <HomeSpotlightCard className="rounded-[22px] p-8 text-center sm:p-12">
          <h2 className="text-2xl font-medium text-slate-950 dark:text-white sm:text-3xl">Ready to Start Your Project?</h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-600 dark:text-slate-400">Discuss how PJN Technologies can support a similar engineering or digital initiative.</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3.5">
            <Link href="/Contact" className="liquid-glass-cta-primary inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium">
              Start a Conversation
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/work" className="liquid-glass-cta-secondary inline-flex items-center rounded-full px-6 py-3 text-sm font-medium">
              View More Projects
            </Link>
          </div>
        </HomeSpotlightCard>
      </article>
    </>
  );
}
