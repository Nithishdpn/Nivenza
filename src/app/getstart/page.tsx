import type { Metadata } from "next";
import { SITE_CONFIG, SITE_URL } from "@/data/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { ContactShowcase } from "@/components/forms/ContactShowcase";

export const metadata: Metadata = {
  title: "Get Started - PJN Technologies",
  description:
    "Start your digital transformation journey with PJN Technologies. Request a free consultation and get a strategic project roadmap.",
  keywords: [
    "get started PJN Technologies",
    "digital transformation roadmap",
    "software development quote",
    "free consultation",
  ],
  alternates: {
    canonical: `${SITE_URL}/getstart`,
  },
  openGraph: {
    title:
      "Get Started - PJN Technologies | Request a Strategic Project Roadmap",
    description:
      "Start your digital transformation journey with PJN Technologies. Request a consultation for custom software, AI, or digital marketing.",
    url: `${SITE_URL}/getstart`,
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
      name: "Get Started",
      item: `${SITE_URL}/getstart`,
    },
  ],
};

const getStartedSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Get Started - PJN Technologies",
  url: `${SITE_URL}/getstart`,
  description:
    "Start your digital transformation journey with PJN Technologies. Request a consultation and strategic project roadmap.",
  publisher: {
    "@type": "Organization",
    name: SITE_CONFIG.legalName,
  },
};

export default function GetStartedPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={getStartedSchema} />
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Get Started", href: "/getstart" },
        ]}
      />

      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-14 pb-20 md:pt-20">
        <div className="mx-auto max-w-3xl text-center mb-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400">
            Start Your Project
          </p>
          <h1 className="mt-2 text-3xl sm:text-5xl font-semibold tracking-tight text-slate-900 dark:text-white">
            Get Started with{" "}
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent dark:from-blue-400 dark:to-purple-400">
              PJN Technologies
            </span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300">
            Tell us what you are building. Our engineering and strategy leads
            will review your requirements and prepare a tailored roadmap.
          </p>
        </div>

        <ContactShowcase
          mode="getstart"
          formHeading="Request a Consultation & Roadmap"
          submitLabel="Get Started"
        />
      </section>
    </>
  );
}
