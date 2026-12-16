export const HERO_TYPING_SERVICES = [
  "Software Engineering",
  "Web Development",
  "AI Solutions",
  "Mobile App Development",
  "Data Engineering",
  "Digital Transformation",
  "SEO & Performance Marketing",
] as const;

export const PARTNER_LOGOS = [
  { name: "IBM", src: "/assets/companies/ibm.png", alt: "IBM logo" },
  { name: "Infosys", src: "/assets/companies/Infosys.png", alt: "Infosys logo" },
  {
    name: "Cognizant",
    src: "/assets/companies/cognizant.png",
    alt: "Cognizant logo",
  },
  { name: "HCL", src: "/assets/companies/hcl.png", alt: "HCL logo" },
  { name: "Wipro", src: "/assets/companies/wipro.png", alt: "Wipro logo" },
  { name: "Accenture", src: "/assets/companies/acc.png", alt: "Accenture logo" },
  { name: "TCS", src: "/assets/companies/tcs.png", alt: "TCS logo" },
  {
    name: "Capgemini",
    src: "/assets/companies/capgemini.png",
    alt: "Capgemini logo",
  },
  {
    name: "Tech Mahindra",
    src: "/assets/companies/tech-mahindra.png",
    alt: "Tech Mahindra logo",
  },
  { name: "Mphasis", src: "/assets/companies/mphasis.png", alt: "Mphasis logo" },
  {
    name: "Microsoft",
    src: "/assets/companies/Microsoft.png",
    alt: "Microsoft logo",
  },
  { name: "AWS", src: "/assets/companies/aws.png", alt: "AWS logo" },
  { name: "HP", src: "/assets/companies/hp.png", alt: "HP logo" },
  { name: "Hitachi", src: "/assets/companies/hitachi.png", alt: "Hitachi logo" },
] as const;

export const PILLARS = [
  {
    title: "Innovation Hub",
    description: "Bold ideas engineered into production-ready platforms.",
    icon: "sparkles" as const,
  },
  {
    title: "Tech Excellence",
    description: "Clean architectures, automated QA, and reliable releases.",
    icon: "cpu" as const,
  },
  {
    title: "Collaboration",
    description: "Cross-functional teams aligned on measurable impact.",
    icon: "users" as const,
  },
  {
    title: "Growth",
    description: "Continuous mentorship, R&D, and scalable strategy.",
    icon: "trending" as const,
  },
] as const;

export const COMPANY_METRICS = [
  { value: "50+", label: "Projects Delivered" },
  { value: "12+", label: "Years of Expertise" },
  { value: "450+", label: "Talented Minds" },
  { value: "95%", label: "Client Satisfaction" },
] as const;

export const MARKETING_CARDS = [
  {
    title: "Mobile Marketing",
    description:
      "Targeted mobile campaigns that reach active users and grow app adoption.",
    cta: "Explore Mobile",
    href: "/marketing/mobile",
    icon: "smartphone" as const,
    tags: ["ASO", "Mobile Ads", "SMS"],
  },
  {
    title: "PPC Marketing",
    description:
      "Paid search and social ads tuned for qualified conversions and ROAS.",
    cta: "Explore PPC",
    href: "/marketing/ppc",
    icon: "mouse-pointer" as const,
    tags: ["Google Ads", "Meta Ads", "LinkedIn"],
  },
  {
    title: "Social Media Marketing",
    description:
      "Consistent storytelling and audience growth across LinkedIn, Instagram, and Meta.",
    cta: "Explore Social",
    href: "/marketing/social-media",
    icon: "megaphone" as const,
    tags: ["LinkedIn", "Instagram", "YouTube"],
  },
  {
    title: "Search Engine Optimization",
    description:
      "Technical SEO, commercial keyword strategy, and authority building.",
    cta: "Explore SEO",
    href: "/marketing/seo",
    icon: "search" as const,
    tags: ["Technical SEO", "Keywords", "Local SEO"],
  },
  {
    title: "Content Marketing",
    description:
      "Editorial systems, guides, and copywriting that build buyer trust.",
    cta: "Explore Content",
    href: "/marketing/content",
    icon: "file-text" as const,
    tags: ["Strategy", "Blogs", "Video"],
  },
  {
    title: "Email Marketing",
    description:
      "Automated lifecycle flows and newsletters that turn leads into clients.",
    cta: "Explore Email",
    href: "/marketing/email",
    icon: "mail" as const,
    tags: ["Automation", "Segmentation", "A/B Testing"],
  },
  {
    title: "Performance & Database Marketing",
    description:
      "Attribution modeling, customer segmentation, and ROI optimization.",
    cta: "Explore Performance",
    href: "/marketing/performance",
    icon: "database" as const,
    tags: ["CDP", "Attribution", "Analytics"],
  },
] as const;

export const TECHNOLOGY_CARDS = [
  {
    title: "Software Engineering",
    description:
      "Scalable web applications, enterprise APIs, and resilient cloud systems.",
    cta: "Discover Engineering",
    href: "/technology/software-engineering",
    icon: "code" as const,
    tags: ["React / Next.js", "APIs", "Cloud-Native"],
  },
  {
    title: "Custom Software Development",
    description:
      "Tailored internal tools, CRMs, and workflows built around your business.",
    cta: "Discover Custom Software",
    href: "/technology/custom-software-development",
    icon: "settings" as const,
    tags: ["Automation", "Custom CRM", "Platforms"],
  },
  {
    title: "Data Engineering",
    description:
      "Automated ETL/ELT pipelines, data warehousing, and real-time analytics.",
    cta: "Discover Data",
    href: "/technology/data-engineering",
    icon: "database" as const,
    tags: ["ETL / ELT", "Warehousing", "Streaming"],
  },
  {
    title: "Graphic Designing",
    description:
      "Brand identity systems, UI/UX assets, and production-ready visuals.",
    cta: "Discover Design",
    href: "/technology/graphic-designing",
    icon: "palette" as const,
    tags: ["Brand Identity", "UI/UX", "Motion"],
  },
  {
    title: "Mobile App Development",
    description:
      "Fast native iOS/Android and cross-platform mobile applications.",
    cta: "Discover Mobile Apps",
    href: "/technology/mobile-app-development",
    icon: "smartphone" as const,
    tags: ["iOS & Android", "React Native", "Flutter"],
  },
  {
    title: "AI Solutions & Development",
    description:
      "Custom ML models, workflow automation, and intelligent assistants.",
    cta: "Discover AI",
    href: "/technology/ai-solutions-development",
    icon: "brain" as const,
    tags: ["ML Models", "AI Chatbots", "NLP"],
  },
] as const;

export const TESTIMONIALS = [
  {
    quote:
      "The e-commerce platform developed for our business has increased our online sales by 200%. The intuitive interface and seamless checkout process have received praise from our customers.",
    name: "Jaspar Carmichael Jack",
    role: "Founder, Artisan",
    avatar: "/assets/Featured/Jaspar Carmichael Jack.webp",
    initials: "JC",
    isSample: false,
  },
  {
    quote:
      "I’m impressed by the responsive design and accessibility features implemented in our new site. The attention to detail and commitment to quality stood out throughout the project.",
    name: "Kashyapa Brahma",
    role: "Founder – Huura Multi Skill Academy & ALFO Events",
    avatar: "/assets/Featured/Kashiyappa.jpg",
    initials: "KB",
    isSample: false,
  },
  {
    quote:
      "Working with the team was an outstanding experience. Their innovative approach and dedication ensured our vision was brought to life seamlessly and effectively.",
    name: "Shreya Rajpal",
    role: "CEO and Cofounder, Guardrails AI",
    avatar: "/assets/Featured/Shreya Rajpal.jpg",
    initials: "SR",
    isSample: false,
  },
  {
    quote:
      "Their engineering and DevOps squad modernized our core API platform ahead of schedule, cutting page load times dramatically while maintaining 99.9% uptime.",
    name: "Arjun Mehta",
    role: "VP Engineering, FinScale Labs (Sample Card)",
    avatar: "",
    initials: "AM",
    isSample: true,
  },
  {
    quote:
      "Rebuilding our SEO architecture and paid acquisition funnels gave us predictable pipeline growth and clear attribution across every channel.",
    name: "Elena Rostova",
    role: "Growth Director, CloudPulse (Sample Card)",
    avatar: "",
    initials: "ER",
    isSample: true,
  },
  {
    quote:
      "From UX wireframes to mobile launch, PJN Technologies worked like a true product partner and delivered a fast cross-platform experience our users love.",
    name: "David Nair",
    role: "Product Lead, NexaHealth (Sample Card)",
    avatar: "",
    initials: "DN",
    isSample: true,
  },
] as const;

export const FAQS = [
  {
    question:
      "What digital transformation services does PJN Technologies provide?",
    answer:
      "PJN Technologies provides full-lifecycle digital transformation services including custom software development, enterprise AI solutions, web & mobile app development, data engineering pipelines, and performance marketing strategies tailored for global organization growth.",
  },
  {
    question: "How does custom software development benefit enterprise growth?",
    answer:
      "Custom technology solutions are engineered specifically around your company's operational workflows. By replacing fragmented tools with secure, cloud-scalable architectures, PJN Technologies helps businesses streamline operations and achieve higher long-term return on investment.",
  },
  {
    question:
      "What modern technologies and AI frameworks do your teams specialize in?",
    answer:
      "Our engineering experts build scalable digital solutions using modern technology stacks including Node.js, Python, React, Next.js, Cloud Services (AWS, Vercel), Data Engineering ETL tools, and specialized AI frameworks like TensorFlow and PyTorch for machine learning integration.",
  },
  {
    question:
      "How do your digital marketing and SEO services drive measurable results?",
    answer:
      "We focus strictly on ROI and performance metrics. Our search engine optimization (SEO), PPC ad management, and content marketing services are structured around conversion rate optimization, keyword visibility, and high-quality audience acquisition.",
  },
  {
    question: "How do we get started with PJN Technologies?",
    answer:
      "Initiating a project with PJN Technologies is straightforward. Reach out via our Contact or Get Started page. Our strategic consultants will conduct an architectural evaluation and provide a clear roadmap and project timeline.",
  },
] as const;
