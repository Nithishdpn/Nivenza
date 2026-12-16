import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink, Star } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { TESTIMONIALS } from "@/data/home";
import { SITE_CONFIG, SITE_URL } from "@/data/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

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
      url: `${SITE_URL}/case-study?id=${project.id}`,
      creator: {
        "@type": "Organization",
        name: SITE_CONFIG.name,
      },
    })),
  },
};

export default function WorkPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={collectionSchema} />

      {/* Hero */}
      <section className="mx-auto max-w-4xl px-4 sm:px-6 pt-16 pb-12 text-center md:pt-20">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-slate-900 dark:text-white">
          Our{" "}
          <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent dark:from-blue-400 dark:to-purple-400">
            Work
          </span>
        </h1>
        <p className="mt-5 mx-auto max-w-2xl text-base sm:text-lg text-slate-600 dark:text-slate-300">
          Discover how we&apos;ve helped ambitious teams build secure, scalable
          products and standout brands. Each project represents our commitment
          to delivering business outcomes, not just outputs.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3.5">
          <Link
            href="#portfolio"
            className="rounded-lg bg-slate-900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100"
          >
            View Portfolio
          </Link>
          <Link
            href="/Contact"
            className="rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10"
          >
            Start a Project
          </Link>
        </div>
      </section>

      {/* Stats */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 text-center">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs dark:border-white/10 dark:bg-white/[0.04]">
            <div className="text-3xl font-semibold text-blue-600 dark:text-blue-400">
              <AnimatedCounter value="50+" />
            </div>
            <div className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Projects Delivered
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs dark:border-white/10 dark:bg-white/[0.04]">
            <div className="text-3xl font-semibold text-indigo-600 dark:text-purple-400">
              <AnimatedCounter value="95%" />
            </div>
            <div className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Client Satisfaction
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs dark:border-white/10 dark:bg-white/[0.04]">
            <div className="text-3xl font-semibold text-teal-600 dark:text-teal-400">
              <AnimatedCounter value="12+" />
            </div>
            <div className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Years Experience
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs dark:border-white/10 dark:bg-white/[0.04]">
            <div className="text-3xl font-semibold text-pink-600 dark:text-pink-400">
              <AnimatedCounter value="24h" />
            </div>
            <div className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Response Time
            </div>
          </div>
        </div>
      </section>

      {/* Server-rendered Portfolio Grid */}
      <section
        id="portfolio"
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14"
      >
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 dark:text-white">
            Featured Projects
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-400">
            A showcase of our most impactful work across different industries
            and technologies.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs transition-all hover:-translate-y-1 hover:border-blue-400/60 hover:shadow-md dark:border-white/10 dark:bg-white/[0.04]"
            >
              <div className="relative h-52 w-full overflow-hidden bg-slate-100 dark:bg-slate-900">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-700 dark:bg-blue-500/15 dark:text-blue-300">
                      {project.category}
                    </span>
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700 dark:bg-white/10 dark:text-slate-300">
                      {project.technology}
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400 ml-auto">
                      {project.year}
                    </span>
                  </div>

                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between pt-4 border-t border-slate-100 dark:border-white/10">
                  <Link
                    href={`/case-study?id=${project.id}`}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
                  >
                    View Case Study
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                    aria-label={`Visit live website for ${project.title}`}
                  >
                    Live Site
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
            What Our Clients Say
          </h2>
          <p className="mt-2 text-slate-600 dark:text-slate-400">
            Real feedback from teams we&apos;ve helped achieve their goals.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.name}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs dark:border-white/10 dark:bg-white/[0.04]"
            >
              <div className="flex gap-1 text-amber-400 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-300 mb-5">
                &ldquo;{t.quote}&rdquo;
              </p>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">
                {t.name}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {t.role}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-4xl px-4 sm:px-6 pb-20 pt-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 sm:p-10 text-center shadow-sm dark:border-white/10 dark:bg-white/[0.04]">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
            Ready to Start Your Project?
          </h2>
          <p className="mt-3 mb-6 text-slate-600 dark:text-slate-400">
            Let&apos;s discuss how we can help you achieve your goals and
            deliver exceptional results.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3.5">
            <Link
              href="/Contact"
              className="rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 text-sm font-medium text-white hover:from-blue-500 hover:to-indigo-500"
            >
              Start a Conversation
            </Link>
            <Link
              href="/getstart"
              className="rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10"
            >
              Get Started
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
