import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowDown,
  Briefcase,
  Code2,
  Compass,
  Mail,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";
import { SITE_CONFIG, SITE_URL } from "@/data/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { ContactForm } from "@/components/forms/ContactForm";

export const metadata: Metadata = {
  title: "Careers - Build Your Future With PJN Technologies",
  description:
    "Explore careers at PJN Technologies. Learn about our engineering and digital marketing culture, growth mindset, and how to submit your resume.",
  keywords: [
    "PJN Technologies careers",
    "software engineering jobs",
    "digital marketing careers",
    "AI development careers",
  ],
  alternates: {
    canonical: `${SITE_URL}/careers`,
  },
  openGraph: {
    title: "Build Your Future With PJN Technologies | Careers",
    description:
      "Join a team that values ownership, craftsmanship, continuous learning, and measurable real-world impact.",
    url: `${SITE_URL}/careers`,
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
      name: "Careers",
      item: `${SITE_URL}/careers`,
    },
  ],
};

const WHY_WORK_WITH_US = [
  {
    title: "Ownership Mindset",
    description:
      "We trust team members to take responsibility for real architecture, design, and client outcomes—not just isolated tickets.",
    icon: Compass,
  },
  {
    title: "Engineering & Design Craft",
    description:
      "Code reviews, CI pipelines, clean interfaces, and pragmatic technical standards keep quality central to how we ship.",
    icon: Code2,
  },
  {
    title: "Outcome Over Output",
    description:
      "We measure success by measurable impact for the businesses we partner with rather than vanity activity.",
    icon: Sparkles,
  },
];

const CULTURE_PILLARS = [
  {
    title: "Cross-Functional Collaboration",
    description:
      "Product thinkers, software engineers, designers, and marketing strategists work together as unified squads.",
    icon: Users,
  },
  {
    title: "Continuous Learning & R&D",
    description:
      "Mentorship, knowledge sharing, and hands-on exploration across modern web stacks, AI systems, data pipelines, and growth channels.",
    icon: TrendingUp,
  },
];

export default function CareersPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema} />

      {/* Hero */}
      <section className="relative overflow-hidden mx-auto max-w-5xl px-4 sm:px-6 pt-16 pb-14 text-center md:pt-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.10),transparent_60%)]"
        />
        <p className="mb-3 inline-flex items-center rounded-full border border-slate-200 bg-white px-3.5 py-1 text-xs font-medium text-slate-600 shadow-2xs dark:border-white/15 dark:bg-white/5 dark:text-slate-300">
          Careers at PJN Technologies
        </p>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-slate-900 dark:text-white">
          Build Your Future With{" "}
          <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent dark:from-blue-400 dark:to-purple-400">
            PJN Technologies
          </span>
        </h1>
        <p className="mt-5 mx-auto max-w-2xl text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300">
          At PJN Technologies, we combine software engineering, AI solutions,
          UI/UX design, and digital marketing to deliver lasting outcomes for
          global businesses. We value craftsmanship, honest collaboration, and
          people who take pride in solving meaningful problems.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3.5">
          <Link
            href="#apply"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100"
          >
            Send Your Resume
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/Company"
            className="rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10"
          >
            About Our Company
          </Link>
        </div>
      </section>

      {/* Why Work With Us */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 border-t border-slate-200/80 dark:border-white/10">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 dark:text-white">
            Why Work With Us
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-400">
            Our core operating principles shape how we build together every day.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {WHY_WORK_WITH_US.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs dark:border-white/10 dark:bg-white/[0.04]"
              >
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Company Culture & Growth Opportunities */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
            Company Culture &amp; Growth Opportunities
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-400">
            An environment built around transparent feedback loops and steady
            skill growth.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {CULTURE_PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-white p-7 shadow-2xs dark:border-white/10 dark:bg-white/[0.04]"
              >
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Open Positions */}
      <section className="mx-auto max-w-4xl px-4 sm:px-6 py-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 sm:p-10 text-center shadow-sm dark:border-white/10 dark:bg-white/[0.04]">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-200">
            <Briefcase className="h-6 w-6" aria-hidden="true" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-white">
            Open Positions
          </h2>
          <p className="mt-4 mx-auto max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
            We don&apos;t have any open positions at the moment, but we&apos;re
            always interested in connecting with talented people.
          </p>
          <div className="mt-7 flex flex-col sm:flex-row justify-center gap-3.5">
            <Link
              href="#apply"
              className="rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 text-sm font-medium text-white hover:from-blue-500 hover:to-indigo-500"
            >
              Send Your Resume
            </Link>
            <a
              href={`mailto:${SITE_CONFIG.email}?subject=Career%20Inquiry%20-%20PJN%20Technologies`}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Email {SITE_CONFIG.email}
            </a>
          </div>
        </div>
      </section>

      {/* General Application / Resume Form */}
      <section
        id="apply"
        className="mx-auto max-w-3xl px-4 sm:px-6 pt-4 pb-20 scroll-mt-24"
      >
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-9 shadow-sm dark:border-white/10 dark:bg-[#0c101d]">
          <ContactForm
            mode="careers"
            heading="Send Your Resume"
            submitLabel="Send Your Resume"
          />
        </div>
      </section>
    </>
  );
}
