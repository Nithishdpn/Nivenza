import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyDetail } from "@/components/case-study/CaseStudyDetail";
import { getProjectBySlug, PROJECTS } from "@/data/projects";
import { SITE_URL } from "@/data/site";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  const canonical = `${SITE_URL}/case-study/${project.slug}`;
  return {
    title: `${project.title} | Case Study - PJN Technologies`,
    description: project.description,
    alternates: { canonical },
    openGraph: {
      title: `${project.title} | PJN Technologies Case Study`,
      description: project.description,
      url: canonical,
      type: "article",
      images: [
        {
          url: project.image,
          width: 1200,
          height: 630,
          alt: project.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | PJN Technologies Case Study`,
      description: project.description,
      images: [project.image],
    },
  };
}

export default async function CaseStudyDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return <CaseStudyDetail project={project} />;
}
