import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SITE_CONFIG, SITE_URL } from "@/data/site";
import { COMPANY_METRICS } from "@/data/home";
import { FEATURED_PROJECTS } from "@/data/projects";
import { ProjectCard } from "@/components/work/ProjectCard";
import { JsonLd } from "@/components/seo/JsonLd";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { HeroSplineBackground } from "@/components/home/HeroSplineBackground";
import { HeroTypingEffect } from "@/components/home/HeroTypingEffect";
import { PartnerHexagonCluster } from "@/components/home/PartnerHexagonCluster";
import { LazyTechGlobe } from "@/components/home/LazyTechGlobe";
import { HomeSpotlightCard } from "@/components/home/HomeSpotlightCard";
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
  sameAs: [
    SITE_CONFIG.social.linkedin,
    SITE_CONFIG.social.github,
    SITE_CONFIG.social.instagram,
  ],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "Business Inquiries",
    email: SITE_CONFIG.email,
    availableLanguage: ["English"],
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

        <div className="relative z-10 mx-auto max-w-[1324px] px-4 sm:px-6 text-center">
          <div className="mb-6 sm:mb-7 flex justify-center">
            <BrandLogo className="h-11 sm:h-14 w-auto" priority />
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-[62px] font-medium tracking-[-0.042em] leading-[1.06] text-balance text-slate-950 dark:text-[#fafafa]">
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

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3.5 sm:gap-4">
            <Link
              href="/Contact"
              className="liquid-glass-cta-primary group inline-flex w-auto items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              Let&apos;s Talk
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="#services"
              className="liquid-glass-cta-secondary inline-flex w-auto items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              Explore Services
            </Link>
          </div>
        </div>
      </section>

      {/* Unified Full-Screen Dotted Canvas: Partners -> Footer */}
      <div
        data-dotted-ecosystem-band
        className="relative w-full overflow-x-clip"
      >
        <div
          data-dotted-canvas
          aria-hidden="true"
          className="reactbits-dot-surface pointer-events-none absolute inset-0"
          style={{
            maskImage:
              "linear-gradient(to bottom, transparent 0px, black 80px, black calc(100% - 32px), transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0px, black 80px, black calc(100% - 32px), transparent 100%)",
          }}
        />

        {/* Partners Section — Scroll-driven hexagonal flower cluster */}
        <section id="partners" className="relative z-10 py-14 sm:py-20">
          <div className="mx-auto max-w-[1324px] px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
              <p className="font-mono text-xs font-medium uppercase tracking-widest text-purple-600 dark:text-[#a4a4ab]">
                Trusted Ecosystem
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl lg:text-[44px] font-medium tracking-[-0.035em] leading-[1.08] text-slate-950 dark:text-[#fafafa]">
                Technologies &amp; Partners
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-[#a4a4ab]">
                Enterprise engineering platforms and global technology partners
                powering our client solutions.
              </p>
            </div>
            <PartnerHexagonCluster />
          </div>
        </section>

        {/* Shaping Tomorrow's Technology — Open borderless dotted stage */}
        <section
          id="pjntech-tech"
          className="relative z-10 mx-auto max-w-[1324px] px-4 sm:px-6 lg:px-8 py-12 sm:py-20"
        >
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-8">
              <ScrollSectionReveal>
                <p className="font-mono text-xs font-medium uppercase tracking-widest text-purple-600 dark:text-[#a4a4ab]">
                  Global Engineering
                </p>
                <h2 className="mt-2 text-3xl sm:text-4xl lg:text-[44px] font-medium tracking-[-0.035em] leading-[1.07] text-slate-950 dark:text-[#fafafa]">
                  Shaping{" "}
                  <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent dark:from-blue-400 dark:to-purple-400">
                    Tomorrow&apos;s
                  </span>{" "}
                  Technology
                </h2>
                <p className="mt-4 max-w-xl text-[16px] leading-[1.55] text-slate-600 dark:text-[#a4a4ab]">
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

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-4 pt-2">
                {COMPANY_METRICS.map((stat) => (
                  <HomeSpotlightCard
                    key={stat.label}
                    className="group rounded-[16px] sm:rounded-[22px] p-1.5 transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <div className="reactbits-dot-surface rounded-[14px] sm:rounded-[16px] border border-slate-900/[0.06] bg-slate-950/[0.035] px-2.5 py-3 text-center dark:border-white/[0.075] dark:bg-[#0b0b0c]">
                      <p className="text-2xl sm:text-3xl font-medium tracking-tight text-blue-600 dark:text-[#fafafa]">
                        <AnimatedCounter value={stat.value} />
                      </p>
                    </div>
                    <p className="px-2 py-2.5 text-center text-[12px] font-medium text-slate-600 dark:text-[#a4a4ab]">
                      {stat.label}
                    </p>
                  </HomeSpotlightCard>
                ))}
              </div>
            </div>

            <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-28">
              <LazyTechGlobe />
            </div>
          </div>
        </section>

        {/* Services Header */}
        <section
          id="services"
          className="relative z-10 scroll-mt-24 mx-auto max-w-[1324px] px-4 sm:px-6 lg:px-8 pt-12 pb-16 sm:pt-16 sm:pb-24"
        >
          <ScrollSectionReveal className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-[#a4a4ab]">
              Capabilities
            </p>
            <h2 className="mt-2 text-3xl sm:text-[44px] font-medium tracking-[-0.03em] leading-[1.07] text-slate-900 dark:text-[#fafafa]">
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
        </section>

        {/* Service Offerings Bento Grid */}
        <section
          aria-label="Service offerings"
          className="relative z-10 mx-auto max-w-[1324px] px-4 sm:px-6 lg:px-8 pt-2 pb-14 sm:pt-4 sm:pb-[78px]"
        >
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

        {/* Featured Projects — Compact showcase immediately after Marketing Services */}
        <section
          id="featured-projects"
          className="relative z-10 mx-auto max-w-[1324px] px-4 sm:px-6 lg:px-8 py-14 sm:py-[78px]"
        >
          <ScrollSectionReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="font-mono text-xs font-medium uppercase tracking-widest text-purple-600 dark:text-[#a4a4ab]">
                Selected Work
              </p>
              <h2 className="mt-2 text-3xl sm:text-[44px] font-medium tracking-[-0.03em] leading-[1.07] text-slate-900 dark:text-[#fafafa]">
                Featured{" "}
                <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent dark:from-blue-400 dark:to-purple-400">
                  Projects
                </span>
              </h2>
              <p className="mt-3 max-w-xl text-base text-slate-600 dark:text-slate-400">
                A curated selection of production platforms, commerce builds,
                and enterprise software shipped for our clients.
              </p>
            </div>
            <Link
              href="/work"
              className="liquid-glass-cta-secondary group inline-flex shrink-0 items-center justify-center gap-2 self-start sm:self-auto rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 active:scale-[0.97]"
            >
              View All Projects
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </ScrollSectionReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FEATURED_PROJECTS.map((project, idx) => (
              <ProjectCard key={project.id} project={project} index={idx} />
            ))}
          </div>
        </section>

        {/* Client Reviews — ReactBits-inspired 2-row moving people review wall */}
        <section
          id="testimonials"
          className="relative z-10 mx-auto max-w-[2112px] px-4 sm:px-6 lg:px-8 py-14 sm:py-[78px]"
        >
          <ScrollSectionReveal className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-[#a4a4ab]">
              Client Stories
            </p>
            <h2 className="mt-2 text-3xl sm:text-[44px] font-medium tracking-[-0.03em] leading-[1.07] text-slate-900 dark:text-[#fafafa]">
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
          className="relative z-10 mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-14 sm:py-[78px]"
        >
          <ScrollSectionReveal className="text-center mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-[#a4a4ab]">
              FAQ
            </p>
            <h2 className="mt-2 text-3xl sm:text-[44px] font-medium tracking-[-0.03em] leading-[1.07] text-slate-900 dark:text-[#fafafa]">
              Common Questions
            </h2>
          </ScrollSectionReveal>

          <FaqAccordion />
        </section>

        {/* Bottom Consultation CTA */}
        <section
          id="contact"
          className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 pb-24 pt-4"
        >
          <HomeSpotlightCard className="rounded-[22px] p-8 sm:p-12 text-center">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
              Let&apos;s build something great
            </h2>
            <p className="mt-3 mb-7 text-sm sm:text-base text-slate-600 dark:text-slate-400">
              Share your email and we&apos;ll follow up with a clear roadmap.
            </p>
            <ConsultCtaForm />
          </HomeSpotlightCard>
        </section>
      </div>
    </>
  );
}
