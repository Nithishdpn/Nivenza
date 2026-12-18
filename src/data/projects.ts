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
  featured?: boolean;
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
    id: 4,
    slug: "pet-and-co",
    title: "Pet & Co",
    category: "E-commerce",
    technology: "Next.js",
    year: "2025",
    description:
      "Premium pet care products and accessories for happy pets, featuring curated collections and smooth online shopping.",
    image: "/assets/work_img/petnco.png",
    url: "https://www.petandco.in/",
    caseStudy: {
      overview:
        "Pet & Co is an online pet care storefront offering curated nutrition, grooming, and lifestyle accessories for pets.",
      challenge:
        "Delivering a fast, mobile-first shopping experience with clear product discovery across pet categories.",
      solution:
        "Built a responsive e-commerce web application with intuitive category navigation, rich product cards, and streamlined checkout.",
      technologies: ["Next.js", "React", "Tailwind CSS"],
      results: [
        "Streamlined product discovery across pet care categories",
        "Responsive mobile and desktop storefront experience",
        "Fast page loads and clean visual merchandising",
      ],
      duration: "4 weeks",
      teamSize: "2 developers",
      client: "Pet & Co",
    },
  },
  {
    id: 5,
    slug: "deepus-fashion",
    title: "Deepu's Fashion",
    category: "Retail / Fashion",
    technology: "Next.js",
    year: "2025",
    description:
      "Premium kidswear collection showcasing vibrant styles, seasonal arrivals, and effortless browsing.",
    image: "/assets/work_img/deepus.png",
    url: "https://deepus-fashion-chi.vercel.app/",
    caseStudy: {
      overview:
        "Deepu's Fashion is a dedicated kidswear showcase designed to highlight quality fabrics and modern designs.",
      challenge:
        "Creating a playful yet refined digital catalog that lets parents browse collections effortlessly.",
      solution:
        "Developed a responsive catalog site with structured collection views and fast image rendering.",
      technologies: ["Next.js", "React", "Tailwind CSS"],
      results: [
        "Clean visual showcase for kidswear collections",
        "Mobile-friendly browsing experience",
        "Fast static-optimized delivery on Vercel",
      ],
      duration: "3 weeks",
      teamSize: "2 developers",
      client: "Deepu's Fashion",
    },
  },
  {
    id: 6,
    slug: "sanathana-parampara",
    title: "Sanathana Parampara",
    category: "Food & Heritage",
    technology: "Next.js",
    year: "2025",
    description:
      "Authentic taste of tradition — handpicked for quality and purity, bringing heritage food products online.",
    image: "/assets/work_img/sanatana.png",
    url: "https://sanatana-paramara-final-ma9b.vercel.app/",
    caseStudy: {
      overview:
        "Sanathana Parampara celebrates traditional, pure food products crafted with authentic recipes.",
      challenge:
        "Communicating heritage, purity, and product quality through a modern digital storefront.",
      solution:
        "Designed and built a warm, editorial product showcase highlighting ingredients, tradition, and easy ordering.",
      technologies: ["Next.js", "React", "Tailwind CSS"],
      results: [
        "Elevated brand storytelling for traditional products",
        "Clear product presentation across devices",
        "Fast, reliable hosting on Vercel",
      ],
      duration: "3 weeks",
      teamSize: "2 developers",
      client: "Sanathana Parampara",
    },
  },
  {
    id: 7,
    slug: "avira-udupu",
    title: "Avira Udupu",
    category: "Fashion / Apparel",
    technology: "Next.js",
    year: "2025",
    description:
      "Sleek and sophisticated sarees designed for the modern professional woman.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQv5bEJfTePSInbcCKTK3Ol6g-e1K-TUdr3CQ&s",
    url: "https://avira-udupu.vercel.app/",
    caseStudy: {
      overview:
        "Avira Udupu offers contemporary, work-ready sarees tailored for modern professionals.",
      challenge:
        "Balancing traditional saree elegance with a crisp, contemporary brand aesthetic.",
      solution:
        "Built a clean, responsive showcase highlighting signature drapes, fabric details, and effortless inquiry.",
      technologies: ["Next.js", "React", "Tailwind CSS"],
      results: [
        "Modern digital presence for professional ethnic wear",
        "Responsive layout across mobile and desktop",
        "Fast, lightweight web experience",
      ],
      duration: "2 weeks",
      teamSize: "2 developers",
      client: "Avira Udupu",
    },
  },
  {
    id: 8,
    slug: "century-kindle",
    title: "Century Kindle",
    category: "Real Estate",
    technology: "Next.js",
    year: "2025",
    description:
      "Modern living redefined — premium residential spaces built for the future.",
    image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800",
    url: "https://centurykindle.vercel.app/century",
    caseStudy: {
      overview:
        "Century Kindle presents contemporary residential living with architectural clarity and lifestyle amenities.",
      challenge:
        "Showcasing floor plans, amenities, and location advantages in an engaging digital experience.",
      solution:
        "Created a structured property showcase with clear visual hierarchy and lead capture.",
      technologies: ["Next.js", "React", "Tailwind CSS"],
      results: [
        "Streamlined property inquiry flow",
        "High-contrast presentation of residential features",
        "Responsive experience for prospective buyers",
      ],
      duration: "3 weeks",
      teamSize: "2 developers",
      client: "Century Kindle",
    },
  },
  {
    id: 9,
    slug: "brr-north-excellency",
    title: "BRR North Excellency",
    category: "Real Estate",
    technology: "Next.js",
    year: "2025",
    description: "Premium properties in North Bangalore.",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800",
    url: "https://brrnorthexcellency.in/",
    caseStudy: {
      overview:
        "BRR North Excellency highlights residential developments in North Bangalore's growth corridor.",
      challenge:
        "Providing prospective buyers with clear project highlights, connectivity details, and quick contact.",
      solution:
        "Built a fast, mobile-ready real estate landing platform with clear project specifications.",
      technologies: ["Next.js", "React", "Tailwind CSS"],
      results: [
        "Improved buyer inquiry accessibility",
        "Clear presentation of North Bangalore property highlights",
        "Optimized performance on mobile networks",
      ],
      duration: "2 weeks",
      teamSize: "2 developers",
      client: "BRR North Excellency",
    },
  },
  {
    id: 10,
    slug: "student-management-system",
    title: "Student Management System",
    category: "EdTech / SaaS",
    technology: "Web App",
    year: "2025",
    description:
      "Streamlined academic operations and student data management platform.",
    image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800",
    url: "#",
    caseStudy: {
      overview:
        "A centralized academic operations platform built to manage student records, attendance, and administrative workflows.",
      challenge:
        "Replacing fragmented spreadsheets with a unified, role-friendly student data system.",
      solution:
        "Engineered an internal web application for structured student profiles, academic tracking, and reporting.",
      technologies: ["React", "TypeScript", "Node.js"],
      results: [
        "Centralized student records and academic tracking",
        "Reduced manual administrative overhead",
        "Consistent data validation across workflows",
      ],
      duration: "6 weeks",
      teamSize: "3 developers",
      client: "Educational Institution",
    },
  },
  {
    id: 11,
    slug: "tlg-infotech",
    title: "TLG Infotech",
    category: "IT Services",
    technology: "Web Platform",
    year: "2025",
    description:
      "IT solutions and technology services for modern businesses.",
    image:
      "https://media.licdn.com/dms/image/v2/D560BAQGnrkA-z5xIAw/company-logo_200_200/B56ZX6ivPkGQAM-/0/1743665165767?e=2147483647&v=beta&t=s8Phfpx2BDwBVltT4ioXMCz1oRhpF6yw60q86jmW8QE",
    url: "https://tlg.net.in/",
    caseStudy: {
      overview:
        "TLG Infotech delivers enterprise IT consulting, infrastructure, and technology services.",
      challenge:
        "Presenting diverse IT service lines clearly for enterprise decision-makers.",
      solution:
        "Developed a clean corporate web presence highlighting core IT capabilities and contact channels.",
      technologies: ["React", "Next.js", "Tailwind CSS"],
      results: [
        "Clear service positioning for enterprise clients",
        "Responsive corporate web presence",
        "Fast, accessible navigation",
      ],
      duration: "3 weeks",
      teamSize: "2 developers",
      client: "TLG Infotech",
    },
  },
  {
    id: 12,
    slug: "gol-infotech",
    title: "Gol Infotech",
    category: "Software & Digital",
    technology: "Next.js",
    year: "2025",
    description:
      "Innovative software and digital solutions for growing enterprises.",
    image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800",
    url: "https://gol-mq1u.vercel.app/",
    caseStudy: {
      overview:
        "Gol Infotech provides custom software engineering and digital transformation services for scaling businesses.",
      challenge:
        "Communicating technical depth and delivery reliability in a modern, approachable format.",
      solution:
        "Built a responsive company platform showcasing software capabilities and client engagement paths.",
      technologies: ["Next.js", "React", "Tailwind CSS"],
      results: [
        "Modern digital identity for software services",
        "Clear capability overview across devices",
        "Deployed with fast edge caching on Vercel",
      ],
      duration: "3 weeks",
      teamSize: "2 developers",
      client: "Gol Infotech",
    },
  },
  {
    id: 13,
    slug: "samkar-trust",
    title: "Samkar Trust",
    category: "Non-Profit",
    technology: "Next.js",
    year: "2025",
    description:
      "Empowering communities through education, health and social welfare.",
    image: "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=800",
    url: "https://samskar-trust-wus5.vercel.app/",
    caseStudy: {
      overview:
        "Samkar Trust is a community-focused organization driving education, healthcare, and welfare initiatives.",
      challenge:
        "Creating an accessible platform to share community programs and connect with supporters.",
      solution:
        "Developed a clear, empathetic web presence highlighting initiatives, impact stories, and outreach.",
      technologies: ["Next.js", "React", "Tailwind CSS"],
      results: [
        "Accessible presentation of community programs",
        "Simplified outreach for volunteers and donors",
        "Responsive across mobile and desktop",
      ],
      duration: "2 weeks",
      teamSize: "2 developers",
      client: "Samkar Trust",
    },
  },
  {
    id: 14,
    slug: "medicore-os",
    title: "Medicore.OS",
    category: "Healthcare / SaaS",
    technology: "Next.js",
    year: "2025",
    description:
      "Smart hospital and clinic management operating system.",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800",
    url: "https://medicore-os-i7xo.vercel.app/",
    featured: true,
    caseStudy: {
      overview:
        "Medicore.OS is a modern healthcare operating system designed to unify clinic workflows, patient scheduling, and operational visibility.",
      challenge:
        "Simplifying complex clinical administration into a fast, intuitive web interface.",
      solution:
        "Built a modular healthcare SaaS interface with clean dashboards, appointment flows, and responsive layouts.",
      technologies: ["Next.js", "React", "Tailwind CSS"],
      results: [
        "Unified clinic and patient workflow interface",
        "Clean, low-friction UI for healthcare staff",
        "Fast, responsive web deployment",
      ],
      duration: "5 weeks",
      teamSize: "3 developers",
      client: "Medicore.OS",
    },
  },
  {
    id: 15,
    slug: "rodricks",
    title: "Rodricks",
    category: "Hospitality / Food",
    technology: "Next.js",
    year: "2025",
    description:
      "A culinary experience crafted with passion and premium ingredients.",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800",
    url: "https://roadricks-project4.vercel.app/",
    caseStudy: {
      overview:
        "Rodricks is a culinary brand focused on crafted dishes, quality ingredients, and memorable dining experiences.",
      challenge:
        "Translating culinary craftsmanship into an appetizing, fast-loading digital presence.",
      solution:
        "Designed a visual-first website featuring menu highlights, brand story, and reservation/contact paths.",
      technologies: ["Next.js", "React", "Tailwind CSS"],
      results: [
        "Engaging visual presentation of culinary offerings",
        "Mobile-ready browsing for diners",
        "Fast static asset delivery",
      ],
      duration: "2 weeks",
      teamSize: "2 developers",
      client: "Rodricks",
    },
  },
  {
    id: 16,
    slug: "finance-management-system",
    title: "Finance Management System",
    category: "FinTech / SaaS",
    technology: "Next.js",
    year: "2025",
    description:
      "End-to-end financial tracking, reporting and budgeting platform.",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800",
    url: "https://finance-management-brown-six.vercel.app/",
    caseStudy: {
      overview:
        "A web-based finance management platform built for tracking expenses, budgets, and financial reports.",
      challenge:
        "Presenting dense financial metrics in a clear, scannable interface.",
      solution:
        "Implemented structured financial views, summary cards, and responsive reporting layouts.",
      technologies: ["Next.js", "React", "Tailwind CSS"],
      results: [
        "Clear visibility into budgets and financial tracking",
        "Responsive dashboard layout across devices",
        "Fast client-side navigation",
      ],
      duration: "4 weeks",
      teamSize: "2 developers",
      client: "Finance Management System",
    },
  },
  {
    id: 17,
    slug: "karate-academy",
    title: "Karate Academy",
    category: "Sports & Training",
    technology: "Next.js",
    year: "2025",
    description:
      "Discipline, strength and skill — professional martial arts training hub.",
    image: "https://images.unsplash.com/photo-1555597673-b21d5c935865?w=800",
    url: "https://karate-academy-two.vercel.app/",
    caseStudy: {
      overview:
        "Karate Academy is a martial arts training hub offering structured programs for discipline, fitness, and skill development.",
      challenge:
        "Showcasing training programs, schedules, and enrollment information clearly for students and parents.",
      solution:
        "Built a dynamic, high-energy website with program breakdowns and easy inquiry.",
      technologies: ["Next.js", "React", "Tailwind CSS"],
      results: [
        "Clear presentation of martial arts programs",
        "Mobile-friendly enrollment and contact flow",
        "Fast, reliable hosting on Vercel",
      ],
      duration: "2 weeks",
      teamSize: "2 developers",
      client: "Karate Academy",
    },
  },
  {
    id: 18,
    slug: "snas-fashion-studio",
    title: "SNAS Fashion Studio",
    category: "Photography / Fashion",
    technology: "Next.js",
    year: "2025",
    description:
      "Fashion photography that captures style and elegance.",
    image: "/assets/work_img/SNAS.png",
    url: "https://photo-studio2.vercel.app/",
    caseStudy: {
      overview:
        "SNAS Fashion Studio specializes in editorial and commercial fashion photography.",
      challenge:
        "Showcasing high-impact photography while keeping page loads fast.",
      solution:
        "Built a sleek portfolio gallery with editorial typography and responsive image grids.",
      technologies: ["Next.js", "React", "Tailwind CSS"],
      results: [
        "High-contrast editorial showcase for fashion shoots",
        "Responsive gallery across screen sizes",
        "Streamlined client booking inquiries",
      ],
      duration: "2 weeks",
      teamSize: "2 developers",
      client: "SNAS Fashion Studio",
    },
  },
  {
    id: 19,
    slug: "photozone",
    title: "PHOTOZONE",
    category: "Photography",
    technology: "Next.js",
    year: "2025",
    description:
      "Wedding and portrait photography with timeless memories.",
    image: "/assets/work_img/photozone.png",
    url: "https://photo-studio-three.vercel.app/",
    caseStudy: {
      overview:
        "PHOTOZONE captures weddings, portraits, and milestone celebrations with timeless visual storytelling.",
      challenge:
        "Creating a warm, gallery-focused website that highlights emotional storytelling.",
      solution:
        "Developed a responsive photography showcase with curated galleries and booking inquiry.",
      technologies: ["Next.js", "React", "Tailwind CSS"],
      results: [
        "Curated portfolio presentation for wedding & portrait work",
        "Smooth mobile browsing for couples and families",
        "Fast image loading on Vercel",
      ],
      duration: "2 weeks",
      teamSize: "2 developers",
      client: "PHOTOZONE",
    },
  },
  {
    id: 20,
    slug: "emirates-jewelry",
    title: "Emirates",
    category: "Luxury Jewelry",
    technology: "Next.js",
    year: "2025",
    description:
      "Luxury diamonds and premium gold collections.",
    image: "/assets/work_img/emirates.jpeg",
    url: "https://emirates-k51w.vercel.app/",
    caseStudy: {
      overview:
        "Emirates showcases fine diamond and gold jewelry collections crafted for luxury buyers.",
      challenge:
        "Conveying luxury craftsmanship and trust through clean visual design.",
      solution:
        "Built a refined showcase with rich product imagery, collection highlights, and inquiry support.",
      technologies: ["Next.js", "React", "Tailwind CSS"],
      results: [
        "Premium visual presentation for gold and diamond collections",
        "Responsive showcase across mobile and desktop",
        "Fast, reliable deployment",
      ],
      duration: "3 weeks",
      teamSize: "2 developers",
      client: "Emirates",
    },
  },
  {
    id: 21,
    slug: "abc-construction",
    title: "ABC Construction",
    category: "Construction",
    technology: "Next.js",
    year: "2025",
    description:
      "Building quality spaces for a better future.",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800",
    url: "https://builders-rho.vercel.app/",
    caseStudy: {
      overview:
        "ABC Construction delivers residential and commercial building projects with a focus on structural quality.",
      challenge:
        "Presenting completed projects and engineering capabilities to prospective clients.",
      solution:
        "Created a structured corporate website with project highlights and direct consultation paths.",
      technologies: ["Next.js", "React", "Tailwind CSS"],
      results: [
        "Clear showcase of construction services",
        "Mobile-ready access for project inquiries",
        "Fast, modern web presence",
      ],
      duration: "2 weeks",
      teamSize: "2 developers",
      client: "ABC Construction",
    },
  },
  {
    id: 22,
    slug: "builderz",
    title: "BuilderZ",
    category: "Construction",
    technology: "Next.js",
    year: "2025",
    description:
      "Modern construction solutions with expert craftsmanship.",
    image: "/assets/work_img/builderz.png",
    url: "https://builderz-ten.vercel.app/",
    caseStudy: {
      overview:
        "BuilderZ provides modern construction and architectural execution backed by experienced teams.",
      challenge:
        "Differentiating modern construction services with a clean, trustworthy digital presence.",
      solution:
        "Built a responsive showcase featuring services, craftsmanship highlights, and contact forms.",
      technologies: ["Next.js", "React", "Tailwind CSS"],
      results: [
        "Modernized brand presence for construction services",
        "Responsive layout across devices",
        "Streamlined project inquiry flow",
      ],
      duration: "2 weeks",
      teamSize: "2 developers",
      client: "BuilderZ",
    },
  },
  {
    id: 23,
    slug: "balaji-r-north-bangalore",
    title: "Balaji R North Bangalore",
    category: "Real Estate",
    technology: "Next.js",
    year: "2025",
    description:
      "Premium properties in North Bangalore.",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800",
    url: "https://balaji-r-north-bangalore.vercel.app/",
    caseStudy: {
      overview:
        "Balaji R North Bangalore showcases residential investment opportunities in North Bangalore.",
      challenge:
        "Highlighting property value and location advantages clearly for homebuyers.",
      solution:
        "Developed a clean property landing page with structured highlights and inquiry options.",
      technologies: ["Next.js", "React", "Tailwind CSS"],
      results: [
        "Clear property presentation for North Bangalore buyers",
        "Fast mobile loading",
        "Direct lead capture",
      ],
      duration: "2 weeks",
      teamSize: "2 developers",
      client: "Balaji R North Bangalore",
    },
  },
  {
    id: 24,
    slug: "du-connectivity",
    title: "DU",
    category: "Telecom & Digital",
    technology: "Next.js",
    year: "2025",
    description:
      "High-speed internet and digital connectivity solutions.",
    image:
      "https://likecard-space.fra1.cdn.digitaloceanspaces.com/products/689ad6babdc99_1754977978.webp",
    url: "https://du-project-finalised.vercel.app/",
    caseStudy: {
      overview:
        "DU digital showcase presenting high-speed broadband and connectivity plans.",
      challenge:
        "Presenting telecom plans and digital services in a crisp, easy-to-compare layout.",
      solution:
        "Built a responsive plan and service showcase with clear pricing and call-to-action flows.",
      technologies: ["Next.js", "React", "Tailwind CSS"],
      results: [
        "Clear comparison of connectivity plans",
        "Responsive across mobile and desktop",
        "Fast page loads",
      ],
      duration: "2 weeks",
      teamSize: "2 developers",
      client: "DU",
    },
  },
  {
    id: 25,
    slug: "pet-shop",
    title: "Pet Shop",
    category: "E-commerce",
    technology: "Next.js",
    year: "2025",
    description:
      "Everything your pets need, all in one place.",
    image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=800",
    url: "https://petshop-nine-dusky.vercel.app/",
    caseStudy: {
      overview:
        "Pet Shop is a one-stop online store for pet food, toys, and everyday essentials.",
      challenge:
        "Organizing diverse pet supplies into an approachable, fast storefront.",
      solution:
        "Created a clean e-commerce interface with category browsing and responsive product cards.",
      technologies: ["Next.js", "React", "Tailwind CSS"],
      results: [
        "Simple, unified shopping experience for pet owners",
        "Responsive storefront across devices",
        "Fast edge-hosted delivery",
      ],
      duration: "3 weeks",
      teamSize: "2 developers",
      client: "Pet Shop",
    },
  },
  {
    id: 26,
    slug: "tgv-worldwide",
    title: "TGV",
    category: "Travel & Tourism",
    technology: "Web Platform",
    year: "2025",
    description:
      "Travel is not about visiting places; it's about the stories you bring back.",
    image: "/assets/work_img/TGV.jpg",
    url: "https://www.tgvworldwide.com/",
    caseStudy: {
      overview:
        "TGV Worldwide curates memorable travel experiences and global itineraries for modern travelers.",
      challenge:
        "Inspiring travelers through storytelling while making destination discovery effortless.",
      solution:
        "Built a visual-rich travel platform highlighting curated journeys and inquiry channels.",
      technologies: ["Next.js", "React", "Tailwind CSS"],
      results: [
        "Inspiring presentation of global travel experiences",
        "Responsive design for travelers on mobile",
        "Streamlined itinerary inquiries",
      ],
      duration: "4 weeks",
      teamSize: "2 developers",
      client: "TGV Worldwide",
    },
  },
  {
    id: 27,
    slug: "crm-platform",
    title: "CRM",
    category: "Enterprise SaaS",
    technology: "Next.js",
    year: "2025",
    description:
      "Automates daily sales, marketing, and service tasks.",
    image: "/assets/work_img/CRM.jpeg",
    url: "https://tlg-gol.vercel.app/",
    featured: true,
    caseStudy: {
      overview:
        "A unified CRM platform engineered to automate daily sales pipelines, marketing follow-ups, and customer service workflows.",
      challenge:
        "Consolidating lead tracking, communication, and task automation into one responsive interface.",
      solution:
        "Developed a modular CRM web application with pipeline views, automated task tracking, and clean analytics.",
      technologies: ["Next.js", "React", "Tailwind CSS"],
      results: [
        "Automated daily sales and marketing follow-ups",
        "Centralized customer pipeline visibility",
        "Responsive SaaS interface across devices",
      ],
      duration: "6 weeks",
      teamSize: "3 developers",
      client: "Enterprise Client",
    },
  },
  {
    id: 28,
    slug: "herbomeal-d",
    title: "Herbomeal-D",
    category: "Health & Nutrition",
    technology: "Web Platform",
    year: "2025",
    description:
      "Foods That Work Like Medicine.",
    image: "/assets/work_img/Product.png",
    url: "https://www.herbomeal-d.com/",
    caseStudy: {
      overview:
        "Herbomeal-D offers functional nutrition products formulated to support everyday health and wellness.",
      challenge:
        "Educating customers on nutritional benefits while providing a clean product showcase.",
      solution:
        "Built a product-focused web platform highlighting ingredients, health benefits, and ordering.",
      technologies: ["Next.js", "React", "Tailwind CSS"],
      results: [
        "Clear communication of functional nutrition benefits",
        "Responsive product showcase",
        "Fast, accessible web experience",
      ],
      duration: "3 weeks",
      teamSize: "2 developers",
      client: "Herbomeal-D",
    },
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = PROJECTS.filter((p) =>
  [1, 2, 14, 27].includes(p.id)
);

export function getProjectById(idParam?: string | string[] | null): ProjectItem {
  const numericId = Number(Array.isArray(idParam) ? idParam[0] : idParam);
  return PROJECTS.find((p) => p.id === numericId) ?? PROJECTS[0];
}

export function getProjectBySlug(slug: string): ProjectItem | null {
  return PROJECTS.find((project) => project.slug === slug) ?? null;
}
