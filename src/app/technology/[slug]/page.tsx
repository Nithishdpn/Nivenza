import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllServiceSlugs, getServiceData } from "@/data/services";
import { SITE_URL } from "@/data/site";
import { ServicePageTemplate } from "@/components/services/ServicePageTemplate";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllServiceSlugs("technology").map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const data = getServiceData("technology", slug);
  if (!data) return {};

  return {
    title: data.seoTitle,
    description: data.seoDescription,
    keywords: data.keywords,
    alternates: {
      canonical: `${SITE_URL}/technology/${slug}`,
    },
    openGraph: {
      title: data.seoTitle,
      description: data.seoDescription,
      url: `${SITE_URL}/technology/${slug}`,
    },
  };
}

export default async function TechnologyServicePage({ params }: Props) {
  const { slug } = await params;
  const data = getServiceData("technology", slug);
  if (!data) notFound();

  return <ServicePageTemplate data={data} />;
}
