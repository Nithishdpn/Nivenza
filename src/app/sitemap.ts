import type { MetadataRoute } from "next";
import { getAllServiceSlugs } from "@/data/services";
import { PROJECTS } from "@/data/projects";
import { SITE_URL } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, changeFrequency: "weekly", priority: 1.0 },
    { url: `${SITE_URL}/Company`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/work`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/Contact`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/getstart`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/careers`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/privacy-policy`, changeFrequency: "yearly", priority: 0.4 },
    { url: `${SITE_URL}/terms-and-conditions`, changeFrequency: "yearly", priority: 0.4 },
    { url: `${SITE_URL}/cookie-policy`, changeFrequency: "yearly", priority: 0.4 },
  ];

  const caseStudyRoutes: MetadataRoute.Sitemap = PROJECTS.map((p) => ({
    url: `${SITE_URL}/case-study/${p.slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const marketingRoutes: MetadataRoute.Sitemap = getAllServiceSlugs("marketing").map(
    (slug) => ({
      url: `${SITE_URL}/marketing/${slug}`,
      changeFrequency: "monthly",
      priority: 0.7,
    })
  );

  const technologyRoutes: MetadataRoute.Sitemap = getAllServiceSlugs("technology").map(
    (slug) => ({
      url: `${SITE_URL}/technology/${slug}`,
      changeFrequency: "monthly",
      priority: 0.7,
    })
  );

  return [
    ...staticRoutes,
    ...caseStudyRoutes,
    ...marketingRoutes,
    ...technologyRoutes,
  ];
}
