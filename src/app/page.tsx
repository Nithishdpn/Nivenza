import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SITE_CONFIG, SITE_URL } from "@/data/site";
import { COMPANY_METRICS } from "@/data/home";
import { JsonLd } from "@/components/seo/JsonLd";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { HeroSplineBackground } from "@/components/home/HeroSplineBackground";
import { HeroTypingEffect } from "@/components/home/HeroTypingEffect";
import { PartnerMarquee } from "@/components/home/PartnerMarquee";
import { LazyTechGlobe } from "@/components/home/LazyTechGlobe";
import { ScrollPillarsGrid } from "@/components/home/ScrollPillarsGrid";
import { ScrollTechnologyShowcase } from "@/components/home/ScrollTechnologyShowcase";
import { ScrollMarketingShowcase } from "@/components/home/ScrollMarketingShowcase";
import { AnimatedTestimonials } from "@/components/home/AnimatedTestimonials";
import { FaqAccordion } from "@/components/home/FaqAccordion";
import { ScrollSectionReveal } from "@/components/home/ScrollSectionReveal";
import { ConsultCtaForm } from "@/components/forms/ConsultCtaForm";

export const metadata: Metadata = {
  title: "PJN Technologies | Digital Transformation & Tech Solutions",
  description:
    "Leading digital transformation company offering custom technology, AI solutions, web design, and digital marketing services globally.",
  keywords: [
    "digital transformation",
    "web development",
    "SEO services",
    "PPC advertising",
    "social media marketing",
    "technology solutions",
    "software engineering",
    "AI solutions",
    "business growth",
  ],
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  openGraph: {
    title: "PJN Technologies | Digital Transformation & Tech Solutions",
    description:
      "Leading digital transformation company offering custom technology, AI solutions, web design, and digital marketing services globally.",
    url: `${SITE_URL}/`,
  },
  twitter: {
    title: "PJN Technologies | Digital Transformation & Tech Solutions",
    description:
      "Leading digital transformation company offering custom technology, AI solutions, web design, and digital marketing services globally.",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_CONFIG.name,
  alternateName: "PJN Tech",
  url: SITE_URL,
  logo: `${SITE_URL}/assets/logo-main.png`,
  description:
    "Leading digital marketing and technology solutions company empowering organizations with modern digital strategy, engineering, and design.",
  foundingDate: "2020",
  sameAs: [SITE_CONFIG.social.linkedin, SITE_CONFIG.social.instagram],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "Business Inquiries",
    email: SITE_CONFIG.email,
    availableLanguage: ["English"],
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: "28",
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_CONFIG.name,
  alternateName: "PJN Tech",
  url: SITE_URL,
  description: "Digital Marketing & Web Development Solutions",
  publisher: {
    "@type": "Organization",
    name: SITE_CONFIG.name,
  },
};

const siteNavSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Main Navigation",
  itemListElement: [
    {
      "@type": "SiteNavigationElement",
      position: 1,
      name: "About Us",
      description:
        "We help businesses grow globally and succeed through digital strategy, technology, design, and marketing.",
      url: `${SITE_URL}/Company`,
    },
    {
      "@type": "SiteNavigationElement",
      position: 2,
      name: "Our Works & Portfolio",
      description:
        "Explore PJN Technologies's portfolio of web applications, AI solutions, and digital marketing projects.",
      url: `${SITE_URL}/work`,
    },
    {
      "@type": "SiteNavigationElement",
      position: 3,
      name: "Contact Us",
      description:
        "Get in touch with PJN Technologies Pvt Ltd for custom web development, AI engineering, and marketing solutions.",
      url: `${SITE_URL}/Contact`,
    },
    {
      "@type": "SiteNavigationElement",
      position: 4,
      name: "Get Started",
      description:
        "Start your digital transformation journey with PJN Technologies. Request a strategic roadmap today.",
      url: `${SITE_URL}/getstart`,
    },
    {
      "@type": "SiteNavigationElement",
      position: 5,
      name: "Case Studies",
      description:
        "Discover real-world case studies and success stories delivered by PJN Technologies for our global clients.",
      url: `${SITE_URL}/case-study`,
    },
    {
      "@type": "SiteNavigationElement",
      position: 6,
      name: "Careers",
      description:
        "Build your future with PJN Technologies and explore opportunities to grow with our engineering and marketing teams.",
      url: `${SITE_URL}/careers`,
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={organizationSchema} />
      <JsonLd data={websiteSchema} />
      <JsonLd data={siteNavSchema} />

      {/* Unified Full-Bleed Hero (transparent navbar floats inside this canvas) */}
      <section
        id="home"
        className="relative flex min-h-[88vh] sm:min-h-[94vh] items-center justify-center overflow-hidden pt-28 pb-20 sm:pt-32 sm:pb-24"
      >
        <HeroSplineBackground />

        <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 text-center">
          <h1 className="text-4xl sm:text-6xl lg:text-7xl xl:text-[4.75rem] font-semibold tracking-tight leading-[1.06] text-slate-950 dark:text-white">
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent dark:from-blue-400 dark:to-purple-400">
              Digital Transformation
            </span>{" "}
            &amp; Tech Solutions
          </h1>

          <HeroTypingEffect />

          <p className="mt-7 mx-auto max-w-2xl text-lg sm:text-xl leading-relaxed text-slate-700 dark:text-slate-300">
            Custom software, AI systems, and strategic digital marketing built
            for measurable business growth.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/Contact"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-slate-900 px-7 py-3 text-sm font-medium text-white shadow-sm transition-all hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100"
            >
              Let&apos;s Talk
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="#services"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-slate-300/80 bg-white/75 px-7 py-3 text-sm font-medium text-slate-800 backdrop-blur-sm transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-white/20 dark:bg-white/10 dark:text-white dark:hover:bg-white/15"
            >
              Explore Services
            </Link>
          </div>
        </div>
      </section>

      {/* Partners Section — continuous flow from hero, no horizontal divider */}
      <section id="partners" className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
              Trusted Ecosystem
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
              Our Partners
            </h2>
          </div>
          <PartnerMarquee />
        </div>
      </section>

      {/* Shaping Tomorrow's Technology — sticky borderless globe + scroll-arranged pillars */}
      <section
        id="pjntech-tech"
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24"
      >
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          <div className="lg:col-span-7 space-y-8">
            <ScrollSectionReveal>
              <p className="text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400">
                Global Engineering
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-tight text-slate-900 dark:text-white">
                Shaping{" "}
                <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent dark:from-blue-400 dark:to-purple-400">
                  Tomorrow&apos;s
                </span>{" "}
                Technology
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
                Engineering rigor meets product thinking to ship secure,
                scalable platforms.{" "}
                <Link
                  href="/Company"
                  className="font-medium text-blue-600 hover:underline dark:text-blue-400"
                >
                  About our company →
                </Link>
              </p>
            </ScrollSectionReveal>

            <ScrollPillarsGrid />

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
              {COMPANY_METRICS.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-slate-200/80 bg-white/80 p-4 text-center dark:border-white/10 dark:bg-white/[0.03]"
                >
                  <p className="text-2xl sm:text-3xl font-semibold tracking-tight text-blue-600 dark:text-blue-400">
                    <AnimatedCounter value={stat.value} />
                  </p>
                  <p className="mt-1 text-xs font-medium text-slate-600 dark:text-slate-400">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <LazyTechGlobe />
          </div>
        </div>
      </section>

      {/* Services Section — Apple-inspired scroll-driven cards */}
      <section
        id="services"
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24"
      >
        <ScrollSectionReveal className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400">
            Capabilities
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-slate-900 dark:text-white">
            Services Built to Scale
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
            End-to-end engineering and growth systems under one roof.
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-6 text-sm font-medium">
            <Link
              href="/work"
              className="text-blue-600 hover:underline dark:text-blue-400"
            >
              View Portfolio →
            </Link>
            <Link
              href="/getstart"
              className="text-blue-600 hover:underline dark:text-blue-400"
            >
              Start a Project →
            </Link>
          </div>
        </ScrollSectionReveal>

        {/* Technology Services */}
        <div id="technology-services" className="scroll-mt-24">
          <div className="flex items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-3">
              <span className="h-7 w-1.5 rounded-full bg-gradient-to-b from-blue-500 to-indigo-600 dark:from-blue-400 dark:to-purple-400" />
              <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
                Technology Services
              </h3>
            </div>
            <span className="hidden sm:inline-block font-mono text-xs text-slate-500 dark:text-slate-400">

            </span>
          </div>

          <ScrollTechnologyShowcase />
        </div>

        {/* Marketing Services */}
        <div id="marketing-services" className="mt-20 sm:mt-24 scroll-mt-24">
          <div className="flex items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-3">
              <span className="h-7 w-1.5 rounded-full bg-gradient-to-b from-teal-500 to-blue-600 dark:from-teal-400 dark:to-blue-400" />
              <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
                Marketing Services
              </h3>
            </div>
            <span className="hidden sm:inline-block font-mono text-xs text-slate-500 dark:text-slate-400">

            </span>
          </div>

          <ScrollMarketingShowcase />
        </div>
      </section>

      {/* Client Reviews — Scroll-triggered sequential showcase */}
      <section
        id="testimonials"
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24"
      >
        <ScrollSectionReveal className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-indigo-400">
            Client Stories
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 dark:text-white">
            Trusted by{" "}
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent dark:from-blue-400 dark:to-purple-400">
              ambitious teams
            </span>
          </h2>
        </ScrollSectionReveal>

        <AnimatedTestimonials />
      </section>

      {/* FAQ Section — Interactive expandable accordion */}
      <section
        id="faq"
        className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24"
      >
        <ScrollSectionReveal className="text-center mb-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-indigo-400">
            FAQ
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 dark:text-white">
            Common Questions
          </h2>
        </ScrollSectionReveal>

        <FaqAccordion />
      </section>

      {/* Bottom Consultation CTA */}
      <section
        id="contact"
        className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 pb-24 pt-4"
      >
        <div className="rounded-3xl border border-slate-200/90 bg-white p-8 sm:p-12 text-center shadow-sm dark:border-white/10 dark:bg-[#0b101d]">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
            Let&apos;s build something great
          </h2>
          <p className="mt-3 mb-7 text-sm sm:text-base text-slate-600 dark:text-slate-400">
            Share your email and we&apos;ll follow up with a clear roadmap.
          </p>
          <ConsultCtaForm />
        </div>
      </section>
    </>
  );
}
