import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { getProjectById, PROJECTS } from "@/data/projects";
import { SITE_URL } from "@/data/site";

interface CaseStudyPageProps {
  searchParams: Promise<{ id?: string | string[] }>;
}

export async function generateMetadata({
  searchParams,
}: CaseStudyPageProps): Promise<Metadata> {
  const resolved = await searchParams;
  if (!resolved.id) {
    return {
      title: "Work - PJN Technologies",
      alternates: { canonical: `${SITE_URL}/work` },
    };
  }

  const project = getProjectById(resolved.id);
  const numericId = Number(Array.isArray(resolved.id) ? resolved.id[0] : resolved.id);
  if (!PROJECTS.some((item) => item.id === numericId)) return {};

  const canonical = `${SITE_URL}/case-study/${project.slug}`;
  return {
    title: `${project.title} | Case Study - PJN Technologies`,
    description: project.description,
    alternates: { canonical },
  };
}

export default async function LegacyCaseStudyPage({
  searchParams,
}: CaseStudyPageProps) {
  const resolved = await searchParams;
  if (!resolved.id) redirect("/work");

  const numericId = Number(Array.isArray(resolved.id)
    ? resolved.id[0]
    : resolved.id);
  if (!PROJECTS.some((item) => item.id === numericId)) notFound();

  const project = getProjectById(resolved.id);
  redirect(`/case-study/${project.slug}`);
}
