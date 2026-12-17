import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Bolt,
  CheckCircle2,
  Code2,
  Handshake,
  Lightbulb,
  Palette,
  Rocket,
  ShieldCheck,
  TrendingUp,
  Users,
} from "lucide-react";
import { SITE_CONFIG, SITE_URL } from "@/data/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { CompanyLightfallBg } from "@/components/company/CompanyLightfallBg";
import { HomeSpotlightCard } from "@/components/home/HomeSpotlightCard";

export const metadata: Metadata = {
  title: "About Us - PJN Technologies",
  description:
    "We help businesses grow globally and succeed through digital strategy, technology, design, AI engineering, and marketing solutions.",
  keywords: [
    "about PJN Technologies",
    "company information",
    "digital marketing company",
    "technology solutions",
    "our mission",
    "our team",
  ],
  alternates: {
    canonical: `${SITE_URL}/Company`,
  },
  openGraph: {
    title: "About Us - PJN Technologies",
    description:
      "Learn about PJN Technologies, a leading digital marketing and technology solutions company. Discover our mission, values, and 12+ years of experience.",
    url: `${SITE_URL}/Company`,
  },
  twitter: {
    title: "About Us - PJN Technologies",
    description:
      "Learn about PJN Technologies, a leading digital marketing and technology solutions company.",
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
      name: "Company",
      item: `${SITE_URL}/Company`,
    },
  ],
};

const aboutPageSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "About PJN Technologies",
  url: `${SITE_URL}/Company`,
  description:
    "We help businesses grow globally and succeed through digital strategy, technology, design, AI engineering, and marketing solutions.",
  mainEntity: {
    "@type": "Organization",
    name: SITE_CONFIG.name,
    url: SITE_URL,
  },
};

const BELIEFS = [
  {
    title: "Outcome over output",
    description:
      "We anchor on measurable business impact, not vanity metrics.",
    icon: Bolt,
  },
  {
    title: "Quality as a habit",
    description:
      "Strong engineering practices, reviews, and CI for reliability.",
    icon: ShieldCheck,
  },
  {
    title: "Partner mindset",
    description: "We integrate with your team and own outcomes together.",
    icon: Users,
  },
];

const CORE_VALUES = [
  {
    title: "Leading with Integrity",
    description:
      "Building trust through honest communication and ethical practices.",
    icon: Handshake,
  },
  {
    title: "Profitable Partnerships",
    description:
      "Creating mutually beneficial relationships that drive sustainable growth.",
    icon: TrendingUp,
  },
  {
    title: "Ownership Mindset People",
    description: "Empowering teams to take responsibility and drive results.",
    icon: Users,
  },
  {
    title: "Building for Resilience",
    description:
      "Creating robust solutions that adapt and thrive in changing environments.",
    icon: ShieldCheck,
  },
  {
    title: "Innovative Problem Solving",
    description:
      "Approaching challenges with creativity and cutting-edge solutions.",
    icon: Lightbulb,
  },
];

const PROCESS_STEPS = [
  {
    title: "Discover",
    description:
      "Clarify goals, constraints, and success metrics with stakeholders.",
    icon: Lightbulb,
  },
  {
    title: "Design",
    description:
      "Rapid prototyping and UX flows to validate assumptions early.",
    icon: Palette,
  },
  {
    title: "Build",
    description:
      "Modern architectures, automated tests, and performance budgets.",
    icon: Code2,
  },
  {
    title: "Launch & Iterate",
    description:
      "Ship continuously, measure impact, and iterate with real data.",
    icon: Rocket,
  },
];

const COMPANY_STATS = [
  { value: "50+", label: "Projects Delivered" },
  { value: "12+", label: "Years of Expertise" },
  { value: "450+", label: "Talented Minds" },
];

export default function CompanyPage() {
  return (
    <div className="relative isolate">
      <CompanyLightfallBg />
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={aboutPageSchema} />
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Company", href: "/Company" },
        ]}
      />

      {/* Hero with Company Navbar Logo + Dotted SpotlightCard Showcase */}
      <section className="mx-auto max-w-[1324px] px-4 sm:px-6 lg:px-8 pt-14 pb-12 md:pt-20 md:pb-16">
        <div className="reactbits-dot-surface relative overflow-hidden rounded-[22px] border border-purple-200/70 bg-white/80 p-6 sm:p-10 lg:p-12 backdrop-blur-md shadow-[0_8px_32px_rgba(15,23,42,0.06)] dark:border-transparent dark:bg-[#0b0b0c]/80 dark:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.075)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_85%_85%_at_50%_50%,transparent_45%,rgba(250,248,255,0.75)_100%)] dark:bg-[radial-gradient(ellipse_85%_85%_at_50%_50%,transparent_45%,rgba(11,11,12,0.88)_100%)]"
          />

          <div className="relative z-10 grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="mb-4 inline-flex items-center gap-3 rounded-full border border-slate-200/90 bg-white/95 px-4 py-2 shadow-2xs dark:border-white/[0.08] dark:bg-[#151517]">
                <BrandLogo className="h-7 sm:h-8 w-auto" priority />
              </div>

              <p className="font-mono text-xs font-medium uppercase tracking-widest text-purple-600 dark:text-[#a4a4ab]">
                About Our Company
              </p>
              <h1 className="mt-2 text-4xl sm:text-5xl lg:text-[54px] font-medium tracking-[-0.035em] leading-[1.08] text-slate-950 dark:text-[#fafafa]">
                About{" "}
                <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent dark:from-blue-400 dark:to-purple-400">
                  PJN Technologies
                </span>
              </h1>
              <p className="mt-5 max-w-xl text-base sm:text-[17px] leading-relaxed text-slate-700 dark:text-slate-300">
                We combine strategy, engineering, and design to help ambitious
                teams build secure, scalable products and standout brands. We
                ship outcomes with a partner mindset.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/getstart"
                  className="inline-flex items-center gap-2 rounded-[12px] bg-slate-950 px-6 py-3 text-sm font-medium text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-slate-800 dark:bg-[#fafafa] dark:text-[#0b0b0c] dark:hover:bg-white"
                >
                  Work with us
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/Contact"
                  className="inline-flex items-center gap-1.5 rounded-[12px] border border-slate-300/90 bg-white/90 px-6 py-3 text-sm font-medium text-slate-800 transition-all hover:-translate-y-0.5 hover:bg-white dark:border-white/[0.12] dark:bg-[#151517] dark:text-[#fafafa] dark:hover:bg-[#19191d]"
                >
                  Contact
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <HomeSpotlightCard className="rounded-[22px] p-2">
                <div className="reactbits-dot-surface rounded-[16px] border border-slate-900/[0.06] bg-slate-950/[0.03] px-5 py-6 text-center dark:border-white/[0.075] dark:bg-[#0b0b0c]">
                  <div className="flex justify-center">
                    <BrandLogo className="h-11 sm:h-12 w-auto" />
                  </div>
                  <p className="mt-2 font-mono text-[11px] uppercase tracking-widest text-slate-500 dark:text-[#a4a4ab]">
                    Innovating Beyond Code
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-2 pt-2">
                  {COMPANY_STATS.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-[14px] border border-slate-900/[0.06] bg-slate-950/[0.025] px-2 py-3.5 text-center dark:border-white/[0.075] dark:bg-[#0b0b0c]"
                    >
                      <p className="text-xl sm:text-2xl font-medium tracking-tight text-blue-600 dark:text-[#fafafa]">
                        <AnimatedCounter value={stat.value} />
                      </p>
                      <p className="mt-1 text-[11px] leading-tight text-slate-600 dark:text-[#a4a4ab]">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </HomeSpotlightCard>
            </div>
          </div>
        </div>
      </section>

      {/* What we believe — Dotted surface + SpotlightCard deck */}
      <section className="mx-auto max-w-[1324px] px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="reactbits-dot-surface relative overflow-hidden rounded-[22px] border border-purple-200/70 bg-white/75 p-6 sm:p-10 backdrop-blur-md dark:border-transparent dark:bg-[#0b0b0c]/78 dark:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.075)]">
          <div className="relative z-10 text-center max-w-2xl mx-auto mb-9">
            <p className="font-mono text-xs uppercase tracking-widest text-purple-600 dark:text-[#a4a4ab]">
              Operating Principles
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-slate-950 dark:text-[#fafafa]">
              What we believe
            </h2>
            <p className="mt-3 text-slate-700 dark:text-[#a4a4ab]">
              Principles that guide how we build, collaborate, and ship.
            </p>
          </div>

          <div className="relative z-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {BELIEFS.map((item) => {
              const Icon = item.icon;
              return (
                <HomeSpotlightCard
                  key={item.title}
                  className="group h-full rounded-[22px] p-2 transition-transform duration-200 hover:-translate-y-1"
                >
                  <div className="flex items-center justify-between rounded-[14px] border border-slate-900/[0.06] bg-slate-950/[0.035] px-4 py-2.5 dark:border-white/[0.075] dark:bg-[#0b0b0c]">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/10 text-blue-700 dark:bg-white/[0.06] dark:text-[#fafafa]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 rounded-full bg-orange-500 transition-transform duration-200 group-hover:scale-125"
                    />
                  </div>
                  <div className="px-4 pt-4 pb-5">
                    <h3 className="text-[17px] font-medium tracking-[-0.02em] text-slate-950 dark:text-[#fafafa]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-slate-600 dark:text-[#a4a4ab]">
                      {item.description}
                    </p>
                  </div>
                </HomeSpotlightCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* Core Values — Dotted surface + SpotlightCard */}
      <section className="mx-auto max-w-[1324px] px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="reactbits-dot-surface relative overflow-hidden rounded-[22px] border border-purple-200/70 bg-white/75 p-6 sm:p-10 backdrop-blur-md dark:border-transparent dark:bg-[#0b0b0c]/78 dark:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.075)]">
          <div className="relative z-10 text-center max-w-2xl mx-auto mb-9">
            <p className="font-mono text-xs uppercase tracking-widest text-purple-600 dark:text-[#a4a4ab]">
              Culture
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-slate-950 dark:text-[#fafafa]">
              Our Core Values
            </h2>
            <p className="mt-3 text-slate-700 dark:text-[#a4a4ab]">
              These values are at the core of who we are and what we do.
            </p>
          </div>

          <div className="relative z-10 grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {CORE_VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <HomeSpotlightCard
                  key={val.title}
                  className="group h-full rounded-[22px] p-2 text-center transition-transform duration-200 hover:-translate-y-1"
                >
                  <div className="flex items-center justify-between rounded-[14px] border border-slate-900/[0.06] bg-slate-950/[0.035] px-3.5 py-2.5 dark:border-white/[0.075] dark:bg-[#0b0b0c]">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-600 dark:bg-white/[0.06] dark:text-[#fafafa]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 rounded-full bg-orange-500 transition-transform duration-200 group-hover:scale-125"
                    />
                  </div>
                  <div className="px-3 pt-4 pb-5">
                    <h3 className="text-[16px] font-medium tracking-[-0.02em] text-slate-950 dark:text-[#fafafa]">
                      {val.title}
                    </h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-slate-600 dark:text-[#a4a4ab]">
                      {val.description}
                    </p>
                  </div>
                </HomeSpotlightCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* Who we are */}
      <section className="mx-auto max-w-[1324px] px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="reactbits-dot-surface relative overflow-hidden rounded-[22px] border border-purple-200/70 bg-white/75 p-6 sm:p-10 backdrop-blur-md dark:border-transparent dark:bg-[#0b0b0c]/78 dark:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.075)]">
          <div className="relative z-10 grid md:grid-cols-2 gap-8 lg:gap-10 items-center">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-purple-600 dark:text-[#a4a4ab]">
                Identity
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-slate-950 dark:text-[#fafafa]">
                Who we are
              </h2>
              <p className="mt-5 leading-relaxed text-slate-700 dark:text-slate-300">
                PJN Technologies is a technology and marketing partner focused
                on helping organizations ship reliable software, scale
                platforms, and create meaningful brand experiences. We blend
                strategy, engineering, and design to deliver business
                outcomes—not just outputs.
              </p>
              <p className="mt-4 leading-relaxed text-slate-600 dark:text-[#a4a4ab]">
                Our teams operate as an extension of your own, with transparent
                communication, fast feedback loops, and a deep focus on
                quality.
              </p>
            </div>

            <HomeSpotlightCard className="rounded-[22px] p-2">
              <div className="flex items-center justify-between rounded-[14px] border border-slate-900/[0.06] bg-slate-950/[0.035] px-4 py-2.5 dark:border-white/[0.075] dark:bg-[#0b0b0c]">
                <h3 className="font-mono text-xs font-medium uppercase tracking-widest text-slate-800 dark:text-[#fafafa]">
                  At a glance
                </h3>
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-emerald-500"
                />
              </div>
              <ul className="space-y-3.5 p-4 sm:p-5 text-sm sm:text-base text-slate-700 dark:text-slate-300">
                <li className="flex items-start gap-3">
                  <CheckCircle2
                    className="h-5 w-5 shrink-0 text-blue-600 dark:text-blue-400 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    Engineering practices with code reviews and CI on every
                    project
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2
                    className="h-5 w-5 shrink-0 text-teal-600 dark:text-teal-400 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    Cross-functional squads: product, design, and engineering
                    working as one
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2
                    className="h-5 w-5 shrink-0 text-purple-600 dark:text-purple-400 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    Outcome-driven delivery with weekly demos and measurable
                    milestones
                  </span>
                </li>
              </ul>
            </HomeSpotlightCard>
          </div>
        </div>
      </section>

      {/* How we work */}
      <section className="mx-auto max-w-[1324px] px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="reactbits-dot-surface relative overflow-hidden rounded-[22px] border border-purple-200/70 bg-white/75 p-6 sm:p-10 backdrop-blur-md dark:border-transparent dark:bg-[#0b0b0c]/78 dark:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.075)]">
          <div className="relative z-10 text-center max-w-2xl mx-auto mb-9">
            <p className="font-mono text-xs uppercase tracking-widest text-purple-600 dark:text-[#a4a4ab]">
              Execution Workflow
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-slate-950 dark:text-[#fafafa]">
              How we work
            </h2>
            <p className="mt-3 text-slate-700 dark:text-[#a4a4ab]">
              A simple, repeatable process that keeps momentum high and risk
              low.
            </p>
          </div>

          <div className="relative z-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {PROCESS_STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <HomeSpotlightCard
                  key={step.title}
                  className="group h-full rounded-[22px] p-2 transition-transform duration-200 hover:-translate-y-1"
                >
                  <div className="flex items-center justify-between rounded-[14px] border border-slate-900/[0.06] bg-slate-950/[0.035] px-4 py-2.5 dark:border-white/[0.075] dark:bg-[#0b0b0c]">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/10 text-blue-700 dark:bg-white/[0.06] dark:text-[#fafafa]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 rounded-full bg-orange-500 transition-transform duration-200 group-hover:scale-125"
                    />
                  </div>
                  <div className="px-4 pt-4 pb-5">
                    <h3 className="text-[17px] font-medium tracking-[-0.02em] text-slate-950 dark:text-[#fafafa]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-slate-600 dark:text-[#a4a4ab]">
                      {step.description}
                    </p>
                  </div>
                </HomeSpotlightCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* Careers Banner + CTA */}
      <section className="mx-auto max-w-[1324px] px-4 sm:px-6 lg:px-8 py-8 pb-20 space-y-6">
        <HomeSpotlightCard className="rounded-[22px] p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-medium tracking-[-0.02em] text-slate-950 dark:text-[#fafafa]">
              Careers at PJN Technologies
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-[#a4a4ab]">
              Join a team that values ownership, craft, and real-world impact.
            </p>
          </div>
          <Link
            href="/careers"
            className="inline-flex items-center gap-2 rounded-[12px] bg-slate-950 px-5 py-2.5 text-sm font-medium text-white transition-all hover:-translate-y-0.5 hover:bg-slate-800 dark:bg-[#fafafa] dark:text-[#0b0b0c] dark:hover:bg-white"
          >
            Explore Careers
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </HomeSpotlightCard>

        <HomeSpotlightCard className="max-w-3xl mx-auto rounded-[22px] p-8 sm:p-10 text-center">
          <div className="flex justify-center mb-4">
            <BrandLogo className="h-8 w-auto opacity-90" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.03em] text-slate-950 dark:text-[#fafafa]">
            Join the teams shipping faster
          </h2>
          <p className="mt-3 mb-6 text-slate-600 dark:text-[#a4a4ab]">
            Tell us about your goals. We&apos;ll come back with a clear plan
            and timeline.
          </p>
          <Link
            href="/Contact"
            className="inline-flex items-center gap-2 rounded-[12px] bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 text-sm font-medium text-white shadow-sm transition-all hover:-translate-y-0.5 hover:from-blue-500 hover:to-indigo-500"
          >
            Start a conversation
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </HomeSpotlightCard>
      </section>
    </div>
  );
}
