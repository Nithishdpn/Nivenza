export interface CaseStudyDetails {
  overview: string;
  challenge: string;
  solution: string;
  technologies: string[];
  results: string[];
  duration: string;
  teamSize: string;
  client: string;
}

export interface ProjectItem {
  id: number;
  slug: string;
  title: string;
  category: string;
  technology: string;
  year: string;
  description: string;
  image: string;
  url: string;
  caseStudy: CaseStudyDetails;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 1,
    slug: "fergus-james-jewelry",
    title: "Fergus James Jewelry",
    category: "Luxury E-commerce",
    technology: "Shopify",
    year: "2024",
    description:
      "A luxury jewelry e-commerce platform specializing in custom diamond engagement rings, offering a seamless browsing and buying experience with a focus on personalization and trust.",
    image: "/assets/work_img/fergusjames.jpg",
    url: "https://fergusjames.com/",
    caseStudy: {
      overview:
        "Fergus James is a luxury jewelry brand focused on custom-made diamond engagement rings, offering customers a high-end online experience that combines craftsmanship, transparency, and convenience.",
      challenge:
        "The client needed a platform that could showcase premium jewelry collections with high-quality imagery, support a global audience, integrate with secure payment gateways, and provide a smooth custom ring-building experience.",
      solution:
        "We developed a fully responsive React-based SPA integrated with a headless CMS for dynamic content management. We implemented advanced product filtering, a 3D ring customization feature, and secure payment processing with Stripe. Performance optimization and SEO best practices were applied to maximize organic reach.",
      technologies: ["Shopify", "Liquid", "JavaScript", "PayPal API"],
      results: [
        "Increased online sales by 40% in the first quarter",
        "Reduced bounce rate by 35% through improved UX",
        "Achieved top rankings for competitive diamond ring keywords",
        "Enabled customers to customize rings with live previews",
      ],
      duration: "3 months",
      teamSize: "4 developers",
      client: "Fergus James",
    },
  },
  {
    id: 2,
    slug: "tantraa-events",
    title: "Tantraa Events",
    category: "Event Management",
    technology: "WordPress",
    year: "2009",
    description:
      "Tantraa is a corporate event management company in India that creates elevated and unforgettable brand experiences, delivering creative and strategic execution for events including exhibitions, summits, awards, product launches, and experiential spaces.",
    image: "/assets/work_img/tantraa.png",
    url: "https://www.tantraa.net/",
    caseStudy: {
      overview:
        "Tantraa specializes in corporate and experiential event management, blending creativity, innovation, and meticulous planning to bring brand stories to life across India and beyond.",
      challenge:
        "To build memorable brand experiences that stand out in a competitive event management industry, requiring high creativity, flawless execution and strong client relationships.",
      solution:
        "Delivered bespoke event management services including conceptualization, experiential design, execution, logistics and strategic planning for various high-profile events. Integrated sustainability (ESG) approaches in planning where possible.",
      technologies: ["WordPress", "PHP", "HTML5", "CSS3", "JavaScript"],
      results: [
        "Successfully executed major events like NLC Bharat, Myntra Creators Fest, and Volvo C40 Mega Launch",
        "Delivered immersive brand experiences with high client satisfaction",
        "Developed long-term partnerships with repeat corporate clients",
        "Enhanced visibility and recognition in the Indian event management industry",
      ],
      duration: "2 Months",
      teamSize: "2 developers",
      client: "Various brands and institutions",
    },
  },
  {
    id: 3,
    slug: "karunya-ram-official",
    title: "Karunya Ram Official",
    category: "Personal Brand / Portfolio",
    technology: "Static site",
    year: "2025",
    description:
      "Official portfolio and professional website of Karunya Ram — Indian actress, entrepreneur, creative leader and motivational speaker showcasing her journey, media, services, and social initiatives.",
    image: "/assets/work_img/karunya ram.png",
    url: "https://www.karunyaram.com/",
    caseStudy: {
      overview:
        "Karunya Ram is a multifaceted Indian actress and entrepreneur who leverages her creative and leadership skills to inspire audiences through cinema, community initiatives, motivational talks, and brand collaborations. Her website highlights her journey, media presence, bookings, blogs, and contact information.",
      challenge:
        "To present a strong personal brand image online that communicates Karunya’s diverse talents — from acting to social impact work — while enabling fans and collaborators to connect and book her services seamlessly.",
      solution:
        "Developed a professional portfolio website featuring sections like Journey, Media, Manifest, Blogs, Booking, and Contact to build credibility, support brand partnerships, and engage audiences with a compelling narrative of influence and empowerment.",
      technologies: ["HTML5", "CSS3", "JavaScript"],
      results: [
        "Built an authoritative online presence for Karunya Ram",
        "Enabled brand endorsements and event bookings",
        "Showcased multimedia content and motivational resources",
        "Facilitated community outreach and audience engagement",
      ],
      duration: "1 Week",
      teamSize: "1 developer",
      client: "Karunya Ram",
    },
  },
];

export function getProjectById(idParam?: string | string[] | null): ProjectItem {
  const numericId = Number(Array.isArray(idParam) ? idParam[0] : idParam);
  return PROJECTS.find((p) => p.id === numericId) ?? PROJECTS[0];
}

export function getProjectBySlug(slug: string): ProjectItem | null {
  return PROJECTS.find((project) => project.slug === slug) ?? null;
}
