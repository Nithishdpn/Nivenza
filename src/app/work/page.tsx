import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink, Star } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { TESTIMONIALS } from "@/data/home";
import { SITE_CONFIG, SITE_URL } from "@/data/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { HomeSpotlightCard } from "@/components/home/HomeSpotlightCard";
import { ScrollSectionReveal } from "@/components/home/ScrollSectionReveal";

export const metadata: Metadata = {
  title: "Our Works & Portfolio - PJN Technologies",
  description:
    "Explore PJN Technologies's impressive portfolio of web applications, AI solutions, digital marketing campaigns, and success stories.",
  keywords: [
    "portfolio",
    "case studies",
    "digital marketing projects",
    "web development projects",
    "technology solutions",
    "client success stories",
  ],
  alternates: {
    canonical: `${SITE_URL}/work`,
  },
  openGraph: {
    title:
      "Our Work Portfolio - PJN Technologies | Digital Marketing & Web Development Projects",
    description:
      "Explore PJN Technologies's impressive portfolio of digital marketing campaigns, web development projects, and technology solutions.",
    url: `${SITE_URL}/work`,
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
    {
      "@type": "ListItem",
      position: 2,
      name: "Our Work",
      item: `${SITE_URL}/work`,
    },
  ],
};

const collectionSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "PJN Technologies Portfolio",
  description: "A showcase of digital transformation projects and case studies.",
  url: `${SITE_URL}/work`,
  mainEntity: {
    "@type": "ItemList",
    itemListElement: PROJECTS.map((project, idx) => ({
      "@type": "CreativeWork",
      position: idx + 1,
      name: project.title,
      description: project.description,
      url: `${SITE_URL}/case-study/${project.slug}`,
      creator: {
        "@type": "Organization",
        name: SITE_CONFIG.name,
      },
    })),
  },
};

const WORK_STATS = [
  { value: "50+", label: "Projects Delivered" },
  { value: "95%", label: "Client Satisfaction" },
  { value: "12+", label: "Years Experience" },
  { value: "24h", label: "Response Time" },
];

export default function WorkPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={collectionSchema} />
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Work", href: "/work" },
        ]}
      />

      {/* Dotted Hero Showcase */}
      <section className="mx-auto max-w-[1324px] px-4 sm:px-6 lg:px-8 pt-14 pb-8 md:pt-20">
        <div className="reactbits-dot-surface relative overflow-hidden rounded-[22px] border border-purple-200/70 bg-white/80 px-6 py-12 sm:px-10 sm:py-16 text-center shadow-[0_8px_32px_rgba(15,23,42,0.06)] dark:border-transparent dark:bg-[#0b0b0c] dark:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.075)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_85%_85%_at_50%_50%,transparent_42%,rgba(250,248,255,0.82)_100%)] dark:bg-[radial-gradient(ellipse_85%_85%_at_50%_50%,transparent_42%,rgba(11,11,12,0.88)_100%)]"
          />

          <div className="relative z-10 mx-auto max-w-3xl">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white/95 px-3.5 py-1 font-mono text-[11px] font-medium uppercase tracking-widest text-purple-700 shadow-2xs dark:border-white/[0.1] dark:bg-[#151517] dark:text-[#a4a4ab]">
              <span
                className="h-1.5 w-1.5 rounded-full bg-orange-500"
                aria-hidden="true"
              />
              Portfolio &amp; Delivery
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-medium tracking-[-0.038em] leading-[1.07] text-slate-950 dark:text-[#fafafa]">
              Our{" "}
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent dark:from-blue-400 dark:to-purple-400">
                Work
              </span>
            </h1>
            <p className="mt-5 mx-auto max-w-2xl text-base sm:text-[17px] leading-relaxed text-slate-700 dark:text-[#a4a4ab]">
              Discover how we&apos;ve helped ambitious teams build secure,
              scalable products and standout brands. Every engagement centers
              on measurable business outcomes, not vanity output.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                href="#portfolio"
                className="liquid-glass-cta-primary inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105"
              >
                View Portfolio
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/Contact"
                className="liquid-glass-cta-secondary inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105"
              >
                Start a Project
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics Strip */}
      <section className="mx-auto max-w-[1324px] px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5">
          {WORK_STATS.map((stat, idx) => (
            <HomeSpotlightCard
              key={stat.label}
              className="group rounded-[22px] p-2 transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div className="reactbits-dot-surface rounded-[16px] border border-slate-900/[0.06] bg-slate-950/[0.035] px-4 py-5 text-center dark:border-white/[0.075] dark:bg-[#0b0b0c]">
                <span className="mb-1.5 block font-mono text-[10px] uppercase tracking-widest text-slate-500 dark:text-[#a4a4ab]">
                  INDEX 0{idx + 1}
                </span>
                <p className="text-3xl sm:text-4xl font-medium tracking-tight text-blue-600 dark:text-[#fafafa]">
                  <AnimatedCounter value={stat.value} />
                </p>
              </div>
              <p className="px-2 py-3 text-center text-xs sm:text-[13px] font-medium text-slate-600 dark:text-[#a4a4ab]">
                {stat.label}
              </p>
            </HomeSpotlightCard>
          ))}
        </div>
      </section>

      {/* Featured Projects Showcase */}
      <section
        id="portfolio"
        className="mx-auto max-w-[1324px] px-4 sm:px-6 lg:px-8 py-8 sm:py-10 scroll-mt-24"
      >
        <div className="reactbits-dot-surface relative overflow-hidden rounded-[22px] border border-purple-200/70 bg-white/75 p-6 sm:p-10 dark:border-transparent dark:bg-[#0b0b0c] dark:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.075)]">
          <ScrollSectionReveal className="relative z-10 text-center max-w-2xl mx-auto mb-10">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-purple-600 dark:text-[#a4a4ab]">
              Selected Engagements
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-slate-950 dark:text-[#fafafa]">
              Featured Projects
            </h2>
            <p className="mt-3 text-slate-600 dark:text-[#a4a4ab]">
              Production platforms, digital experiences, and commerce builds
              shipped across global markets.
            </p>
          </ScrollSectionReveal>

          <div className="relative z-10 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROJECTS.map((project, idx) => (
              <HomeSpotlightCard
                key={project.id}
                className="group flex h-full flex-col justify-between rounded-[22px] p-2 transition-transform duration-200 hover:-translate-y-1"
              >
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
                        0{idx + 1} / {project.category}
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
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-500 transition-colors hover:text-slate-950 dark:text-[#a4a4ab] dark:hover:text-[#fafafa]"
                    aria-label={`Visit live website for ${project.title}`}
                  >
                    Live Site
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </HomeSpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* Client Testimonials Showcase */}
      <section className="mx-auto max-w-[1324px] px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="reactbits-dot-surface relative overflow-hidden rounded-[22px] border border-purple-200/70 bg-white/75 p-6 sm:p-10 dark:border-transparent dark:bg-[#0b0b0c] dark:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.075)]">
          <ScrollSectionReveal className="relative z-10 text-center max-w-2xl mx-auto mb-10">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-purple-600 dark:text-[#a4a4ab]">
              Client Stories
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-slate-950 dark:text-[#fafafa]">
              What Our Clients Say
            </h2>
            <p className="mt-3 text-slate-600 dark:text-[#a4a4ab]">
              Real feedback from leadership teams we&apos;ve partnered with
              globally.
            </p>
          </ScrollSectionReveal>

          <div className="relative z-10 grid md:grid-cols-3 gap-5">
            {TESTIMONIALS.map((t) => (
              <HomeSpotlightCard
                key={t.name}
                className="flex h-full flex-col justify-between rounded-[22px] p-2"
              >
                <div className="px-4 pt-4 pb-5">
                  <div className="flex gap-1 text-orange-400 mb-4">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>

                <div className="rounded-[14px] border border-slate-900/[0.06] bg-slate-950/[0.03] px-4 py-3 dark:border-white/[0.075] dark:bg-[#0b0b0c]">
                  <p className="text-sm font-medium text-slate-950 dark:text-[#fafafa]">
                    {t.name}
                  </p>
                  <p className="font-mono text-[11px] text-slate-500 dark:text-[#a4a4ab]">
                    {t.role}
                  </p>
                </div>
              </HomeSpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="mx-auto max-w-[1324px] px-4 sm:px-6 lg:px-8 pb-20 pt-6">
        <HomeSpotlightCard className="rounded-[22px] p-2">
          <div className="reactbits-dot-surface rounded-[16px] border border-slate-900/[0.06] bg-white/85 p-8 sm:p-14 text-center dark:border-white/[0.075] dark:bg-[#0b0b0c]">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-purple-600 dark:text-[#a4a4ab]">
              Start Building
            </p>
            <h2 className="mt-2 text-2xl sm:text-4xl font-medium tracking-[-0.03em] text-slate-950 dark:text-[#fafafa]">
              Ready to Start Your Project?
            </h2>
            <p className="mt-3 mx-auto max-w-xl mb-8 text-base leading-relaxed text-slate-600 dark:text-[#a4a4ab]">
              Let&apos;s discuss how we can help you ship faster and deliver
              measurable impact.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3.5">
              <Link
                href="/Contact"
                className="liquid-glass-cta-primary inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105"
              >
                Start a Conversation
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/getstart"
                className="liquid-glass-cta-secondary inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105"
              >
                Get Started
              </Link>
            </div>
          </div>
        </HomeSpotlightCard>
      </section>
    </>
  );
}
