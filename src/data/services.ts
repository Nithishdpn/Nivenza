export type ServiceCategory = "marketing" | "technology";

export interface ServiceOffering {
  title: string;
  description: string;
  tags?: string[];
}

export interface ServiceStat {
  value: string;
  label: string;
  description?: string;
}

export interface ServiceTrend {
  title: string;
  description: string;
}

export interface ServiceBenchmark {
  label: string;
  value: string;
}

export interface ServiceProcessStep {
  title: string;
  description: string;
}

export interface ServiceCaseStudy {
  sectionTitle: string;
  sectionSummary: string;
  headline: string;
  problem: string;
  steps: string[];
  results: { value: string; label: string }[];
}

export interface ServicePageData {
  slug: string;
  category: ServiceCategory;
  name: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  serviceType: string;
  heroSummary: string;
  offeringsTitle: string;
  offeringsSubtitle: string;
  offerings: ServiceOffering[];
  impactTitle: string;
  impactSubtitle: string;
  impactStats: ServiceStat[];
  trendsTitle: string;
  trends: ServiceTrend[];
  benchmarksTitle: string;
  benchmarksSubtitle: string;
  benchmarks: ServiceBenchmark[];
  processTitle: string;
  processSubtitle: string;
  processSteps: ServiceProcessStep[];
  caseStudy: ServiceCaseStudy;
  ctaTitle: string;
  ctaDescription: string;
  ctaButtonText: string;
}

export const MARKETING_SERVICES: Record<string, ServicePageData> = {
  seo: {
    slug: "seo",
    category: "marketing",
    name: "Search Engine Optimization",
    seoTitle: "SEO Services - PJN Technologies | Search Engine Optimization Solutions",
    seoDescription:
      "Boost your organic search rankings and qualified traffic with PJN Technologies's technical SEO, keyword research, content SEO, and analytics services.",
    keywords: [
      "SEO services",
      "search engine optimization",
      "technical SEO",
      "local SEO",
      "keyword research",
      "link building",
    ],
    serviceType: "Search Engine Optimization",
    heroSummary:
      "Multi-channel performance marketing with continuous optimization. Dominate search results and drive organic traffic with our comprehensive SEO strategies.",
    offeringsTitle: "Our SEO Services",
    offeringsSubtitle:
      "Comprehensive search engine optimization strategies designed to improve your visibility and drive qualified traffic.",
    offerings: [
      {
        title: "Technical SEO",
        description:
          "Website optimization including site speed, mobile responsiveness, crawlability, and technical infrastructure improvements.",
      },
      {
        title: "Keyword Research",
        description:
          "Comprehensive keyword analysis and strategy development to target high-value search terms with commercial intent.",
      },
      {
        title: "Content SEO",
        description:
          "On-page optimization including title tags, meta descriptions, header structure, and content optimization for search engines.",
      },
      {
        title: "Link Building",
        description:
          "Strategic link acquisition campaigns to build high-quality backlinks and improve domain authority and search rankings.",
      },
      {
        title: "Local SEO",
        description:
          "Local search optimization including Google Business Profile, local citations, and location-based keyword targeting.",
      },
      {
        title: "SEO Analytics",
        description:
          "Comprehensive tracking and reporting with Google Analytics, Search Console, and custom dashboards for performance monitoring.",
      },
    ],
    impactTitle: "SEO Impact by the Numbers",
    impactSubtitle:
      "The power of search engine optimization in driving organic traffic and business growth.",
    impactStats: [
      {
        value: "93%",
        label: "Online Experiences",
        description:
          "Start with a search engine, making SEO essential for business visibility.",
      },
      {
        value: "75%",
        label: "Click on Organic Results",
        description:
          "Users click on organic search results rather than paid advertisements.",
      },
      {
        value: "92%",
        label: "Search Usage",
        description:
          "Of online experiences begin with a search engine, making SEO essential for business visibility.",
      },
      {
        value: "300%",
        label: "Traffic Increase",
        description:
          "Average organic traffic growth for businesses with proper SEO strategies.",
      },
    ],
    trendsTitle: "SEO Trends & Priorities",
    trends: [
      {
        title: "Core Web Vitals Focus",
        description:
          "Search engines prioritize fast, stable user experience metrics in rankings.",
      },
      {
        title: "E-E-A-T Enhancement",
        description:
          "Experience, Expertise, Authoritativeness, and Trustworthiness remain crucial ranking signals.",
      },
      {
        title: "Structured Data & Semantic SEO",
        description:
          "Clean schema markup helps search engines understand entities, services, and answers.",
      },
      {
        title: "Voice & Conversational Search",
        description:
          "Optimizing for natural-language queries and concise featured answers.",
      },
    ],
    benchmarksTitle: "SEO Ranking Factors",
    benchmarksSubtitle:
      "Relative importance of core SEO ranking signals in search visibility.",
    benchmarks: [
      { label: "Content Quality", value: "25%" },
      { label: "Backlinks", value: "20%" },
      { label: "Technical SEO", value: "15%" },
      { label: "User Experience", value: "15%" },
      { label: "Other Factors", value: "25%" },
    ],
    processTitle: "Our SEO Process",
    processSubtitle:
      "A systematic approach to improving your search engine visibility and organic traffic.",
    processSteps: [
      {
        title: "Audit & Research",
        description:
          "Comprehensive SEO audit and keyword research to identify opportunities and develop a strategic roadmap.",
      },
      {
        title: "Technical Optimization",
        description:
          "Implement technical SEO improvements including site speed, mobile optimization, and crawlability enhancements.",
      },
      {
        title: "Content Strategy",
        description:
          "Develop and optimize content strategy with keyword-focused content creation and on-page optimization.",
      },
      {
        title: "Monitor & Scale",
        description:
          "Continuous monitoring, reporting, and optimization to maintain and improve search rankings over time.",
      },
    ],
    caseStudy: {
      sectionTitle: "SEO Success Story",
      sectionSummary:
        "How we helped a healthcare company increase organic traffic by 450% and achieve top 3 rankings for 85% of target keywords.",
      headline: "Healthcare Practice SEO Transformation",
      problem:
        "A medical practice was struggling to attract new patients online. They had a basic website but were invisible in search results, losing potential patients to competitors with stronger digital visibility.",
      steps: [
        "Conducted comprehensive technical SEO audit and site optimization",
        "Developed local SEO strategy with Google Business Profile optimization",
        "Created high-quality medical content targeting patient search queries",
        "Built authoritative backlinks from medical directories and publications",
      ],
      results: [
        { value: "450%", label: "Increase in Organic Traffic" },
        { value: "85%", label: "Top 3 Rankings for Target Keywords" },
        { value: "200%", label: "Increase in New Patient Inquiries" },
      ],
    },
    ctaTitle: "Ready to Dominate Search Results?",
    ctaDescription:
      "Let's discuss how we can help you improve your search engine visibility and drive more qualified organic traffic to your website.",
    ctaButtonText: "Start Your SEO Strategy",
  },
  ppc: {
    slug: "ppc",
    category: "marketing",
    name: "PPC Marketing",
    seoTitle: "PPC Marketing Services - PJN Technologies | Pay-Per-Click Advertising",
    seoDescription:
      "Maximize your ROI with PJN Technologies's strategic pay-per-click advertising campaigns across Google Ads, Meta Ads, and LinkedIn Ads.",
    keywords: [
      "PPC marketing",
      "Google Ads management",
      "paid search",
      "Meta Ads",
      "LinkedIn Ads",
      "ROAS optimization",
    ],
    serviceType: "PPC Marketing",
    heroSummary:
      "Maximize your ROI with strategic pay-per-click advertising campaigns engineered for qualified traffic and measurable conversions.",
    offeringsTitle: "Our PPC Marketing Services",
    offeringsSubtitle:
      "Strategic paid advertising campaigns designed to drive qualified traffic and maximize conversions.",
    offerings: [
      {
        title: "Google Ads Management",
        description:
          "Comprehensive Google Ads campaigns including Search, Display, Shopping, and YouTube advertising with advanced targeting and optimization.",
        tags: ["Search Network", "Shopping", "Performance Max"],
      },
      {
        title: "Facebook & Instagram Ads",
        description:
          "Targeted social media advertising campaigns on Facebook and Instagram with advanced audience segmentation and creative optimization.",
        tags: ["Feeds & Reels", "Lookalike Audiences"],
      },
      {
        title: "LinkedIn Advertising",
        description:
          "B2B focused LinkedIn campaigns for lead generation, brand awareness, and professional networking with precise targeting options.",
        tags: ["Sponsored Content", "Lead Gen Forms"],
      },
      {
        title: "Campaign Optimization",
        description:
          "Continuous monitoring and optimization of ad performance, bid strategies, and budget allocation for maximum ROI.",
      },
      {
        title: "Audience Targeting",
        description:
          "Advanced audience research and targeting strategies including lookalike audiences, custom audiences, and demographic targeting.",
      },
      {
        title: "Performance Analytics",
        description:
          "Detailed reporting and analytics with conversion tracking, attribution modeling, and performance insights for data-driven decisions.",
      },
    ],
    impactTitle: "PPC Campaign Channels",
    impactSubtitle:
      "Full-funnel paid acquisition tailored to search intent and buyer stage.",
    impactStats: [
      {
        value: "3.17%",
        label: "Average CTR",
        description: "Targeted ad copy aligned with high-intent queries.",
      },
      {
        value: "2.35%",
        label: "Conversion Rate",
        description: "Landing page optimization matched to ad messaging.",
      },
      {
        value: "-35%",
        label: "Cost Per Click",
        description: "Quality Score and bid architecture refinement.",
      },
      {
        value: "4.2:1",
        label: "Target ROAS",
        description: "Return on ad spend tracked via conversion attribution.",
      },
    ],
    trendsTitle: "PPC Campaign Types",
    trends: [
      {
        title: "Search Campaigns",
        description:
          "Target users actively searching for your products or services with high-intent text ads.",
      },
      {
        title: "Display Campaigns",
        description:
          "Build awareness and retarget visitors across millions of publisher websites.",
      },
      {
        title: "Shopping Campaigns",
        description:
          "Showcase products with rich visual listings including pricing and reviews.",
      },
      {
        title: "Video Campaigns",
        description:
          "Engage audiences with compelling video storytelling on YouTube and partner placements.",
      },
    ],
    benchmarksTitle: "PPC Performance Benchmarks",
    benchmarksSubtitle:
      "Key performance indicators tracked across managed advertising accounts.",
    benchmarks: [
      { label: "Average CTR", value: "3.17%" },
      { label: "Conversion Rate", value: "2.35%" },
      { label: "Cost Per Click Reduction", value: "-35%" },
      { label: "Return on Ad Spend", value: "4.2:1" },
    ],
    processTitle: "Our PPC Marketing Process",
    processSubtitle:
      "A systematic approach to PPC success and long-term growth.",
    processSteps: [
      {
        title: "Research",
        description:
          "Comprehensive keyword research, competitor analysis, and audience identification to build effective campaign foundations.",
      },
      {
        title: "Strategy",
        description:
          "Develop targeted campaign strategies with optimized ad copy, landing pages, and budget allocation across platforms.",
      },
      {
        title: "Launch",
        description:
          "Execute campaigns with A/B testing, bid optimization, and real-time monitoring for immediate performance insights.",
      },
      {
        title: "Scale",
        description:
          "Continuous optimization and scaling of successful campaigns while maintaining cost efficiency and conversion quality.",
      },
    ],
    caseStudy: {
      sectionTitle: "PPC Success Story",
      sectionSummary:
        "How we helped a SaaS company achieve a 400% ROI increase in 4 months.",
      headline: "SaaS Lead Generation Campaign",
      problem:
        "A B2B software company was struggling with high customer acquisition costs and low-quality leads from their existing PPC campaigns. They needed a strategic overhaul to improve lead quality and reduce costs.",
      steps: [
        "Restructured campaign architecture for tighter keyword-to-ad alignment",
        "Implemented advanced audience targeting and negative keyword exclusions",
        "Created compelling ad copy with clear B2B value propositions",
        "Optimized dedicated landing pages for higher conversion rates",
      ],
      results: [
        { value: "400%", label: "Increase in ROI" },
        { value: "65%", label: "Reduction in Cost Per Lead" },
        { value: "180%", label: "Increase in Lead Quality Score" },
      ],
    },
    ctaTitle: "Ready to Maximize Your PPC ROI?",
    ctaDescription:
      "Let's discuss how we can help you create high-performing PPC campaigns that drive qualified traffic and deliver measurable results.",
    ctaButtonText: "Start Your PPC Campaign",
  },
  "social-media": {
    slug: "social-media",
    category: "marketing",
    name: "Social Media Marketing",
    seoTitle:
      "Social Media Marketing Services - PJN Technologies | Multi-Channel Performance Marketing",
    seoDescription:
      "Transform your social media presence with PJN Technologies across LinkedIn, Instagram, Facebook, YouTube, and X/Twitter.",
    keywords: [
      "social media marketing",
      "Instagram marketing",
      "LinkedIn marketing",
      "Facebook marketing",
      "social strategy",
    ],
    serviceType: "Social Media Marketing",
    heroSummary:
      "Multi-channel performance marketing with continuous optimization. Build your brand presence and drive engagement across all major social platforms.",
    offeringsTitle: "Our Social Media Marketing Services",
    offeringsSubtitle:
      "Comprehensive social media strategies designed to maximize engagement and drive business results.",
    offerings: [
      {
        title: "Facebook Marketing",
        description:
          "Strategic Facebook campaigns including organic content, paid advertising, and community management to build brand loyalty.",
      },
      {
        title: "Instagram Marketing",
        description:
          "Visual storytelling through Instagram posts, stories, and reels with creator partnerships and shoppable experiences.",
      },
      {
        title: "LinkedIn Marketing",
        description:
          "B2B focused LinkedIn strategies including thought leadership content, lead generation, and executive brand building.",
      },
      {
        title: "X (Twitter) Marketing",
        description:
          "Real-time engagement and conversation marketing with topical threads and community building.",
      },
      {
        title: "YouTube Marketing",
        description:
          "Video content strategy, YouTube SEO, and channel optimization to maximize reach on the world's largest video search engine.",
      },
      {
        title: "Short-Form Video Strategy",
        description:
          "Creative short-form video production and distribution strategies built for high retention and organic reach.",
      },
    ],
    impactTitle: "Social Media by the Numbers",
    impactSubtitle:
      "The role of social channels in modern brand discovery and purchasing.",
    impactStats: [
      {
        value: "85%",
        label: "Social Media Reach",
        description: "Strong digital adoption across regional and global social audiences.",
      },
      {
        value: "2.5h",
        label: "Daily Usage",
        description: "Average daily time consumers spend across social feeds.",
      },
      {
        value: "73%",
        label: "Purchase Influence",
        description: "Of consumers report social presence influences buying decisions.",
      },
      {
        value: "45%",
        label: "Ad Spend Growth",
        description: "Continued year-over-year expansion in social commerce.",
      },
    ],
    trendsTitle: "Social Media Marketing Trends",
    trends: [
      {
        title: "Short-Form Video Content",
        description:
          "Reels and Shorts continue to drive the strongest organic discovery and engagement rates.",
      },
      {
        title: "Authentic Storytelling",
        description:
          "Audiences favor transparent, behind-the-scenes perspectives over stiff corporate messaging.",
      },
      {
        title: "Social Commerce",
        description:
          "Frictionless product tagging and native lead forms shorten the buyer journey.",
      },
      {
        title: "Data-Driven Content Testing",
        description:
          "Iterative creative testing identifies winning hooks, formats, and posting cadences.",
      },
    ],
    benchmarksTitle: "Platform Demographics",
    benchmarksSubtitle:
      "Primary audience age segments across major social networks.",
    benchmarks: [
      { label: "Facebook", value: "25–54 years" },
      { label: "Instagram", value: "18–34 years" },
      { label: "Short-Form Video", value: "16–24 years" },
      { label: "LinkedIn", value: "25–49 years" },
    ],
    processTitle: "Our Social Media Marketing Process",
    processSubtitle:
      "A strategic approach to building your social media presence and driving results.",
    processSteps: [
      {
        title: "Audit & Analysis",
        description:
          "Comprehensive social media audit to understand your current presence, audience, and competitive landscape.",
      },
      {
        title: "Strategy Development",
        description:
          "Create tailored social media strategies with content calendars, posting schedules, and engagement tactics.",
      },
      {
        title: "Content Creation",
        description:
          "Develop engaging content including graphics, videos, and copy that resonates with your target audience.",
      },
      {
        title: "Optimize & Scale",
        description:
          "Continuous monitoring, A/B testing, and optimization to improve performance and scale successful campaigns.",
      },
    ],
    caseStudy: {
      sectionTitle: "Social Media Success Story",
      sectionSummary:
        "How we helped a fitness brand grow their Instagram following by 500% and increase monthly sales by 300%.",
      headline: "Fitness Brand Social Media Transformation",
      problem:
        "A fitness studio was struggling to build an online presence and attract new members due to minimal social output and inconsistent brand storytelling.",
      steps: [
        "Developed comprehensive content strategy with workout videos and actionable tips",
        "Implemented user-generated content campaigns and community challenges",
        "Launched targeted Instagram and Facebook acquisition campaigns",
        "Built creator partnerships and consistent audience engagement workflows",
      ],
      results: [
        { value: "500%", label: "Growth in Instagram Followers" },
        { value: "300%", label: "Increase in Monthly Sales" },
        { value: "85%", label: "Engagement Rate Improvement" },
      ],
    },
    ctaTitle: "Ready to Build Your Social Media Presence?",
    ctaDescription:
      "Let's discuss how we can help you create a powerful social media strategy that drives engagement and delivers measurable business results.",
    ctaButtonText: "Start Your Social Strategy",
  },
  content: {
    slug: "content",
    category: "marketing",
    name: "Content Marketing",
    seoTitle:
      "Content Marketing Services - PJN Technologies | Strategic Content Solutions",
    seoDescription:
      "Drive engagement and conversions with PJN Technologies's content strategy, SEO blog writing, video content, and analytics services.",
    keywords: [
      "content marketing",
      "content strategy",
      "blog writing",
      "brand storytelling",
      "editorial calendar",
    ],
    serviceType: "Content Marketing",
    heroSummary:
      "Multi-channel performance marketing with continuous optimization. Create compelling content that drives engagement, builds authority, and converts prospects into customers.",
    offeringsTitle: "Our Content Marketing Services",
    offeringsSubtitle:
      "Strategic content solutions designed to engage your audience and drive business results.",
    offerings: [
      {
        title: "Content Strategy",
        description:
          "Comprehensive content strategy development including editorial calendars, content pillars, and brand voice guidelines.",
      },
      {
        title: "Blog Writing",
        description:
          "High-quality blog content creation including SEO-optimized articles, thought leadership pieces, and industry insights.",
      },
      {
        title: "Video Content",
        description:
          "Engaging video content including explainer videos, product demos, testimonials, and social media video content.",
      },
      {
        title: "Visual Content",
        description:
          "Creative visual content including infographics, social media graphics, presentations, and branded visual assets.",
      },
      {
        title: "Podcast Content",
        description:
          "Podcast strategy and content creation including script writing, show notes, and audio content optimization.",
      },
      {
        title: "Content Analytics",
        description:
          "Performance tracking and analytics to measure content effectiveness and optimize for better engagement and conversions.",
      },
    ],
    impactTitle: "Content Marketing Impact",
    impactSubtitle:
      "The power of strategic content creation in building brand authority and driving business growth.",
    impactStats: [
      {
        value: "70%",
        label: "Prefer Learning",
        description:
          "Of consumers prefer learning about products through helpful content rather than traditional ads.",
      },
      {
        value: "300%",
        label: "More Leads",
        description:
          "Compounding organic lead generation compared to outbound advertising alone.",
      },
      {
        value: "62%",
        label: "Cost Efficiency",
        description:
          "Lower acquisition cost over time compared to traditional outbound campaigns.",
      },
      {
        value: "600%",
        label: "Higher Conversion",
        description:
          "Consistent educational publishing drives significantly higher trust and conversions.",
      },
    ],
    trendsTitle: "Content Marketing Trends",
    trends: [
      {
        title: "AI-Assisted Ideation & Human Editing",
        description:
          "Using modern tooling for research acceleration while keeping authentic domain expertise at the center.",
      },
      {
        title: "Interactive Content",
        description:
          "Calculators, guides, and structured resources that engage buyers and capture high-intent leads.",
      },
      {
        title: "Personalized Buyer Journeys",
        description:
          "Targeted assets mapped cleanly to awareness, evaluation, and decision stages.",
      },
      {
        title: "Conversational Search Optimization",
        description:
          "Clear, direct answers structured for modern search and voice discovery.",
      },
    ],
    benchmarksTitle: "Content Performance Metrics",
    benchmarksSubtitle:
      "Average improvements tracked across long-term client editorial programs.",
    benchmarks: [
      { label: "Blog Traffic Growth", value: "+180%" },
      { label: "Lead Generation", value: "+250%" },
      { label: "Brand Awareness", value: "+320%" },
      { label: "Customer Engagement", value: "+150%" },
    ],
    processTitle: "Our Content Marketing Process",
    processSubtitle:
      "A strategic approach to creating content that resonates with your audience and drives business results.",
    processSteps: [
      {
        title: "Research & Planning",
        description:
          "Audience research, competitor analysis, and content gap identification to develop a strategic content roadmap.",
      },
      {
        title: "Content Creation",
        description:
          "High-quality content creation across written, visual, and video formats.",
      },
      {
        title: "Distribution",
        description:
          "Strategic content distribution across search, social media, email, and owned channels.",
      },
      {
        title: "Optimization",
        description:
          "Continuous performance monitoring and refreshing based on engagement and conversion data.",
      },
    ],
    caseStudy: {
      sectionTitle: "Content Marketing Success Story",
      sectionSummary:
        "How we helped a B2B software company increase organic traffic by 400% and generate 300% more qualified leads.",
      headline: "B2B SaaS Content Marketing Transformation",
      problem:
        "A software company was struggling to establish thought leadership and generate qualified leads because existing articles lacked technical depth for enterprise decision-makers.",
      steps: [
        "Developed a comprehensive editorial strategy targeting enterprise pain points",
        "Created in-depth whitepapers, case studies, and technical guides",
        "Produced multi-format executive interviews and thought leadership assets",
        "Implemented structured distribution across search, LinkedIn, and email",
      ],
      results: [
        { value: "400%", label: "Increase in Organic Traffic" },
        { value: "300%", label: "More Qualified Leads" },
        { value: "250%", label: "Growth in Brand Mentions" },
      ],
    },
    ctaTitle: "Ready to Create Compelling Content?",
    ctaDescription:
      "Let's discuss how we can help you develop a content marketing strategy that engages your audience and drives meaningful business results.",
    ctaButtonText: "Start Your Content Strategy",
  },
  email: {
    slug: "email",
    category: "marketing",
    name: "Email Marketing",
    seoTitle:
      "Email Marketing Services - PJN Technologies | Strategic Email Campaign Solutions",
    seoDescription:
      "Maximize your email marketing ROI with PJN Technologies's campaign design, behavioral automation, segmentation, and analytics.",
    keywords: [
      "email marketing",
      "email automation",
      "drip campaigns",
      "list segmentation",
      "newsletter marketing",
    ],
    serviceType: "Email Marketing",
    heroSummary:
      "Multi-channel performance marketing with continuous optimization. Build lasting relationships and drive conversions with strategic email marketing campaigns.",
    offeringsTitle: "Our Email Marketing Services",
    offeringsSubtitle:
      "Strategic email marketing solutions designed to nurture leads and drive customer engagement.",
    offerings: [
      {
        title: "Email Campaign Design",
        description:
          "Professional email template design and customization that reflects your brand and renders cleanly across all devices.",
      },
      {
        title: "Email Automation",
        description:
          "Automated email sequences including welcome series, drip campaigns, and behavioral triggers for personalized customer journeys.",
      },
      {
        title: "List Segmentation",
        description:
          "Advanced audience segmentation strategies to deliver targeted, relevant content that increases open rates and conversions.",
      },
      {
        title: "A/B Testing",
        description:
          "Comprehensive A/B testing for subject lines, content, send times, and design elements to optimize campaign performance.",
      },
      {
        title: "Newsletter Marketing",
        description:
          "Regular newsletter campaigns to keep your audience engaged with valuable content, updates, and offers.",
      },
      {
        title: "Email Analytics",
        description:
          "Detailed performance tracking and reporting with insights on open rates, click-through rates, and conversion metrics.",
      },
    ],
    impactTitle: "Email Marketing by the Numbers",
    impactSubtitle:
      "The power of email marketing in driving customer retention and revenue.",
    impactStats: [
      {
        value: "4200%",
        label: "Potential ROI",
        description:
          "One of the highest-returning direct channels for customer retention.",
      },
      {
        value: "95%",
        label: "Business Adoption",
        description: "Core lifecycle communication channel across B2B and B2C.",
      },
      {
        value: "59%",
        label: "Purchase Influence",
        description: "Targeted lifecycle emails directly influence repeat purchases.",
      },
      {
        value: "91%",
        label: "Daily Habit",
        description: "Consistent daily inbox touchpoints with opted-in subscribers.",
      },
    ],
    trendsTitle: "Email Marketing Trends",
    trends: [
      {
        title: "Lifecycle Personalization",
        description:
          "Tailoring flows based on real user behavior, product usage, and purchase history.",
      },
      {
        title: "Privacy-First First-Party Data",
        description:
          "High-trust permissioned email programs built on transparent user preferences.",
      },
      {
        title: "Deliverability & Domain Authentication",
        description:
          "Proper SPF, DKIM, and DMARC alignment to ensure reliable inbox placement.",
      },
      {
        title: "Automated Retention Flows",
        description:
          "Onboarding, win-back, and cart recovery sequences running reliably 24/7.",
      },
    ],
    benchmarksTitle: "Email Performance Benchmarks",
    benchmarksSubtitle:
      "Baseline engagement metrics monitored across campaigns.",
    benchmarks: [
      { label: "Open Rate", value: "21.33%" },
      { label: "Click Rate", value: "2.62%" },
      { label: "Unsubscribe Rate", value: "0.26%" },
      { label: "Bounce Rate", value: "0.70%" },
    ],
    processTitle: "Our Email Marketing Process",
    processSubtitle:
      "A strategic approach to building effective email marketing campaigns that drive results.",
    processSteps: [
      {
        title: "Strategy & Planning",
        description:
          "Develop comprehensive email marketing strategies including audience analysis, content planning, and campaign objectives.",
      },
      {
        title: "Content Creation",
        description:
          "Create compelling email copy, responsive design, and clear calls to action.",
      },
      {
        title: "Campaign Execution",
        description:
          "Deploy campaigns with proper timing, segmentation, and behavioral triggers.",
      },
      {
        title: "Optimize & Scale",
        description:
          "Continuous deliverability checks, testing, and conversion optimization.",
      },
    ],
    caseStudy: {
      sectionTitle: "Email Marketing Success Story",
      sectionSummary:
        "How we helped an e-commerce retailer increase email revenue by 350% and improve customer lifetime value by 200%.",
      headline: "E-Commerce Email Marketing Transformation",
      problem:
        "An online fashion retailer was struggling with low engagement and weak repeat purchases because their email blasts were unsegmented and untargeted.",
      steps: [
        "Implemented behavioral segmentation based on purchase history and browsing",
        "Created personalized product recommendation workflows",
        "Built automated welcome and abandoned-cart recovery sequences",
        "Launched VIP loyalty email tracks with early access offers",
      ],
      results: [
        { value: "350%", label: "Increase in Email Revenue" },
        { value: "200%", label: "Improvement in Customer Lifetime Value" },
        { value: "85%", label: "Reduction in Cart Abandonment Rate" },
      ],
    },
    ctaTitle: "Ready to Build Your Email Marketing Strategy?",
    ctaDescription:
      "Let's discuss how we can help you create effective email marketing campaigns that nurture leads and drive customer engagement.",
    ctaButtonText: "Start Your Email Strategy",
  },
  mobile: {
    slug: "mobile",
    category: "marketing",
    name: "Mobile Marketing",
    seoTitle:
      "Mobile Marketing Services - PJN Technologies | Data-Driven Mobile Strategies",
    seoDescription:
      "Dominate mobile marketing with PJN Technologies's app store optimization, mobile advertising, SMS campaigns, and mobile-first UX optimization.",
    keywords: [
      "mobile marketing",
      "app store optimization",
      "mobile advertising",
      "SMS marketing",
      "mobile SEO",
    ],
    serviceType: "Mobile Marketing",
    heroSummary:
      "Data-driven plans that align brand voice with measurable outcomes. Transform your mobile presence and maximize ROI with strategic mobile marketing solutions.",
    offeringsTitle: "Our Mobile Marketing Services",
    offeringsSubtitle:
      "Comprehensive mobile strategies designed to drive engagement and conversions.",
    offerings: [
      {
        title: "Mobile App Marketing",
        description:
          "Strategic app store optimization, user acquisition campaigns, and retention strategies to maximize app downloads and engagement.",
      },
      {
        title: "Mobile Analytics & Insights",
        description:
          "Advanced tracking and analytics to measure mobile campaign performance and optimize for better results.",
      },
      {
        title: "Mobile Advertising",
        description:
          "Targeted mobile ad campaigns across Google Ads, Facebook, Instagram, and mobile app networks.",
      },
      {
        title: "Mobile SEO",
        description:
          "Optimize your mobile website for search engines with mobile-first indexing strategies and local SEO.",
      },
      {
        title: "SMS Marketing",
        description:
          "Direct messaging campaigns with high open rates and personalized content for customer engagement.",
      },
      {
        title: "Mobile-First Design",
        description:
          "Responsive design and mobile user experience optimization to ensure seamless interactions across all devices.",
      },
    ],
    impactTitle: "Why Mobile Marketing Matters",
    impactSubtitle:
      "Mobile devices shape how customers discover brands and complete purchases.",
    impactStats: [
      {
        value: "68%",
        label: "Mobile Traffic",
        description:
          "Share of web traffic originating on mobile devices.",
      },
      {
        value: "78%",
        label: "Mobile-First Users",
        description: "Internet users accessing services primarily via smartphones.",
      },
      {
        value: "85%",
        label: "Product Research",
        description: "Shoppers comparing solutions on mobile before buying.",
      },
      {
        value: "+89%",
        label: "Mobile ROI",
        description: "Average improvement across optimized mobile funnels.",
      },
    ],
    trendsTitle: "Mobile Marketing Priorities",
    trends: [
      {
        title: "Mobile-First UX & Speed",
        description:
          "Fast-loading mobile pages directly protect ad spend and organic rankings.",
      },
      {
        title: "Progressive Web Experiences",
        description:
          "Responsive interfaces bridging web discoverability with app-like fluidity.",
      },
      {
        title: "App Store Optimization (ASO)",
        description:
          "Keyword-aligned app titles, visuals, and ratings driving organic installs.",
      },
      {
        title: "Localized Mobile Discovery",
        description:
          "Capturing high-intent near-me and regional mobile search traffic.",
      },
    ],
    benchmarksTitle: "Mobile Marketing Success Metrics",
    benchmarksSubtitle:
      "Average improvements measured across mobile optimization engagements.",
    benchmarks: [
      { label: "App Download Rate", value: "+45%" },
      { label: "Mobile Conversion Rate", value: "+32%" },
      { label: "User Engagement", value: "+67%" },
      { label: "Mobile ROI", value: "+89%" },
    ],
    processTitle: "Our Mobile Marketing Process",
    processSubtitle: "A systematic approach to mobile marketing success.",
    processSteps: [
      {
        title: "Analyze",
        description:
          "Deep dive into your current mobile presence, audience behavior, and competitive landscape.",
      },
      {
        title: "Strategy",
        description:
          "Develop comprehensive mobile marketing strategies aligned with your business objectives.",
      },
      {
        title: "Execute",
        description:
          "Launch targeted campaigns across mobile channels with optimized creative and messaging.",
      },
      {
        title: "Optimize",
        description:
          "Continuous monitoring, testing, and conversion refinement based on real user data.",
      },
    ],
    caseStudy: {
      sectionTitle: "Mobile Marketing Success Story",
      sectionSummary:
        "How we helped a retail client increase mobile sales by 250% in 6 months.",
      headline: "E-Commerce Mobile Transformation",
      problem:
        "A fashion retailer saw high mobile traffic, but checkout friction caused mobile conversion rates to lag far behind desktop.",
      steps: [
        "Implemented mobile-first storefront layout and navigation improvements",
        "Streamlined the mobile checkout flow to reduce drop-offs",
        "Launched targeted mobile acquisition and retargeting ads",
        "Integrated opt-in SMS and lifecycle re-engagement messaging",
      ],
      results: [
        { value: "250%", label: "Increase in Mobile Sales" },
        { value: "180%", label: "Improvement in Mobile Conversion Rate" },
        { value: "95%", label: "Mobile Checkout Completion Satisfaction" },
      ],
    },
    ctaTitle: "Ready to Transform Your Mobile Marketing?",
    ctaDescription:
      "Let's discuss how we can help you create data-driven mobile marketing strategies that deliver measurable results.",
    ctaButtonText: "Start Your Mobile Strategy",
  },
  performance: {
    slug: "performance",
    category: "marketing",
    name: "Performance & Database Marketing",
    seoTitle:
      "Performance & Database Marketing Services - PJN Technologies | Data-Driven ROI",
    seoDescription:
      "Maximize ROI with PJN Technologies's customer data platforms, multi-touch attribution modeling, segmentation, and performance analytics.",
    keywords: [
      "performance marketing",
      "database marketing",
      "attribution modeling",
      "customer data platform",
      "ROI optimization",
    ],
    serviceType: "Performance Marketing",
    heroSummary:
      "Multi-channel performance marketing with continuous optimization. Leverage data-driven insights to maximize ROI and drive measurable business results.",
    offeringsTitle: "Our Performance & Database Marketing Services",
    offeringsSubtitle:
      "Data-driven marketing solutions designed to optimize performance and maximize return on investment.",
    offerings: [
      {
        title: "Customer Data Platform",
        description:
          "Unified customer data management and segmentation to create comprehensive customer profiles and personalized experiences.",
      },
      {
        title: "Performance Analytics",
        description:
          "Advanced analytics and reporting to track campaign performance, measure ROI, and identify optimization opportunities.",
      },
      {
        title: "Attribution Modeling",
        description:
          "Multi-touch attribution analysis to understand the customer journey and optimize spend across all touchpoints.",
      },
      {
        title: "Marketing Automation",
        description:
          "Automated marketing workflows and lead nurturing sequences to streamline processes and improve conversion rates.",
      },
      {
        title: "Customer Segmentation",
        description:
          "Advanced audience segmentation based on behavior, demographics, and purchase history for targeted campaigns.",
      },
      {
        title: "ROI Optimization",
        description:
          "Continuous optimization of campaigns and budget allocation to maximize acquisition efficiency.",
      },
    ],
    impactTitle: "Performance Marketing Impact",
    impactSubtitle:
      "The power of unified customer data and continuous campaign attribution.",
    impactStats: [
      {
        value: "73%",
        label: "Data-Driven Edge",
        description:
          "Data-led teams consistently outperform competitors on retention and acquisition.",
      },
      {
        value: "500%",
        label: "ROI Potential",
        description:
          "Focused attribution eliminates wasted ad spend on underperforming segments.",
      },
      {
        value: "89%",
        label: "Personalization Impact",
        description:
          "Clean customer data powers relevant cross-channel messaging.",
      },
      {
        value: "40%",
        label: "Lower CAC",
        description:
          "Reduced customer acquisition costs through precise targeting.",
      },
    ],
    trendsTitle: "Performance Marketing Trends",
    trends: [
      {
        title: "Multi-Touch Attribution",
        description:
          "Connecting upper-funnel awareness touches to downstream pipeline and revenue.",
      },
      {
        title: "Real-Time Budget Reallocation",
        description:
          "Shifting spend rapidly toward highest-converting campaigns and cohorts.",
      },
      {
        title: "Privacy-First Analytics",
        description:
          "Server-side tracking and first-party measurement respectful of user consent.",
      },
      {
        title: "Cross-Channel CRM Integration",
        description:
          "Closing the loop between ad platforms and actual CRM deal outcomes.",
      },
    ],
    benchmarksTitle: "Performance Marketing Metrics",
    benchmarksSubtitle:
      "Key efficiency gains targeted within 6 months of structured attribution.",
    benchmarks: [
      { label: "Customer Acquisition Cost", value: "-40%" },
      { label: "Conversion Rate", value: "+65%" },
      { label: "Customer Lifetime Value", value: "+120%" },
      { label: "Marketing ROI", value: "+300%" },
    ],
    processTitle: "Our Performance Marketing Process",
    processSubtitle:
      "A systematic approach to data-driven marketing optimization.",
    processSteps: [
      {
        title: "Data Collection",
        description:
          "Integrate web, CRM, and campaign data into a clean measurement foundation.",
      },
      {
        title: "Analysis & Insights",
        description:
          "Identify high-converting cohorts, funnel drop-offs, and channel contribution.",
      },
      {
        title: "Campaign Optimization",
        description:
          "Refine audiences, creative, and bidding strategies using real revenue metrics.",
      },
      {
        title: "Scale & Improve",
        description:
          "Compound winning channels while pruning inefficient spend continuously.",
      },
    ],
    caseStudy: {
      sectionTitle: "Performance Marketing Success Story",
      sectionSummary:
        "How we helped a financial services company cut CAC by 60% and lift conversion rates by 180%.",
      headline: "Financial Services Performance Marketing Transformation",
      problem:
        "A fintech company faced high acquisition costs and fragmented multi-channel tracking with no unified attribution model.",
      steps: [
        "Implemented unified customer data pipelines for a 360-degree view",
        "Deployed multi-touch attribution models for accurate ROI reporting",
        "Built behavioral audience segments across search, social, and email",
        "Automated weekly budget optimization against qualified lead conversions",
      ],
      results: [
        { value: "60%", label: "Reduction in Customer Acquisition Cost" },
        { value: "180%", label: "Increase in Conversion Rate" },
        { value: "250%", label: "Improvement in Marketing ROI" },
      ],
    },
    ctaTitle: "Ready to Optimize Your Marketing Performance?",
    ctaDescription:
      "Let's discuss how we can help you implement data-driven marketing strategies that maximize ROI and drive measurable business results.",
    ctaButtonText: "Start Your Performance Strategy",
  },
};

export const TECHNOLOGY_SERVICES: Record<string, ServicePageData> = {
  "software-engineering": {
    slug: "software-engineering",
    category: "technology",
    name: "Software Engineering",
    seoTitle:
      "Software Engineering Services - PJN Technologies | Robust Web, API & Enterprise Software",
    seoDescription:
      "Build scalable web applications, enterprise APIs, and cloud-native architectures with PJN Technologies's software engineering team.",
    keywords: [
      "software engineering",
      "web development",
      "API development",
      "enterprise software",
      "cloud-native architecture",
    ],
    serviceType: "Software Engineering",
    heroSummary:
      "Robust web, API, and enterprise software built for scale. Transform your ideas into powerful, scalable solutions that drive business growth.",
    offeringsTitle: "Our Software Engineering Services",
    offeringsSubtitle:
      "Comprehensive software solutions tailored to your business needs and growth objectives.",
    offerings: [
      {
        title: "Web Application Development",
        description:
          "Build responsive, scalable web applications with modern frameworks like React, Next.js, Node.js, and Python.",
        tags: ["React", "Next.js", "Node.js", "Python"],
      },
      {
        title: "API Development & Integration",
        description:
          "Create robust RESTful & GraphQL APIs and integrate cleanly with third-party enterprise services.",
        tags: ["REST & GraphQL", "Microservices"],
      },
      {
        title: "Enterprise Software",
        description:
          "Complex, reliable applications built for large-scale business operations and high concurrency.",
      },
      {
        title: "Cloud-Native Architecture",
        description:
          "Scalable applications designed for resilient cloud deployments, containers, and serverless workflows.",
      },
      {
        title: "Security Engineering",
        description:
          "Authentication, authorization, input validation, and security best practices built into every layer.",
      },
      {
        title: "Performance Optimization",
        description:
          "Profiling, caching, SSR/SSG optimization, and database tuning for speed and efficiency.",
      },
    ],
    impactTitle: "Software Engineering Impact",
    impactSubtitle:
      "The power of expert software engineering in building scalable solutions and driving business growth.",
    impactStats: [
      {
        value: "95%",
        label: "On-Time Delivery",
        description:
          "Structured engineering sprints, code reviews, and automated CI pipelines.",
      },
      {
        value: "300%",
        label: "Performance Boost",
        description:
          "Average throughput and page-speed improvement from architecture modernization.",
      },
      {
        value: "99.9%",
        label: "System Reliability",
        description:
          "Resilient production deployments backed by automated tests and monitoring.",
      },
      {
        value: "50%",
        label: "Faster Time to Market",
        description:
          "Modular components and clean developer workflows speed up product iteration.",
      },
    ],
    trendsTitle: "Modern Engineering Practices",
    trends: [
      {
        title: "Full-Stack Type Safety",
        description:
          "TypeScript and schema validation across UI and API boundaries prevent runtime regressions.",
      },
      {
        title: "Security-First Design",
        description:
          "Integrating least-privilege access, secret isolation, and automated checks from day one.",
      },
      {
        title: "Modular Cloud Architectures",
        description:
          "Cleanly separated domain services and edge-cached web layers that scale smoothly.",
      },
      {
        title: "Automated CI/CD & Observability",
        description:
          "Repeatable testing, preview deployments, and real-time error visibility.",
      },
    ],
    benchmarksTitle: "Software Performance Metrics",
    benchmarksSubtitle:
      "Average improvements in engineering metrics achieved across modernization engagements.",
    benchmarks: [
      { label: "Application Performance", value: "+300%" },
      { label: "Code Quality & Test Coverage", value: "95%" },
      { label: "System Availability", value: "99.9%" },
      { label: "Development Velocity", value: "+50%" },
    ],
    processTitle: "Our Software Engineering Process",
    processSubtitle:
      "A systematic approach to building robust, scalable software solutions that meet your business requirements.",
    processSteps: [
      {
        title: "Analysis & Design",
        description:
          "Requirements analysis, system architecture design, and technical specification development.",
      },
      {
        title: "Development",
        description:
          "Agile development process with clean code practices, version control, and continuous integration.",
      },
      {
        title: "Testing & QA",
        description:
          "Comprehensive testing including unit tests, integration checks, and performance validation.",
      },
      {
        title: "Deployment & Support",
        description:
          "Zero-downtime deployment, monitoring setup, and ongoing maintenance and support.",
      },
    ],
    caseStudy: {
      sectionTitle: "Software Engineering Success Story",
      sectionSummary:
        "How we helped a growing e-commerce startup scale their platform to handle 10x traffic growth.",
      headline: "E-commerce Platform Modernization",
      problem:
        "A growing e-commerce startup needed to scale their legacy monolithic platform to handle 10x peak traffic without downtime or sluggish page loads.",
      steps: [
        "Analyzed existing architecture and identified database and rendering bottlenecks",
        "Redesigned core services using modular, cloud-native architecture",
        "Implemented automated testing and CI/CD deployment pipelines",
        "Deployed with observability dashboards and edge caching optimization",
      ],
      results: [
        { value: "300%", label: "Performance Improvement" },
        { value: "99.9%", label: "Uptime Achieved" },
        { value: "50%", label: "Reduction in Infrastructure Costs" },
      ],
    },
    ctaTitle: "Ready to Build Something Amazing?",
    ctaDescription:
      "Let's discuss your software engineering needs and create a solution that drives your business forward.",
    ctaButtonText: "Start Your Project",
  },
  "custom-software-development": {
    slug: "custom-software-development",
    category: "technology",
    name: "Custom Software Development",
    seoTitle:
      "Custom Software Development - PJN Technologies | Tailored Applications & Platforms",
    seoDescription:
      "Get tailored business applications, custom CRM platforms, workflow automation, and bespoke enterprise software built by PJN Technologies.",
    keywords: [
      "custom software development",
      "bespoke software",
      "business process automation",
      "custom CRM",
      "enterprise platforms",
    ],
    serviceType: "Custom Software Development",
    heroSummary:
      "Tailored applications and platforms aligned to your business. Build unique software solutions that fit your exact workflows and requirements.",
    offeringsTitle: "Our Custom Software Development Services",
    offeringsSubtitle:
      "Bespoke software solutions designed specifically for your unique business requirements and workflows.",
    offerings: [
      {
        title: "Business Process Automation",
        description:
          "Automate repetitive business processes with custom software solutions that streamline operations and increase efficiency.",
      },
      {
        title: "Custom Database Solutions",
        description:
          "Design and develop custom database systems tailored to your specific data management and reporting needs.",
      },
      {
        title: "Analytics & Reporting Tools",
        description:
          "Build custom analytics dashboards and reporting tools that surface insights specific to your KPIs.",
      },
      {
        title: "Customer Management Systems",
        description:
          "Develop bespoke CRM and customer management portals aligned cleanly with your team's workflows.",
      },
      {
        title: "E-commerce Platforms",
        description:
          "Create custom commerce experiences with specialized pricing, checkout, and ERP integrations.",
      },
      {
        title: "Cross-Platform Applications",
        description:
          "Build unified applications across web, mobile, and desktop environments with shared business logic.",
      },
    ],
    impactTitle: "Custom Software Impact",
    impactSubtitle:
      "Replacing fragmented spreadsheets and rigid SaaS tools with purpose-built software.",
    impactStats: [
      {
        value: "95%",
        label: "Success Rate",
        description:
          "Projects delivered on schedule with transparent milestone tracking.",
      },
      {
        value: "300%",
        label: "Workflow Speedup",
        description:
          "Eliminating manual data re-entry and disconnected tool handoffs.",
      },
      {
        value: "99.9%",
        label: "Uptime",
        description:
          "Engineered for high reliability and predictable scaling.",
      },
      {
        value: "50%",
        label: "Faster Delivery",
        description:
          "Iterative releases put working software into users' hands early.",
      },
    ],
    trendsTitle: "Custom Platform Capabilities",
    trends: [
      {
        title: "Workflow-Native UI Design",
        description:
          "Interfaces built around how your operators actually work, cutting training time dramatically.",
      },
      {
        title: "Role-Based Access & Audit Trails",
        description:
          "Fine-grained enterprise permissions and full activity logging built into the core.",
      },
      {
        title: "API-First Extensibility",
        description:
          "Clean webhooks and REST endpoints to connect seamlessly with accounting, ERP, and payment systems.",
      },
      {
        title: "Cloud Scalability Without Lock-In",
        description:
          "Own your source code and intellectual property on modern open standards.",
      },
    ],
    benchmarksTitle: "Platform Performance Benchmarks",
    benchmarksSubtitle:
      "Operational benchmarks delivered across custom software builds.",
    benchmarks: [
      { label: "Application Performance", value: "+300%" },
      { label: "Code Quality Score", value: "95%" },
      { label: "System Reliability", value: "99.9%" },
      { label: "Development Speed", value: "+50%" },
    ],
    processTitle: "Our Custom Software Process",
    processSubtitle:
      "From concept to deployment — tailored cleanly to your organization.",
    processSteps: [
      {
        title: "Discovery",
        description:
          "Requirements analysis, stakeholder workshops, and workflow mapping.",
      },
      {
        title: "Design",
        description:
          "System architecture, database modeling, and interactive UX prototyping.",
      },
      {
        title: "Development",
        description:
          "Modular implementation with automated testing and weekly progress demos.",
      },
      {
        title: "Deployment & Support",
        description:
          "Smooth data migration, user onboarding, monitoring, and long-term evolution.",
      },
    ],
    caseStudy: {
      sectionTitle: "Custom Software Success Story",
      sectionSummary:
        "Modernizing legacy operational software to cut infrastructure cost by 50% and scale capacity 10x.",
      headline: "Tailored Enterprise Platform Modernization",
      problem:
        "A rapidly growing operations team hit severe bottlenecks with legacy tooling that could not support concurrent regional branches or automated reporting.",
      steps: [
        "Mapped end-to-end operational workflows and eliminated manual handoffs",
        "Built a custom multi-role web platform with automated CI/CD checks",
        "Unified scattered spreadsheets into a single validated database",
        "Rolled out real-time monitoring and role-based executive reporting",
      ],
      results: [
        { value: "300%", label: "Performance Improvement" },
        { value: "99.9%", label: "Uptime Achieved" },
        { value: "50%", label: "Reduction in Infrastructure Costs" },
      ],
    },
    ctaTitle: "Ready to Build Custom Software That Fits?",
    ctaDescription:
      "Tell us about your operational bottlenecks and goals. We will architect a tailored solution built around your business.",
    ctaButtonText: "Start Your Custom Build",
  },
  "ai-solutions-development": {
    slug: "ai-solutions-development",
    category: "technology",
    name: "AI Solutions & Development",
    seoTitle:
      "AI Solutions & Development Services | PJN Technologies - ML Models & Automation",
    seoDescription:
      "Transform your business with PJN Technologies's custom machine learning models, AI chatbots, intelligent workflow automation, and NLP integrations.",
    keywords: [
      "AI solutions",
      "machine learning development",
      "AI chatbots",
      "business automation",
      "NLP",
      "predictive analytics",
    ],
    serviceType: "AI Solutions & Development",
    heroSummary:
      "ML models, automation, and intelligent assistants for growth. Harness practical artificial intelligence to streamline your business operations.",
    offeringsTitle: "Our AI Solutions & Development Services",
    offeringsSubtitle:
      "Cutting-edge artificial intelligence solutions that drive innovation and measurable efficiency.",
    offerings: [
      {
        title: "Machine Learning Models",
        description:
          "Develop custom machine learning models tailored to your specific business data and forecasting needs.",
        tags: ["Predictive Analytics", "Deep Learning"],
      },
      {
        title: "Intelligent Automation",
        description:
          "Automate complex document, support, and operational workflows with AI-powered systems.",
        tags: ["Workflow Automation", "Smart Routing"],
      },
      {
        title: "AI Chatbots & Assistants",
        description:
          "Intelligent conversational agents providing fast, grounded 24/7 customer support and internal knowledge retrieval.",
      },
      {
        title: "Predictive Analytics",
        description:
          "Forecast demand, churn, and operational anomalies to empower faster executive decisions.",
      },
      {
        title: "Computer Vision",
        description:
          "Image and video analysis pipelines for automated visual classification, inspection, and recognition.",
      },
      {
        title: "Natural Language Processing",
        description:
          "Text extraction, summarization, sentiment analysis, and semantic search over enterprise documents.",
      },
    ],
    impactTitle: "AI Impact by the Numbers",
    impactSubtitle:
      "The measurable operational lift of practical enterprise AI adoption.",
    impactStats: [
      {
        value: "92%",
        label: "Enterprise Adoption",
        description: "Modern organizations integrating AI into core digital workflows.",
      },
      {
        value: "40%",
        label: "Productivity Increase",
        description: "Teams freed from repetitive triage and manual summarization.",
      },
      {
        value: "85%",
        label: "Process Automation",
        description: "Routine categorization and support tickets handled automatically.",
      },
      {
        value: "300%",
        label: "Automation ROI",
        description: "Return achieved when targeting well-scoped high-volume workflows.",
      },
    ],
    trendsTitle: "AI Development Capabilities",
    trends: [
      {
        title: "Generative AI & RAG Systems",
        description:
          "Grounding language models strictly on your verified company knowledge base to minimize hallucinations.",
      },
      {
        title: "AI Ethics & Governance",
        description:
          "Responsible AI engineering focused on data privacy, transparency, and human-in-the-loop controls.",
      },
      {
        title: "Low-Latency Inference",
        description:
          "Optimizing model selection and caching so AI features feel responsive to end users.",
      },
      {
        title: "Human-AI Collaboration",
        description:
          "Copilots that augment expert team members rather than replacing judgment blindly.",
      },
    ],
    benchmarksTitle: "AI Solution Performance",
    benchmarksSubtitle:
      "Core quality metrics tracked across our production AI deployments.",
    benchmarks: [
      { label: "Model Evaluation Accuracy", value: "95%" },
      { label: "Operational Cost Reduction", value: "60%" },
      { label: "Processing Speedup", value: "3x" },
      { label: "System Reliability", value: "99.9%" },
    ],
    processTitle: "Our AI Development Process",
    processSubtitle:
      "A systematic approach to building intelligent solutions that deliver real business value.",
    processSteps: [
      {
        title: "Problem Analysis",
        description:
          "Identify high-ROI business challenges where AI delivers measurable value over traditional rules.",
      },
      {
        title: "Data Preparation",
        description:
          "Collect, clean, and structure high-quality datasets with strict privacy safeguards.",
      },
      {
        title: "Model Development",
        description:
          "Build, evaluate, and fine-tune models and prompts against real accuracy benchmarks.",
      },
      {
        title: "Deployment & Monitoring",
        description:
          "Ship to production with continuous accuracy monitoring, latency tracking, and human fallback.",
      },
    ],
    caseStudy: {
      sectionTitle: "AI Solution Success Story",
      sectionSummary:
        "How we implemented AI-powered customer service automation for an e-commerce platform.",
      headline: "E-commerce AI Customer Service",
      problem:
        "An e-commerce support team faced surging ticket backlogs for repetitive order-status and return questions.",
      steps: [
        "Implemented an AI conversational assistant grounded in live order policies",
        "Integrated natural language intent classification and sentiment detection",
        "Built automated escalation routing to human agents for complex cases",
        "Added real-time quality monitoring and feedback loops",
      ],
      results: [
        { value: "80%", label: "Query Resolution Rate" },
        { value: "70%", label: "Support Cost Reduction" },
        { value: "24/7", label: "Instant Availability" },
      ],
    },
    ctaTitle: "Ready to Transform Your Business with AI?",
    ctaDescription:
      "Let's build intelligent solutions that drive innovation, efficiency, and sustainable growth for your organization.",
    ctaButtonText: "Start Your AI Journey",
  },
  "data-engineering": {
    slug: "data-engineering",
    category: "technology",
    name: "Data Engineering",
    seoTitle:
      "Data Engineering Services - PJN Technologies | Pipelines, Warehousing & Analytics",
    seoDescription:
      "Transform raw data into reliable insights with PJN Technologies's ETL/ELT pipelines, cloud data warehousing, and real-time analytics engineering.",
    keywords: [
      "data engineering",
      "data pipelines",
      "data warehousing",
      "ETL",
      "ELT",
      "business intelligence",
    ],
    serviceType: "Data Engineering",
    heroSummary:
      "Pipelines, warehousing, and analytics-ready ETL/ELT. Transform raw data into actionable insights that drive intelligent business decisions.",
    offeringsTitle: "Our Data Engineering Services",
    offeringsSubtitle:
      "Comprehensive data solutions that transform fragmented raw information into reliable business intelligence.",
    offerings: [
      {
        title: "Data Pipeline Development",
        description:
          "Build robust, automated pipelines that ingest, validate, and transform data from APIs, databases, and SaaS tools.",
      },
      {
        title: "Data Warehousing",
        description:
          "Design and implement modern cloud data warehouses optimized for analytical queries and BI dashboards.",
      },
      {
        title: "Real-Time Analytics",
        description:
          "Event-driven streaming data pipelines for instant operational visibility and anomaly alerts.",
      },
      {
        title: "Data Quality Management",
        description:
          "Automated schema checks, deduplication, and validation monitoring so teams trust every metric.",
      },
      {
        title: "Cloud Data Solutions",
        description:
          "Migrate and optimize data infrastructure on AWS, Azure, and Google Cloud for cost and performance.",
      },
      {
        title: "ETL / ELT Solutions",
        description:
          "Clean, version-controlled transformation layers that turn raw event logs into analytics-ready tables.",
      },
    ],
    impactTitle: "Data Engineering Impact",
    impactSubtitle:
      "Turning scattered operational records into a single source of truth.",
    impactStats: [
      {
        value: "90%",
        label: "Faster Insights",
        description: "Reduction in manual spreadsheet consolidation time.",
      },
      {
        value: "500%",
        label: "Processing Speed",
        description: "Faster batch and streaming transformations with modern ELT.",
      },
      {
        value: "99.5%",
        label: "Data Accuracy",
        description: "Automated validation gates catching bad records upstream.",
      },
      {
        value: "75%",
        label: "Cost Optimization",
        description: "Lean warehouse partitioning and cloud storage tiering.",
      },
    ],
    trendsTitle: "Data Engineering Trends",
    trends: [
      {
        title: "Modular Data Architecture",
        description:
          "Treating domain datasets as well-tested, documented products with clear ownership.",
      },
      {
        title: "Real-Time Event Streaming",
        description:
          "Moving beyond nightly batch jobs for operational dashboards that stay current.",
      },
      {
        title: "DataOps & Automated Testing",
        description:
          "CI checks and lineage tracking applied to SQL and pipeline code.",
      },
      {
        title: "Privacy-First Data Governance",
        description:
          "PII masking, access controls, and retention policies built directly into pipelines.",
      },
    ],
    benchmarksTitle: "Data Pipeline Performance",
    benchmarksSubtitle:
      "Target operational benchmarks across production data platforms.",
    benchmarks: [
      { label: "Processing Speed Gain", value: "+500%" },
      { label: "Data Quality Score", value: "99.5%" },
      { label: "Pipeline Reliability", value: "99.9%" },
      { label: "Cloud Cost Reduction", value: "-75%" },
    ],
    processTitle: "Our Data Engineering Process",
    processSubtitle:
      "A systematic approach to building robust data infrastructure that scales with your business.",
    processSteps: [
      {
        title: "Data Assessment",
        description:
          "Audit your existing data sources, schemas, reporting bottlenecks, and governance needs.",
      },
      {
        title: "Architecture Design",
        description:
          "Design scalable ingestion, warehouse modeling, and transformation standards.",
      },
      {
        title: "Implementation",
        description:
          "Build and deploy tested ETL/ELT pipelines and clean BI data marts.",
      },
      {
        title: "Monitoring & Optimization",
        description:
          "Set up freshness alerts, query cost monitoring, and ongoing reliability tuning.",
      },
    ],
    caseStudy: {
      sectionTitle: "Data Engineering Success Story",
      sectionSummary:
        "How we unified 15+ retail data sources into a real-time analytics platform.",
      headline: "Retail Analytics Platform Transformation",
      problem:
        "A growing retail chain struggled with fragmented POS, inventory, and e-commerce systems that delayed weekly executive reporting.",
      steps: [
        "Unified data ingestion from 15+ POS, inventory, and CRM sources",
        "Built real-time pipelines for instant store sales and stock tracking",
        "Implemented automated data quality checks and schema validation",
        "Delivered self-service BI datasets for finance and operations teams",
      ],
      results: [
        { value: "90%", label: "Faster Report Generation" },
        { value: "500%", label: "Data Processing Speed" },
        { value: "75%", label: "Reduction in Infrastructure Costs" },
      ],
    },
    ctaTitle: "Ready to Transform Your Data?",
    ctaDescription:
      "Let's discuss your data engineering needs and build a reliable data foundation for confident decisions.",
    ctaButtonText: "Start Your Data Journey",
  },
  "mobile-app-development": {
    slug: "mobile-app-development",
    category: "technology",
    name: "Mobile App Development",
    seoTitle:
      "Mobile App Development Services | PJN Technologies - iOS, Android & Cross-Platform",
    seoDescription:
      "Build high-performance native iOS, Android, React Native, and Flutter mobile apps with PJN Technologies.",
    keywords: [
      "mobile app development",
      "iOS development",
      "Android development",
      "React Native",
      "Flutter",
      "mobile UX",
    ],
    serviceType: "Mobile App Development",
    heroSummary:
      "Native and cross-platform iOS and Android apps with exceptional UX. Transform your ideas into fast, reliable mobile experiences that users love.",
    offeringsTitle: "Our Mobile App Development Services",
    offeringsSubtitle:
      "Comprehensive mobile solutions that deliver exceptional user experiences across iOS and Android.",
    offerings: [
      {
        title: "Native iOS Development",
        description:
          "High-performance iOS applications built with Swift and SwiftUI for fluid animations and native integration.",
        tags: ["Swift", "SwiftUI", "Core Data"],
      },
      {
        title: "Native Android Development",
        description:
          "Robust Android applications built with Kotlin and Jetpack Compose following Material Design standards.",
        tags: ["Kotlin", "Jetpack Compose"],
      },
      {
        title: "Cross-Platform Apps",
        description:
          "React Native and Flutter applications sharing core logic cleanly across iOS and Android.",
        tags: ["React Native", "Flutter"],
      },
      {
        title: "Mobile UX/UI Design",
        description:
          "Thumb-friendly, accessible mobile interfaces designed for clarity, speed, and retention.",
      },
      {
        title: "App Store Optimization",
        description:
          "Listing optimization and release preparation for Apple App Store and Google Play Store guidelines.",
      },
      {
        title: "App Maintenance & Scaling",
        description:
          "Ongoing OS compatibility updates, crash monitoring, performance tuning, and feature releases.",
      },
    ],
    impactTitle: "Mobile App Impact",
    impactSubtitle:
      "Delivering mobile experiences where your customers spend their digital time.",
    impactStats: [
      {
        value: "85%",
        label: "Mobile Reach",
        description: "Primary digital touchpoint for consumer and field workflows.",
      },
      {
        value: "95%",
        label: "Performance Score",
        description: "Smooth 60fps scrolling and fast cold-start budgets.",
      },
      {
        value: "2.1s",
        label: "Target Launch Time",
        description: "Lean bundle sizes and optimized API caching.",
      },
      {
        value: "99.9%",
        label: "API Reliability",
        description: "Offline-resilient state handling and resilient sync.",
      },
    ],
    trendsTitle: "Mobile Development Priorities",
    trends: [
      {
        title: "AI-Assisted Mobile Workflows",
        description:
          "Voice input, smart search, and intelligent notifications integrated naturally.",
      },
      {
        title: "Security & Biometrics",
        description:
          "Face ID, Touch ID, secure token storage, and encrypted local caching.",
      },
      {
        title: "Offline-First Sync",
        description:
          "Keeping core app workflows responsive even on unstable mobile networks.",
      },
      {
        title: "Unified Design Systems",
        description:
          "Consistent typography, dark/light theming, and accessible touch targets.",
      },
    ],
    benchmarksTitle: "Mobile Engineering Benchmarks",
    benchmarksSubtitle:
      "Quality and reliability metrics targeted across mobile app builds.",
    benchmarks: [
      { label: "App Performance Score", value: "95%" },
      { label: "Average Load Time", value: "2.1s" },
      { label: "Crash-Free Sessions", value: "99.9%" },
      { label: "Release Uptime", value: "99.9%" },
    ],
    processTitle: "Our Mobile Development Process",
    processSubtitle:
      "A proven methodology for delivering exceptional mobile applications.",
    processSteps: [
      {
        title: "Discovery & Planning",
        description:
          "Define requirements, user journeys, offline needs, and mobile architecture.",
      },
      {
        title: "Design & Prototyping",
        description:
          "Create clickable iOS/Android prototypes and validate usability early.",
      },
      {
        title: "Development & Testing",
        description:
          "Build features iteratively and test across real device sizes and OS versions.",
      },
      {
        title: "Launch & Support",
        description:
          "Navigate App Store/Play Store review and monitor production health post-launch.",
      },
    ],
    caseStudy: {
      sectionTitle: "Mobile App Success Story",
      sectionSummary:
        "How we helped launch a secure, high-reliability mobile banking experience.",
      headline: "FinTech Mobile Banking App",
      problem:
        "A fintech startup needed a fast, secure mobile banking app enabling customers to manage accounts, transfer funds, and verify identity seamlessly.",
      steps: [
        "Engineered responsive iOS and Android mobile application workflows",
        "Integrated biometric authentication and encrypted session management",
        "Built real-time transaction status updates and notification handling",
        "Conducted thorough security and device compatibility QA testing",
      ],
      results: [
        { value: "500K+", label: "Active Users Supported" },
        { value: "4.8/5", label: "Store Rating Target" },
        { value: "99.9%", label: "Platform Uptime" },
      ],
    },
    ctaTitle: "Ready to Build Your Mobile App?",
    ctaDescription:
      "Let's create a mobile application that your users love and that drives real business results.",
    ctaButtonText: "Start Your Mobile Project",
  },
  "graphic-designing": {
    slug: "graphic-designing",
    category: "technology",
    name: "Graphic Designing",
    seoTitle:
      "Graphic Designing Services - PJN Technologies | Brand Visuals, UI Assets & Creative Design",
    seoDescription:
      "Elevate your brand with PJN Technologies's brand identity systems, UI/UX design, digital graphics, packaging, and motion creatives.",
    keywords: [
      "graphic designing",
      "brand identity",
      "UI UX design",
      "logo design",
      "marketing collateral",
    ],
    serviceType: "Graphic Designing",
    heroSummary:
      "Brand visuals, UI assets, and production-ready creatives. Transform your ideas into cohesive visual designs that captivate audiences and elevate your brand.",
    offeringsTitle: "Our Graphic Design Services",
    offeringsSubtitle:
      "Creative visual solutions that communicate your brand message and engage your audience effectively.",
    offerings: [
      {
        title: "Brand Identity Systems",
        description:
          "Create cohesive brand identities including logos, color palettes, typography systems, and practical brand guidelines.",
        tags: ["Logo Design", "Color Palette", "Typography"],
      },
      {
        title: "UI/UX Design",
        description:
          "Design intuitive, accessible interfaces for web and mobile applications grounded in usability.",
        tags: ["Wireframing", "Prototyping", "Design Systems"],
      },
      {
        title: "Print Design",
        description:
          "Production-ready print collateral including brochures, event banners, pitch decks, and stationery.",
      },
      {
        title: "Digital Graphics",
        description:
          "Campaign visuals, social media creative sets, web banners, and clean data infographics.",
      },
      {
        title: "Packaging Design",
        description:
          "Distinctive packaging concepts that stand out visually and communicate product value clearly.",
      },
      {
        title: "Motion Graphics",
        description:
          "Subtle animated visuals and explainer graphics for product launches and presentations.",
      },
    ],
    impactTitle: "Design Impact by the Numbers",
    impactSubtitle:
      "How consistent visual design strengthens brand trust and conversion rates.",
    impactStats: [
      {
        value: "80%",
        label: "Brand Recognition",
        description: "Stronger recall with consistent typography, color, and logo systems.",
      },
      {
        value: "200%",
        label: "Engagement Boost",
        description: "Higher social and landing-page engagement with cohesive visuals.",
      },
      {
        value: "65%",
        label: "Visual Trust",
        description: "Design credibility strongly shapes first impressions of a business.",
      },
      {
        value: "150%",
        label: "Conversion Lift",
        description: "Clear visual hierarchy guides users naturally toward key actions.",
      },
    ],
    trendsTitle: "Design Principles We Follow",
    trends: [
      {
        title: "Purposeful Minimalism",
        description:
          "Clean layouts with generous whitespace that make complex offerings easy to scan.",
      },
      {
        title: "Accessible Contrast & Typography",
        description:
          "Readable contrast ratios across both light and dark modes for every user.",
      },
      {
        title: "Reusable Component Libraries",
        description:
          "Design tokens and asset kits that translate smoothly into production code.",
      },
      {
        title: "Cross-Channel Consistency",
        description:
          "Unified visual language spanning your website, product UI, decks, and social feeds.",
      },
    ],
    benchmarksTitle: "Design Success Metrics",
    benchmarksSubtitle:
      "Measurable brand and UX improvements tracked after design system rollouts.",
    benchmarks: [
      { label: "Brand Recognition Lift", value: "+80%" },
      { label: "User Engagement Lift", value: "+200%" },
      { label: "Conversion Rate Improvement", value: "+150%" },
      { label: "Client Satisfaction", value: "98%" },
    ],
    processTitle: "Our Design Process",
    processSubtitle:
      "A collaborative approach to creating visual designs that accurately represent your brand.",
    processSteps: [
      {
        title: "Discovery & Brief",
        description:
          "Understand your brand positioning, target audience, and communication goals.",
      },
      {
        title: "Concept & Design",
        description:
          "Explore visual directions, typography, and layout systems tailored to your market.",
      },
      {
        title: "Review & Refine",
        description:
          "Iterate collaboratively on feedback until every detail aligns with your vision.",
      },
      {
        title: "Finalize & Deliver",
        description:
          "Hand off organized, production-ready vector, web, and print formats plus brand guidelines.",
      },
    ],
    caseStudy: {
      sectionTitle: "Design Success Story",
      sectionSummary:
        "How we helped a startup establish a cohesive brand identity that elevated market recognition and conversion.",
      headline: "Tech Startup Brand Identity",
      problem:
        "A fintech startup needed a unified visual identity and UI system to establish credibility with enterprise buyers and mobile users.",
      steps: [
        "Designed a modern logo mark, dual-theme palette, and brand guidelines",
        "Created consistent marketing decks, banners, and social asset templates",
        "Built a modular UI design system for their web and mobile application",
        "Standardized visual presentation across all customer touchpoints",
      ],
      results: [
        { value: "80%", label: "Increase in Brand Recognition" },
        { value: "200%", label: "Higher Social Media Engagement" },
        { value: "150%", label: "Improvement in Conversion Rate" },
      ],
    },
    ctaTitle: "Ready to Elevate Your Brand?",
    ctaDescription:
      "Let's create visual designs and interfaces that capture your brand essence and connect with your audience.",
    ctaButtonText: "Start Your Design Project",
  },
};

export function getAllServiceSlugs(category: ServiceCategory): string[] {
  return Object.keys(
    category === "marketing" ? MARKETING_SERVICES : TECHNOLOGY_SERVICES
  );
}

export function getServiceData(
  category: ServiceCategory,
  slug: string
): ServicePageData | null {
  const dict =
    category === "marketing" ? MARKETING_SERVICES : TECHNOLOGY_SERVICES;
  return dict[slug] ?? null;
}
