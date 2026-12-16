import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import type { ServicePageData } from "@/data/services";
import { SITE_CONFIG, SITE_URL } from "@/data/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

interface ServicePageTemplateProps {
  data: ServicePageData;
}

export function ServicePageTemplate({ data }: ServicePageTemplateProps) {
  const canonicalUrl = `${SITE_URL}/${data.category}/${data.slug}`;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      {
        "@type": "ListItem",
        position: 2,
        name:
          data.category === "marketing"
            ? "Marketing Services"
            : "Technology Services",
        item:
          data.category === "marketing"
            ? `${SITE_URL}/#services`
            : `${SITE_URL}/#technology-services`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: data.name,
        item: canonicalUrl,
      },
    ],
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${data.name} Services`,
    description: data.seoDescription,
    serviceType: data.serviceType,
    url: canonicalUrl,
    provider: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      url: SITE_URL,
      logo: `${SITE_URL}/assets/logo-main.png`,
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${data.name} Services`,
      itemListElement: data.offerings.map((o) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: o.title,
          description: o.description,
        },
      })),
    },
  };

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={serviceSchema} />

      {/* Hero */}
      <section className="relative overflow-hidden mx-auto max-w-5xl px-4 sm:px-6 pt-16 pb-14 text-center md:pt-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.10),transparent_60%)]"
        />
        <p className="mb-3 inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium capitalize text-slate-600 shadow-2xs dark:border-white/15 dark:bg-white/5 dark:text-slate-300">
          {data.category} Services
        </p>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-slate-900 dark:text-white">
          <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent dark:from-blue-400 dark:to-purple-400">
            {data.name}
          </span>
        </h1>
        <p className="mt-5 mx-auto max-w-2xl text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300">
          {data.heroSummary}
        </p>
        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3.5">
          <Link
            href="#offerings"
            className="rounded-lg bg-slate-900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100"
          >
            Explore Services
          </Link>
          <Link
            href="/getstart"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10"
          >
            Get Started
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Offerings Grid */}
      <section
        id="offerings"
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 border-t border-slate-200/80 dark:border-white/10"
      >
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 dark:text-white">
            {data.offeringsTitle}
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-400">
            {data.offeringsSubtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.offerings.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md dark:border-white/10 dark:bg-white/[0.04]"
            >
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {item.description}
              </p>
              {item.tags && item.tags.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-700 dark:bg-blue-500/15 dark:text-blue-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Impact Stats */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 dark:text-white">
            {data.impactTitle}
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-400">
            {data.impactSubtitle}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {data.impactStats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-2xs dark:border-white/10 dark:bg-white/[0.04]"
            >
              <div className="text-3xl sm:text-4xl font-semibold text-blue-600 dark:text-blue-400">
                <AnimatedCounter value={stat.value} />
              </div>
              <h3 className="mt-2 text-base font-semibold text-slate-900 dark:text-white">
                {stat.label}
              </h3>
              {stat.description && (
                <p className="mt-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                  {stat.description}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Trends & Benchmarks */}
        <div className="grid md:grid-cols-2 gap-10 items-start">
          <div>
            <h3 className="text-2xl font-semibold text-slate-900 dark:text-white mb-6">
              {data.trendsTitle}
            </h3>
            <div className="space-y-5">
              {data.trends.map((trend) => (
                <div key={trend.title} className="flex items-start gap-3.5">
                  <span
                    className="mt-2 h-2 w-2 shrink-0 rounded-full bg-blue-600 dark:bg-blue-400"
                    aria-hidden="true"
                  />
                  <div>
                    <h4 className="font-semibold text-slate-900 dark:text-white">
                      {trend.title}
                    </h4>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                      {trend.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-2xs dark:border-white/10 dark:bg-white/[0.04]">
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-5">
              {data.benchmarksTitle}
            </h3>
            <div className="space-y-4">
              {data.benchmarks.map((b) => (
                <div
                  key={b.label}
                  className="flex items-center justify-between border-b border-slate-100 pb-3 last:border-none last:pb-0 dark:border-white/10"
                >
                  <span className="text-sm text-slate-700 dark:text-slate-300">
                    {b.label}
                  </span>
                  <span className="text-sm font-semibold text-blue-600 dark:text-blue-400">
                    {b.value}
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
              {data.benchmarksSubtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 border-t border-slate-200/80 dark:border-white/10">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 dark:text-white">
            {data.processTitle}
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-400">
            {data.processSubtitle}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {data.processSteps.map((step, idx) => (
            <div
              key={step.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs dark:border-white/10 dark:bg-white/[0.04]"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-xs font-semibold text-blue-700 dark:bg-blue-500/15 dark:text-blue-300 mb-3">
                0{idx + 1}
              </span>
              <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                {step.title}
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Success Story */}
      <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <h2 className="text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
            {data.caseStudy.sectionTitle}
          </h2>
          <p className="mt-2 text-slate-600 dark:text-slate-400">
            {data.caseStudy.sectionSummary}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-7 sm:p-9 shadow-sm dark:border-white/10 dark:bg-white/[0.04]">
          <h3 className="text-xl sm:text-2xl font-semibold text-slate-900 dark:text-white">
            {data.caseStudy.headline}
          </h3>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {data.caseStudy.problem}
          </p>

          <ul className="mt-6 space-y-2.5">
            {data.caseStudy.steps.map((s) => (
              <li
                key={s}
                className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
              >
                <CheckCircle2
                  className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400 mt-0.5"
                  aria-hidden="true"
                />
                <span>{s}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 grid sm:grid-cols-3 gap-4 border-t border-slate-200 pt-6 dark:border-white/10">
            {data.caseStudy.results.map((r) => (
              <div key={r.label} className="text-center">
                <p className="text-2xl sm:text-3xl font-semibold text-blue-600 dark:text-blue-400">
                  <AnimatedCounter value={r.value} />
                </p>
                <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                  {r.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="mx-auto max-w-4xl px-4 sm:px-6 pb-20 pt-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 sm:p-10 text-center shadow-sm dark:border-white/10 dark:bg-white/[0.04]">
          <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-white">
            {data.ctaTitle}
          </h2>
          <p className="mt-3 mb-6 text-slate-600 dark:text-slate-400">
            {data.ctaDescription}
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3.5">
            <Link
              href="/Contact"
              className="rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 text-sm font-medium text-white hover:from-blue-500 hover:to-indigo-500"
            >
              {data.ctaButtonText}
            </Link>
            <Link
              href="/work"
              className="rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10"
            >
              View Our Work
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
