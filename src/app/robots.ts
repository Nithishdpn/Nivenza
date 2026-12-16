import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: ["*", "Googlebot", "Bingbot", "Slurp", "DuckDuckBot"],
        allow: [
          "/",
          "/assets/",
          "/marketing/",
          "/technology/",
          "/Company",
          "/work",
          "/Contact",
          "/getstart",
          "/case-study",
          "/careers",
          "/privacy-policy",
          "/terms-and-conditions",
          "/cookie-policy",
        ],
        disallow: ["/tests/", "/api/", "/thank-you"],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
