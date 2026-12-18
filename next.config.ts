import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  distDir:
    process.env.NEXT_DIST_DIR ||
    (process.env.NODE_ENV === "development" ? ".next-dev" : ".next"),
  trailingSlash: false,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "encrypted-tbn0.gstatic.com" },
      { protocol: "https", hostname: "media.licdn.com" },
      {
        protocol: "https",
        hostname: "likecard-space.fra1.cdn.digitaloceanspaces.com",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.pjntech.com" }],
        destination: "https://pjntech.com/:path*",
        permanent: true,
      },
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/Contact.html", destination: "/Contact", permanent: true },
      { source: "/Company.html", destination: "/Company", permanent: true },
      { source: "/Company_animation", destination: "/Company", permanent: true },
      {
        source: "/Company_animation.html",
        destination: "/Company",
        permanent: true,
      },
      { source: "/work.html", destination: "/work", permanent: true },
      { source: "/getstart.html", destination: "/getstart", permanent: true },
      { source: "/case-study.html", destination: "/case-study", permanent: true },
      { source: "/thank-you.html", destination: "/thank-you", permanent: true },
      {
        source: "/marketing/mobile.html",
        destination: "/marketing/mobile",
        permanent: true,
      },
      {
        source: "/marketing/ppc.html",
        destination: "/marketing/ppc",
        permanent: true,
      },
      {
        source: "/marketing/social-media.html",
        destination: "/marketing/social-media",
        permanent: true,
      },
      {
        source: "/marketing/seo.html",
        destination: "/marketing/seo",
        permanent: true,
      },
      {
        source: "/marketing/content.html",
        destination: "/marketing/content",
        permanent: true,
      },
      {
        source: "/marketing/email.html",
        destination: "/marketing/email",
        permanent: true,
      },
      {
        source: "/marketing/performance.html",
        destination: "/marketing/performance",
        permanent: true,
      },
      {
        source: "/technology/mobile-app-development.html",
        destination: "/technology/mobile-app-development",
        permanent: true,
      },
      {
        source: "/technology/ai-solutions-development.html",
        destination: "/technology/ai-solutions-development",
        permanent: true,
      },
      {
        source: "/technology/custom-software-development.html",
        destination: "/technology/custom-software-development",
        permanent: true,
      },
      {
        source: "/technology/data-engineering.html",
        destination: "/technology/data-engineering",
        permanent: true,
      },
      {
        source: "/technology/graphic-designing.html",
        destination: "/technology/graphic-designing",
        permanent: true,
      },
      {
        source: "/technology/software-engineering.html",
        destination: "/technology/software-engineering",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-XSS-Protection", value: "1; mode=block" },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
