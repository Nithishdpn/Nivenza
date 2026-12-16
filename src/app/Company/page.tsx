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
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { CompanyLightfallBg } from "@/components/company/CompanyLightfallBg";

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

export default function CompanyPage() {
  return (
    <div className="relative isolate">
      <CompanyLightfallBg />
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={aboutPageSchema} />

      {/* Hero */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-12 md:pt-20 md:pb-16">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400">
              About Our Company
            </p>
            <h1 className="mt-2 text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-tight text-slate-900 dark:text-white">
              About{" "}
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent dark:from-blue-400 dark:to-purple-400">
                PJN Technologies
              </span>
            </h1>
            <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300">
              We combine strategy, engineering, and design to help ambitious
              teams build secure, scalable products and standout brands. We ship
              outcomes with a partner mindset.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/getstart"
                className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100"
              >
                Work with us
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/Contact"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10"
              >
                Contact
              </Link>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200/90 bg-white/92 p-8 shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-[#151517]/88">
            <div className="grid grid-cols-3 gap-6 text-center">
              <div>
                <p className="text-3xl sm:text-4xl font-semibold text-blue-600 dark:text-blue-400">
                  <AnimatedCounter value="50+" />
                </p>
                <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                  Projects Delivered
                </p>
              </div>
              <div>
                <p className="text-3xl sm:text-4xl font-semibold text-indigo-600 dark:text-indigo-400">
                  <AnimatedCounter value="12+" />
                </p>
                <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                  Years of Expertise
                </p>
              </div>
              <div>
                <p className="text-3xl sm:text-4xl font-semibold text-purple-600 dark:text-purple-400">
                  <AnimatedCounter value="450+" />
                </p>
                <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                  Talented Minds
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What we believe */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 dark:text-white">
            What we believe
          </h2>
          <p className="mt-3 text-slate-700 dark:text-slate-300">
            Principles that guide how we build, collaborate, and ship.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {BELIEFS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200/90 bg-white/92 p-6 shadow-2xs backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-blue-300 dark:border-white/10 dark:bg-[#151517]/88"
              >
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Core Values */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 dark:text-white">
            Our Core Values
          </h2>
          <p className="mt-3 text-slate-700 dark:text-slate-300">
            These values are at the core of who we are and what we do.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {CORE_VALUES.map((val) => {
            const Icon = val.icon;
            return (
              <div
                key={val.title}
                className="rounded-2xl border border-slate-200/90 bg-white/92 p-6 text-center shadow-2xs backdrop-blur-md transition-all hover:-translate-y-0.5 dark:border-white/10 dark:bg-[#151517]/88"
              >
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                  {val.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                  {val.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Who we are */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid md:grid-cols-2 gap-10 items-start">
          <div>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 dark:text-white">
              Who we are
            </h2>
            <p className="mt-5 leading-relaxed text-slate-700 dark:text-slate-300">
              PJN Technologies is a technology and marketing partner focused on
              helping organizations ship reliable software, scale platforms, and
              create meaningful brand experiences. We blend strategy,
              engineering, and design to deliver business outcomes—not just
              outputs.
            </p>
            <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-400">
              Our teams operate as an extension of your own, with transparent
              communication, fast feedback loops, and a deep focus on quality.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200/90 bg-white/92 p-6 shadow-2xs backdrop-blur-md dark:border-white/10 dark:bg-[#151517]/88">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
              At a glance
            </h3>
            <ul className="space-y-3.5 text-sm sm:text-base text-slate-700 dark:text-slate-300">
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
          </div>
        </div>
      </section>

      {/* How we work */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 dark:text-white">
            How we work
          </h2>
          <p className="mt-3 text-slate-700 dark:text-slate-300">
            A simple, repeatable process that keeps momentum high and risk low.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PROCESS_STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.title}
                className="rounded-2xl border border-slate-200/90 bg-white/92 p-6 shadow-2xs backdrop-blur-md dark:border-white/10 dark:bg-[#151517]/88"
              >
                <div className="mb-3 flex items-center gap-2.5">
                  <Icon
                    className="h-5 w-5 text-blue-600 dark:text-blue-400"
                    aria-hidden="true"
                  />
                  <h3 className="font-semibold text-slate-900 dark:text-white">
                    {step.title}
                  </h3>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Careers Banner + CTA */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-8 pb-20">
        <div className="rounded-2xl border border-slate-200/90 bg-white/92 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-2xs backdrop-blur-md dark:border-white/10 dark:bg-[#151517]/88">
          <div>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
              Careers at PJN Technologies
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Join a team that values ownership, craft, and real-world impact.
            </p>
          </div>
          <Link
            href="/careers"
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100"
          >
            Explore Careers
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="max-w-3xl mx-auto rounded-2xl border border-slate-200/90 bg-white/92 p-8 sm:p-10 text-center shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-[#151517]/88">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
            Join the teams shipping faster
          </h2>
          <p className="mt-3 mb-6 text-slate-600 dark:text-slate-300">
            Tell us about your goals. We&apos;ll come back with a clear plan and
            timeline.
          </p>
          <Link
            href="/Contact"
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 text-sm font-medium text-white transition-all hover:from-blue-500 hover:to-indigo-500"
          >
            Start a conversation
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
