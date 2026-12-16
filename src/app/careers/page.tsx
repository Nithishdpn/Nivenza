import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  Code2,
  Compass,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";
import { SITE_URL } from "@/data/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { HomeSpotlightCard } from "@/components/home/HomeSpotlightCard";
import { CareersOpeningsSection } from "@/components/careers/CareersOpeningsSection";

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
    image: "/assets/services/tech-software.jpg",
    leftPeek: "/assets/services/tech-ai-data.jpg",
    rightPeek: "/assets/services/mkt-seo-content.jpg",
  },
  {
    title: "Engineering & Design Craft",
    description:
      "Code reviews, CI pipelines, clean interfaces, and pragmatic technical standards keep quality central to how we ship.",
    icon: Code2,
    image: "/assets/services/tech-mobile-design.jpg",
    leftPeek: "/assets/services/tech-software.jpg",
    rightPeek: "/assets/services/tech-ai-data.jpg",
  },
  {
    title: "Outcome Over Output",
    description:
      "We measure success by measurable impact for the businesses we partner with rather than vanity activity.",
    icon: Sparkles,
    image: "/assets/services/tech-ai-data.jpg",
    leftPeek: "/assets/services/mkt-ppc-perf.jpg",
    rightPeek: "/assets/services/mkt-social-email.jpg",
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

      {/* Hero — ReactBits Dotted Surface */}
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
              Careers at PJN Technologies
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-medium tracking-[-0.038em] leading-[1.07] text-slate-950 dark:text-[#fafafa]">
              Build Your Future With{" "}
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent dark:from-blue-400 dark:to-purple-400">
                PJN Technologies
              </span>
            </h1>
            <p className="mt-5 mx-auto max-w-2xl text-base sm:text-[17px] leading-relaxed text-slate-700 dark:text-[#a4a4ab]">
              At PJN Technologies, we combine software engineering, AI
              solutions, UI/UX design, and digital marketing to deliver lasting
              outcomes for global businesses. We value craftsmanship, honest
              collaboration, and people who take pride in solving meaningful
              problems.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3.5">
              <Link
                href="#apply"
                className="inline-flex items-center justify-center gap-2 rounded-[12px] bg-slate-950 px-6 py-3 text-sm font-medium text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-slate-800 dark:bg-[#fafafa] dark:text-[#0b0b0c] dark:hover:bg-white"
              >
                Send Your Resume
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/Company"
                className="rounded-[12px] border border-slate-300/90 bg-white/95 px-6 py-3 text-sm font-medium text-slate-800 transition-all hover:-translate-y-0.5 hover:bg-white dark:border-white/[0.12] dark:bg-[#151517] dark:text-[#fafafa] dark:hover:bg-[#19191d]"
              >
                About Our Company
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why Work With Us — Images inside ReactBits SpotlightCard Deck */}
      <section className="mx-auto max-w-[1324px] px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="reactbits-dot-surface relative overflow-hidden rounded-[22px] border border-purple-200/70 bg-white/75 p-6 sm:p-10 dark:border-transparent dark:bg-[#0b0b0c] dark:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.075)]">
          <div className="relative z-10 text-center max-w-2xl mx-auto mb-10">
            <p className="font-mono text-xs uppercase tracking-widest text-purple-600 dark:text-[#a4a4ab]">
              Life at PJN
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-slate-950 dark:text-[#fafafa]">
              Why Work With Us
            </h2>
            <p className="mt-3 text-slate-700 dark:text-[#a4a4ab]">
              Our core operating principles shape how we build together every
              day.
            </p>
          </div>

          <div className="relative z-10 grid md:grid-cols-3 gap-5">
            {WHY_WORK_WITH_US.map((item) => {
              const Icon = item.icon;
              return (
                <HomeSpotlightCard
                  key={item.title}
                  className="group flex h-full flex-col justify-between rounded-[22px] p-1.5 transition-transform duration-200 hover:-translate-y-1"
                >
                  <div className="relative h-48 sm:h-52 w-full overflow-hidden rounded-[16px] border border-slate-900/[0.08] bg-[#0b0b0c] px-3 pt-4 pb-3 dark:border-white/[0.075]">
                    <div className="relative flex h-full w-full items-center justify-center">
                      <div
                        aria-hidden="true"
                        className="absolute left-2 h-[76%] w-[44%] overflow-hidden rounded-[14px] border border-white/[0.075] bg-[#151517] opacity-55 transition-transform duration-300 group-hover:-translate-x-1.5 group-hover:opacity-75"
                      >
                        <Image
                          src={item.leftPeek}
                          alt=""
                          width={400}
                          height={225}
                          className="h-full w-full object-cover object-left"
                        />
                      </div>
                      <div
                        aria-hidden="true"
                        className="absolute right-2 h-[76%] w-[44%] overflow-hidden rounded-[14px] border border-white/[0.075] bg-[#151517] opacity-55 transition-transform duration-300 group-hover:translate-x-1.5 group-hover:opacity-75"
                      >
                        <Image
                          src={item.rightPeek}
                          alt=""
                          width={400}
                          height={225}
                          className="h-full w-full object-cover object-right"
                        />
                      </div>
                      <div className="relative z-10 h-[92%] w-[74%] overflow-hidden rounded-[14px] border border-white/[0.14] bg-[#09090b] shadow-[0_6px_32px_rgba(0,0,0,0.45)] transition-transform duration-300 group-hover:scale-[1.02]">
                        <Image
                          src={item.image}
                          alt={item.title}
                          width={640}
                          height={360}
                          className="h-full w-full object-contain object-center"
                        />
                      </div>
                    </div>

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-10 bg-gradient-to-t from-[#0b0b0c] via-[#0b0b0c]/45 to-transparent"
                    />
                  </div>

                  <div className="px-4 pt-3.5 pb-4">
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-600 dark:bg-white/[0.06] dark:text-[#fafafa]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <h3 className="text-[17px] font-medium tracking-[-0.02em] text-slate-950 dark:text-[#fafafa]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-[#a4a4ab]">
                      {item.description}
                    </p>
                  </div>
                </HomeSpotlightCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* Company Culture & Growth Opportunities */}
      <section className="mx-auto max-w-[1324px] px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="reactbits-dot-surface relative overflow-hidden rounded-[22px] border border-purple-200/70 bg-white/75 p-6 sm:p-10 dark:border-transparent dark:bg-[#0b0b0c] dark:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.075)]">
          <div className="relative z-10 text-center max-w-2xl mx-auto mb-9">
            <p className="font-mono text-xs uppercase tracking-widest text-purple-600 dark:text-[#a4a4ab]">
              Growth Environment
            </p>
            <h2 className="mt-2 text-3xl font-medium tracking-[-0.03em] text-slate-950 dark:text-[#fafafa]">
              Company Culture &amp; Growth Opportunities
            </h2>
            <p className="mt-3 text-slate-700 dark:text-[#a4a4ab]">
              An environment built around transparent feedback loops and steady
              skill growth.
            </p>
          </div>

          <div className="relative z-10 grid md:grid-cols-2 gap-5 max-w-5xl mx-auto">
            {CULTURE_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <HomeSpotlightCard
                  key={item.title}
                  className="group h-full rounded-[22px] p-2 transition-transform duration-200 hover:-translate-y-1"
                >
                  <div className="flex items-center justify-between rounded-[14px] border border-slate-900/[0.06] bg-slate-950/[0.035] px-4 py-2.5 dark:border-white/[0.075] dark:bg-[#0b0b0c]">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-600 dark:bg-white/[0.06] dark:text-[#fafafa]">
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
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-[#a4a4ab]">
                      {item.description}
                    </p>
                  </div>
                </HomeSpotlightCard>
              );
            })}
          </div>
        </div>
      </section>

      <CareersOpeningsSection />
    </>
  );
}
