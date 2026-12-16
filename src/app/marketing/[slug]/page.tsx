import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllServiceSlugs, getServiceData } from "@/data/services";
import { SITE_URL } from "@/data/site";
import { ServicePageTemplate } from "@/components/services/ServicePageTemplate";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllServiceSlugs("marketing").map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const data = getServiceData("marketing", slug);
  if (!data) return {};

  return {
    title: data.seoTitle,
    description: data.seoDescription,
    keywords: data.keywords,
    alternates: {
      canonical: `${SITE_URL}/marketing/${slug}`,
    },
    openGraph: {
      title: data.seoTitle,
      description: data.seoDescription,
      url: `${SITE_URL}/marketing/${slug}`,
    },
  };
}

export default async function MarketingServicePage({ params }: Props) {
  const { slug } = await params;
  const data = getServiceData("marketing", slug);
  if (!data) notFound();

  return <ServicePageTemplate data={data} />;
}
