import type { Metadata } from "next";
import { SITE_CONFIG, SITE_URL } from "@/data/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { ContactShowcase } from "@/components/forms/ContactShowcase";

export const metadata: Metadata = {
  title: "Contact Us - PJN Technologies",
  description:
    "Get in touch with PJN Technologies Pvt Ltd for custom web development, AI engineering, and digital marketing solutions. Contact our expert team today.",
  keywords: [
    "contact PJN Technologies",
    "digital marketing consultation",
    "web development quote",
    "technology solutions",
    "free consultation",
  ],
  alternates: {
    canonical: `${SITE_URL}/Contact`,
  },
  openGraph: {
    title:
      "Contact PJN Technologies - Get in Touch | Digital Marketing & Technology Solutions",
    description:
      "Contact PJN Technologies today for expert digital marketing, web development, and technology solutions.",
    url: `${SITE_URL}/Contact`,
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
      name: "Contact",
      item: `${SITE_URL}/Contact`,
    },
  ],
};

const contactPageSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contact PJN Technologies",
  url: `${SITE_URL}/Contact`,
  mainEntity: {
    "@type": "Organization",
    name: SITE_CONFIG.legalName,
    email: SITE_CONFIG.email,
    url: SITE_URL,
  },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={contactPageSchema} />

      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-14 pb-20 md:pt-20">
        <div className="mx-auto max-w-3xl text-center mb-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400">
            Get in Touch
          </p>
          <h1 className="mt-2 text-3xl sm:text-5xl font-semibold tracking-tight text-slate-900 dark:text-white">
            Contact{" "}
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent dark:from-blue-400 dark:to-purple-400">
              PJN Technologies
            </span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300">
            Share your project goals, technical questions, or partnership
            inquiry. Our team responds within 24 hours during business hours.
          </p>
        </div>

        <ContactShowcase
          mode="contact"
          formHeading="We Are Happy to Help You!"
          submitLabel="Send Enquiry"
        />
      </section>
    </>
  );
}
