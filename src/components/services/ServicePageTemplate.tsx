import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import {
  getAllServiceSlugs,
  getServiceData,
  type ServicePageData,
} from "@/data/services";
import { SITE_CONFIG, SITE_URL } from "@/data/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { PROJECTS } from "@/data/projects";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { ScrollSectionReveal } from "@/components/home/ScrollSectionReveal";
import { SoftwareEngineeringHeroBg } from "@/components/services/SoftwareEngineeringHeroBg";
import { CustomSoftwareHeroBg } from "@/components/services/CustomSoftwareHeroBg";
import { DataEngineeringHeroBg } from "@/components/services/DataEngineeringHeroBg";
import { GraphicDesignHeroBg } from "@/components/services/GraphicDesignHeroBg";
import { MobileAppHeroBg } from "@/components/services/MobileAppHeroBg";
import { AiSolutionsHeroBg } from "@/components/services/AiSolutionsHeroBg";
import { MarketingHeroBg } from "@/components/services/MarketingHeroBg";
import { PpcHeroBg } from "@/components/services/PpcHeroBg";
import { ServiceOfferingsCarousel } from "@/components/services/ServiceOfferingsCarousel";

interface ServicePageTemplateProps {
  data: ServicePageData;
}

export function ServicePageTemplate({ data }: ServicePageTemplateProps) {
  const canonicalUrl = `${SITE_URL}/${data.category}/${data.slug}`;
  const faqs = data.offerings.slice(0, 3).map((offering) => ({
    question: `What does ${offering.title} include?`,
    answer: offering.description,
  }));
  faqs.push({
    question: `How does PJN Technologies deliver ${data.name}?`,
    answer: data.processSubtitle,
  });
  const relatedServices = getAllServiceSlugs(data.category)
    .filter((slug) => slug !== data.slug)
    .slice(0, 4)
    .map((slug) => getServiceData(data.category, slug))
    .filter((service): service is ServicePageData => service !== null);
  const relatedProjectSlugs =
    data.category === "marketing"
      ? ["tantraa-events", "karunya-ram-official"]
      : ["fergus-james-jewelry", "karunya-ram-official"];
  const relatedProjects = PROJECTS.filter((project) =>
    relatedProjectSlugs.includes(project.slug)
  ).slice(0, 2);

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

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const isSoftwareEngineering =
    data.category === "technology" && data.slug === "software-engineering";
  const isCustomSoftware =
    data.category === "technology" &&
    data.slug === "custom-software-development";
  const isDataEngineering =
    data.category === "technology" && data.slug === "data-engineering";
  const isGraphicDesigning =
    data.category === "technology" && data.slug === "graphic-designing";
  const isMobileApp =
    data.category === "technology" && data.slug === "mobile-app-development";
  const isAiSolutions =
    data.category === "technology" && data.slug === "ai-solutions-development";
  const isMarketingPpc =
    data.category === "marketing" && data.slug === "ppc";
  const isMarketingWaves = data.category === "marketing" && !isMarketingPpc;
  const hasHeroBg =
    isSoftwareEngineering ||
    isCustomSoftware ||
    isGraphicDesigning ||
    isMobileApp ||
    isAiSolutions ||
    isMarketingPpc ||
    isMarketingWaves;

  const cardSurface = isDataEngineering
    ? "border-slate-200/90 bg-white/92 backdrop-blur-md dark:border-white/12 dark:bg-[#111216]/90"
    : "border-slate-200/90 bg-white/95 dark:border-transparent dark:bg-[#151517] dark:shadow-[0_6px_18px_rgba(0,0,0,0.067),inset_0_0_0_1px_rgba(255,255,255,0.075)]";

  const cardInteractive =
    "transition-[transform,box-shadow,border-color,background-color] duration-200 hover:-translate-y-1 hover:shadow-[0_6px_32px_rgba(0,0,0,0.13)] dark:hover:bg-[#19191d] dark:hover:shadow-[0_6px_32px_rgba(0,0,0,0.28),inset_0_0_0_1px_rgba(255,255,255,0.18)]";

  const mutedText = isDataEngineering
    ? "text-slate-700 dark:text-slate-200"
    : "text-slate-600 dark:text-[#a4a4ab]";

  return (
    <div className={isDataEngineering ? "relative isolate" : undefined}>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema} />
      {isDataEngineering && <DataEngineeringHeroBg />}

      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          {
            name: data.category === "marketing" ? "Marketing Services" : "Technology Services",
            href: data.category === "marketing" ? "/#marketing-services" : "/#technology-services",
          },
          { name: data.name, href: canonicalUrl.replace(SITE_URL, "") },
        ]}
      />

      {/* Hero */}
      <section className="relative overflow-hidden w-full">
        {isSoftwareEngineering ? (
          <SoftwareEngineeringHeroBg />
        ) : isCustomSoftware ? (
          <CustomSoftwareHeroBg />
        ) : isGraphicDesigning ? (
          <GraphicDesignHeroBg />
        ) : isMobileApp ? (
          <MobileAppHeroBg />
        ) : isAiSolutions ? (
          <AiSolutionsHeroBg />
        ) : isMarketingPpc ? (
          <PpcHeroBg />
        ) : isMarketingWaves ? (
          <MarketingHeroBg />
        ) : isDataEngineering ? null : (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.10),transparent_60%)]"
          />
        )}
        <div
          className={`relative z-10 mx-auto max-w-[1324px] px-4 sm:px-6 lg:px-8 text-center ${
            hasHeroBg || isDataEngineering
              ? "pt-24 pb-20 md:pt-28 md:pb-24"
              : "pt-24 pb-14 md:pt-28"
          }`}
        >
          <h1 className="text-[38px] sm:text-[50px] lg:text-[58px] font-medium tracking-[-0.042em] leading-[1.06] text-balance text-slate-950 dark:text-[#fafafa]">
            {isDataEngineering ? (
              <span>{data.name}</span>
            ) : (
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent dark:from-blue-400 dark:to-purple-400">
                {data.name}
              </span>
            )}
          </h1>
          <p className="mt-5 mx-auto max-w-2xl text-[17px] leading-[1.6] text-slate-800 dark:text-[#cbd5e1]">
            {data.heroSummary}
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5 sm:gap-4">
            <Link
              href="#offerings"
              className="liquid-glass-cta-primary group inline-flex w-auto items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-700"
            >
              Explore Services
            </Link>
            <Link
              href="/getstart"
              className="liquid-glass-cta-secondary inline-flex w-auto items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-700"
            >
              Get Started
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Big Service Offerings Marquee Carousel right after Hero */}
      <section
        id="offerings"
        className="mx-auto max-w-[2112px] px-4 sm:px-6 lg:px-8 py-14 sm:py-[76.8px]"
      >
        <ScrollSectionReveal>
          <div className="mx-auto max-w-[1324px] mb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs font-medium uppercase tracking-widest text-purple-600 dark:text-[#a4a4ab]">
                Capabilities
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl lg:text-[44px] font-medium tracking-[-0.035em] leading-[1.07] text-slate-950 dark:text-[#fafafa]">
                {data.offeringsTitle}
              </h2>
              <p className={`mt-3 max-w-2xl text-[16px] leading-[1.55] ${mutedText}`}>
                {data.offeringsSubtitle}
              </p>
            </div>
            <Link
              href="/getstart"
              className="inline-flex shrink-0 items-center gap-1.5 self-start lg:self-auto rounded-[14px] border border-slate-300/90 bg-white px-4 py-2.5 text-[13px] font-medium text-slate-800 shadow-xs transition-all hover:-translate-y-0.5 dark:border-transparent dark:bg-[#151517] dark:text-[#fafafa] dark:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.1)] dark:hover:bg-[#1c1c20]"
            >
              Start a Project
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </ScrollSectionReveal>

        <ServiceOfferingsCarousel
          offerings={data.offerings}
          category={data.category}
          slug={data.slug}
          isDataEngineering={isDataEngineering}
        />
      </section>

      {/* Impact Stats & Benchmarks */}
      <section className="mx-auto max-w-[1324px] px-4 sm:px-6 lg:px-8 py-14 sm:py-[76.8px]">
        <ScrollSectionReveal>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-purple-600 dark:text-[#a4a4ab]">
              Measurable Outcomes
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl lg:text-[44px] font-medium tracking-[-0.035em] leading-[1.07] text-slate-950 dark:text-[#fafafa]">
              {data.impactTitle}
            </h2>
            <p className={`mt-3 text-[16px] leading-[1.55] ${mutedText}`}>
              {data.impactSubtitle}
            </p>
          </div>
        </ScrollSectionReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {data.impactStats.map((stat, idx) => (
            <div
              key={stat.label}
              className={`group rounded-[22px] border p-2 shadow-[0_6px_18px_rgba(0,0,0,0.067)] ${cardSurface} ${cardInteractive}`}
            >
              {/* Recessed counter viewport */}
              <div className="reactbits-dot-surface relative flex flex-col items-center justify-center rounded-[16px] border border-slate-900/[0.06] bg-slate-950/[0.035] px-4 py-6 text-center dark:border-white/[0.075] dark:bg-[#0b0b0c]">
                <span className="mb-2 font-mono text-[10px] uppercase tracking-widest text-slate-500 dark:text-[#a4a4ab]">
                  METRIC {String(idx + 1).padStart(2, "0")}
                </span>
                <div className="text-3xl sm:text-4xl font-semibold tracking-tight text-blue-600 dark:text-[#fafafa]">
                  <AnimatedCounter value={stat.value} />
                </div>
              </div>
              <div className="px-3.5 py-4 text-center">
                <h3 className="text-[16px] font-medium tracking-[-0.015em] text-slate-950 dark:text-[#fafafa]">
                  {stat.label}
                </h3>
                {stat.description && (
                  <p className={`mt-1.5 text-[13px] leading-[1.55] ${mutedText}`}>
                    {stat.description}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Trends & Benchmarks */}
        <div className="grid lg:grid-cols-12 gap-5 items-stretch">
          <div
            className={`lg:col-span-6 rounded-[22px] border p-6 sm:p-7 shadow-[0_6px_18px_rgba(0,0,0,0.067)] ${cardSurface}`}
          >
            <div className="mb-6 flex items-center justify-between gap-2">
              <h3 className="text-xl sm:text-[22px] font-medium tracking-[-0.025em] text-slate-950 dark:text-[#fafafa]">
                {data.trendsTitle}
              </h3>
              <span className="rounded-[10px] border border-slate-200/80 bg-slate-100/80 px-2.5 py-1 font-mono text-[11px] text-slate-600 dark:border-white/[0.08] dark:bg-[#0b0b0c] dark:text-[#a4a4ab]">
                TRENDS
              </span>
            </div>
            <div className="space-y-3">
              {data.trends.map((trend, idx) => (
                <div
                  key={trend.title}
                  className="flex items-start gap-3.5 rounded-[14px] border border-slate-200/70 bg-slate-50/70 p-4 dark:border-white/[0.06] dark:bg-[#0b0b0c]/75"
                >
                  <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-[8px] border border-purple-200 bg-white font-mono text-[11px] font-medium text-purple-700 dark:border-white/12 dark:bg-[#151517] dark:text-orange-400">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h4 className="text-[15px] font-medium text-slate-950 dark:text-[#fafafa]">
                      {trend.title}
                    </h4>
                    <p className={`mt-1 text-[13px] leading-[1.55] ${mutedText}`}>
                      {trend.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div
            className={`lg:col-span-6 flex flex-col justify-between rounded-[22px] border p-6 sm:p-7 shadow-[0_6px_18px_rgba(0,0,0,0.067)] ${cardSurface}`}
          >
            <div>
              <div className="mb-6 flex items-center justify-between gap-2">
                <h3 className="text-xl sm:text-[22px] font-medium tracking-[-0.025em] text-slate-950 dark:text-[#fafafa]">
                  {data.benchmarksTitle}
                </h3>
                <span className="rounded-[10px] border border-slate-200/80 bg-slate-100/80 px-2.5 py-1 font-mono text-[11px] text-slate-600 dark:border-white/[0.08] dark:bg-[#0b0b0c] dark:text-[#a4a4ab]">
                  BENCHMARKS
                </span>
              </div>

              <div className="space-y-2.5 rounded-[16px] border border-slate-900/[0.06] bg-slate-950/[0.03] p-3.5 dark:border-white/[0.075] dark:bg-[#0b0b0c]">
                {data.benchmarks.map((b) => (
                  <div
                    key={b.label}
                    className="flex items-center justify-between gap-3 rounded-[10px] border border-slate-200/70 bg-white/85 px-4 py-3 dark:border-white/[0.06] dark:bg-[#151517]"
                  >
                    <span className="text-[14px] text-slate-700 dark:text-[#fafafa]/90">
                      {b.label}
                    </span>
                    <span className="font-mono text-[13px] font-semibold text-blue-600 dark:text-orange-400">
                      {b.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <p className={`mt-4 text-[12px] font-mono ${mutedText}`}>
              {data.benchmarksSubtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Delivery Process */}
      <section className="mx-auto max-w-[1324px] px-4 sm:px-6 lg:px-8 py-14 sm:py-[76.8px]">
        <ScrollSectionReveal>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-purple-600 dark:text-[#a4a4ab]">
              Execution Workflow
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl lg:text-[44px] font-medium tracking-[-0.035em] leading-[1.07] text-slate-950 dark:text-[#fafafa]">
              {data.processTitle}
            </h2>
            <p className={`mt-3 text-[16px] leading-[1.55] ${mutedText}`}>
              {data.processSubtitle}
            </p>
          </div>
        </ScrollSectionReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {data.processSteps.map((step, idx) => (
            <div
              key={step.title}
              className={`rounded-[22px] border p-2 shadow-[0_6px_18px_rgba(0,0,0,0.067)] ${cardSurface} ${cardInteractive}`}
            >
              <div className="flex items-center justify-between rounded-[14px] border border-slate-900/[0.06] bg-slate-950/[0.035] px-4 py-2.5 dark:border-white/[0.075] dark:bg-[#0b0b0c]">
                <span className="font-mono text-[12px] font-medium text-blue-700 dark:text-[#fafafa]">
                  STEP 0{idx + 1}
                </span>
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-orange-500"
                />
              </div>
              <div className="px-4 pt-4 pb-5">
                <h3 className="text-[17px] font-medium tracking-[-0.02em] text-slate-950 dark:text-[#fafafa]">
                  {step.title}
                </h3>
                <p className={`mt-2 text-[14px] leading-[1.55] ${mutedText}`}>
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Success Story Showcase */}
      <section className="mx-auto max-w-[1324px] px-4 sm:px-6 lg:px-8 py-14 sm:py-[76.8px]">
        <ScrollSectionReveal>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-purple-600 dark:text-[#a4a4ab]">
              Case Highlight
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl lg:text-[44px] font-medium tracking-[-0.035em] leading-[1.07] text-slate-950 dark:text-[#fafafa]">
              {data.caseStudy.sectionTitle}
            </h2>
            <p className={`mt-2.5 text-[16px] leading-[1.55] ${mutedText}`}>
              {data.caseStudy.sectionSummary}
            </p>
          </div>
        </ScrollSectionReveal>

        <div
          className={`rounded-[22px] border p-3 sm:p-4 shadow-[0_6px_18px_rgba(0,0,0,0.067)] ${cardSurface}`}
        >
          <div className="grid lg:grid-cols-12 gap-5 items-stretch">
            <div className="lg:col-span-7 p-4 sm:p-6">
              <h3 className="text-xl sm:text-[24px] font-medium tracking-[-0.025em] text-slate-950 dark:text-[#fafafa]">
                {data.caseStudy.headline}
              </h3>
              <p className="mt-3 text-[15px] leading-[1.6] text-slate-700 dark:text-[#cbd5e1]">
                {data.caseStudy.problem}
              </p>

              <ul className="mt-6 space-y-2.5">
                {data.caseStudy.steps.map((s) => (
                  <li
                    key={s}
                    className="flex items-start gap-2.5 text-[14px] text-slate-700 dark:text-[#fafafa]/90"
                  >
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 reactbits-dot-surface flex flex-col justify-center gap-3 rounded-[16px] border border-slate-900/[0.08] bg-[#0b0b0c] p-5 sm:p-6 dark:border-white/[0.075]">
              <p className="font-mono text-[11px] uppercase tracking-widest text-[#a4a4ab]">
                Verified Delivery Impact
              </p>
              {data.caseStudy.results.map((r) => (
                <div
                  key={r.label}
                  className="flex items-center justify-between gap-4 rounded-[12px] border border-white/[0.08] bg-[#151517]/95 px-4 py-3.5"
                >
                  <p className="text-[13px] text-[#cbd5e1]">{r.label}</p>
                  <p className="text-xl sm:text-2xl font-semibold tracking-tight text-orange-400">
                    <AnimatedCounter value={r.value} />
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Service-specific questions */}
      <section className="mx-auto max-w-[1324px] px-4 pb-14 sm:px-6 lg:px-8 sm:pb-[76.8px]">
        <div className="grid lg:grid-cols-12 gap-5">
          <div className={`lg:col-span-7 rounded-[22px] border p-6 sm:p-8 ${cardSurface}`}>
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-purple-600 dark:text-[#a4a4ab]">
              Common Questions
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-medium tracking-[-0.03em] text-slate-950 dark:text-[#fafafa]">
              {data.name}: What to Expect
            </h2>
            <div className="mt-6 space-y-5">
              {faqs.map((faq) => (
                <div key={faq.question} className="border-b border-slate-200/80 pb-5 last:border-0 last:pb-0 dark:border-white/[0.08]">
                  <h3 className="text-[16px] font-medium text-slate-950 dark:text-[#fafafa]">
                    {faq.question}
                  </h3>
                  <p className={`mt-2 text-[14px] leading-[1.65] ${mutedText}`}>
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className={`lg:col-span-5 rounded-[22px] border p-6 sm:p-8 ${cardSurface}`}>
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-purple-600 dark:text-[#a4a4ab]">
              Related Services
            </p>
            <h2 className="mt-2 text-xl sm:text-2xl font-medium tracking-[-0.03em] text-slate-950 dark:text-[#fafafa]">
              Build a Complete Solution
            </h2>
            <ul className="mt-5 space-y-3">
              {relatedServices.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/${service.category}/${service.slug}`}
                    className="flex items-center justify-between rounded-[12px] border border-slate-200/80 px-4 py-3 text-sm font-medium text-slate-800 transition-colors hover:border-blue-300 hover:text-blue-700 dark:border-white/[0.08] dark:text-slate-200 dark:hover:border-blue-400/50 dark:hover:text-blue-300"
                  >
                    {service.name}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/work"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 hover:underline dark:text-blue-300"
            >
              Explore relevant work
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            {relatedProjects.length > 0 && (
              <ul className="mt-4 space-y-2">
                {relatedProjects.map((project) => (
                  <li key={project.slug}>
                    <Link
                      href={`/case-study/${project.slug}`}
                      className="text-sm text-slate-700 hover:text-blue-700 hover:underline dark:text-slate-300 dark:hover:text-blue-300"
                    >
                      {project.title} case study
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="mx-auto max-w-[1324px] px-4 sm:px-6 lg:px-8 pb-20 pt-6">
        <div
          className={`reactbits-dot-surface rounded-[22px] border p-8 sm:p-14 text-center shadow-[0_6px_18px_rgba(0,0,0,0.067)] ${cardSurface}`}
        >
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-purple-600 dark:text-[#a4a4ab]">
            Ready to Scale
          </p>
          <h2 className="mt-2 text-2xl sm:text-4xl font-medium tracking-[-0.03em] text-slate-950 dark:text-[#fafafa]">
            {data.ctaTitle}
          </h2>
          <p className={`mt-3 mx-auto max-w-xl mb-8 text-[16px] leading-[1.55] ${mutedText}`}>
            {data.ctaDescription}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/Contact"
              className="liquid-glass-cta-primary group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105"
            >
              {data.ctaButtonText}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/work"
              className="liquid-glass-cta-secondary inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105"
            >
              View Our Work
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
