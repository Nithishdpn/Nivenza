export const SITE_URL = "https://pjntech.com";

export const SITE_CONFIG = {
  name: "PJN Technologies",
  legalName: "PJN Technologies Pvt Ltd",
  tagline: "Innovating Beyond Code",
  email: "contact@pjntech.com",
  gtmId: "GTM-ML6HPB84",
  googleVerification: "_I-Erxl0arLIgNR8a0AIf0EZZ-3HaV2N9cbflsBYlW8",
  social: {
    linkedin: "https://www.linkedin.com/company/pjntech/about/",
    instagram: "https://www.instagram.com/pjntech/",
  },
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/#services" },
  { label: "Technology", href: "/#technology-services" },
  { label: "Company", href: "/Company" },
  { label: "Work", href: "/work" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/Contact" },
] as const;

export const MARKETING_SERVICE_LINKS = [
  { label: "SEO Services", href: "/marketing/seo" },
  { label: "PPC Marketing", href: "/marketing/ppc" },
  { label: "Social Media Marketing", href: "/marketing/social-media" },
  { label: "Content Marketing", href: "/marketing/content" },
  { label: "Email Marketing", href: "/marketing/email" },
  { label: "Mobile Marketing", href: "/marketing/mobile" },
  {
    label: "Performance & Database Marketing",
    href: "/marketing/performance",
  },
] as const;

export const TECHNOLOGY_SERVICE_LINKS = [
  { label: "Software Engineering", href: "/technology/software-engineering" },
  {
    label: "Custom Software Development",
    href: "/technology/custom-software-development",
  },
  {
    label: "AI Solutions & Development",
    href: "/technology/ai-solutions-development",
  },
  { label: "Data Engineering", href: "/technology/data-engineering" },
  {
    label: "Mobile App Development",
    href: "/technology/mobile-app-development",
  },
  { label: "Graphic Designing", href: "/technology/graphic-designing" },
] as const;

export const COMPANY_LINKS = [
  { label: "About Us", href: "/Company" },
  { label: "Careers", href: "/careers" },
  { label: "Our Work", href: "/work" },
  { label: "Case Studies", href: "/case-study" },
  { label: "Contact Us", href: "/Contact" },
  { label: "Get Started", href: "/getstart" },
] as const;

export const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "Cookie Policy", href: "/cookie-policy" },
] as const;
