export const personal = {
  name: "Hassan Alhossiny",
  firstName: "HASSAN",
  lastName: "ALHOSSINY",
  initials: "HA",
  role: "Senior Full-Stack Engineer",
  taglineLine1: "Architecting",
  taglineAccent: "High-Performance",
  taglineLine3: "SaaS & ERP Platforms",
  taglineBlurb:
    "Next.js · Laravel · Real-time Systems · Cloudflare · GCP · Technical SEO",
  taglineRotators: [
    "SaaS Platforms",
    "ERP Systems",
    "Real-time Products",
    "Scalable Architectures",
  ],
  email: "hasan.yasser.alhossiny@gmail.com",
  phone: "+201090626124",
  phoneDisplay: "+20 109 062 6124",
  location: "Cairo · Available Worldwide",
  github: "https://github.com/Hassan-yasser",
  linkedin: "https://www.linkedin.com/in/hassan-alhossiny-580343408",
  resume: "/Hassan-Alhossiny.pdf",
  status: "Open for senior engineering engagements · 2026",
} as const;

export const about = {
  eyebrow: "About",
  headline:
    "Senior Full-Stack Engineer architecting large-scale SaaS platforms, complex ERP systems, and high-performance web applications.",
  body: [
    "I architect and ship production-grade products end-to-end — Next.js frontends tuned for SSR, ISR and App Router performance, Laravel + PHP backends with typed REST APIs, and real-time systems built on WebSockets, Laravel Echo and Firebase.",
    "I obsess over Core Web Vitals, technical SEO, and clean architecture: shipping platforms that are fast on day one and stay fast as they scale — delivered on Cloudflare, Google Cloud and Firebase infrastructure.",
  ],
};

export type Service = {
  id: string;
  title: string;
  description: string;
  tags: string[];
};

export const services: Service[] = [
  {
    id: "saas-architecture",
    title: "Enterprise Architecture & SaaS Engineering",
    description:
      "Architect multi-tenant SaaS and ERP platforms from the schema up — domain-driven design, role-based access, billing, audit trails, and infrastructure that survives real customer load.",
    tags: [
      "Multi-tenant",
      "RBAC",
      "Domain-Driven",
      "PostgreSQL",
      "MySQL",
      "Stripe",
    ],
  },
  {
    id: "full-stack",
    title: "Full-Stack Product Development",
    description:
      "Ship end-to-end products on Next.js + Laravel: SSR / ISR rendering, App Router optimization, typed REST APIs, battle-tested authentication, and clean delivery pipelines from concept to production.",
    tags: ["Next.js", "React.js", "Laravel", "PHP", "REST APIs", "TypeScript"],
  },
  {
    id: "performance-seo",
    title: "Performance & Technical SEO Engineering",
    description:
      "Engineer for Core Web Vitals from day one — image pipelines, edge caching on Cloudflare, lazy strategies, structured data, and Search Console / Analytics instrumentation that actually moves rankings.",
    tags: [
      "Core Web Vitals",
      "Cloudflare",
      "Technical SEO",
      "Search Console",
      "Schema.org",
      "Analytics",
    ],
  },
  {
    id: "realtime-infra",
    title: "Real-Time Systems & Cloud Infrastructure",
    description:
      "Real-time presence, sync and notifications via WebSockets, Laravel Echo and Firebase. DNS, security and edge caching on Cloudflare; hosting, data and serverless layers on Google Cloud and Firebase.",
    tags: ["WebSockets", "Laravel Echo", "Firebase", "GCP", "Cloudflare", "Pusher"],
  },
];

export type Career = {
  company: string;
  role: string;
  status?: "current";
  description: string;
  tools: string[];
};

export const career: Career[] = [
  {
    company: "Kod Solutions",
    role: "Senior Full-Stack Engineer",
    status: "current",
    description:
      "Architect production-grade SaaS, ERP and corporate platforms — Next.js + Laravel stacks, typed REST APIs, real-time layers, Cloudflare-backed delivery and Core Web Vitals optimization for real-world client traffic.",
    tools: ["Next.js", "Laravel", "PHP", "TypeScript", "Cloudflare", "MySQL"],
  },
  {
    company: "LIMSS AI",
    role: "Full-Stack & AI Platform Engineer",
    description:
      "Engineered an AI-powered SaaS platform end-to-end: multi-tenant architecture, model integration pipelines, real-time dashboards and a production-ready UX shipping to live users.",
    tools: ["Next.js", "TypeScript", "Laravel", "AI / LLMs", "PostgreSQL"],
  },
  {
    company: "Audit Station — Official Odoo Partner",
    role: "Odoo & Full-Stack Engineer",
    description:
      "Engineered enterprise Odoo modules, financial dashboards and bilingual Next.js platforms — integrating Odoo, Laravel and external systems across audit, finance and operations workflows.",
    tools: ["Odoo", "Python", "Laravel", "Next.js", "MySQL"],
  },
  {
    company: "Doctor Code",
    role: "Full-Stack Engineer",
    description:
      "Shipped multiple production web platforms, SaaS tools and corporate sites — modern Next.js + Laravel stacks, technical SEO instrumentation and animation-driven UX for high-traffic clients.",
    tools: ["Next.js", "React.js", "Laravel", "TypeScript", "MongoDB"],
  },
  {
    company: "QuadA Technology",
    role: "Full-Stack Engineer",
    description:
      "Engineered enterprise platforms for banking, insurance and fintech clients across MENA — bilingual Next.js + Laravel stacks, secure customer portals and production delivery for United Insurance, CAC International Bank and other high-traffic financial institutions.",
    tools: ["Next.js", "Laravel", "PHP", "TypeScript", "MySQL"],
  },
];

export type Project = {
  id: string;
  index: string;
  title: string;
  category: string;
  description: string;
  stack: string[];
  link: string;
  image?: string;
};

export const projects: Project[] = [
  {
    id: "limss",
    index: "01",
    title: "LIMSS AI",
    category: "AI Platform · Multi-tenant SaaS",
    description:
      "Architected an AI-powered SaaS platform end-to-end — multi-tenant dashboards, model integration pipelines, real-time data workflows and a production UX shipping to live users.",
    stack: ["Next.js", "TypeScript", "Laravel", "AI / LLMs", "PostgreSQL"],
    link: "https://limss.ai/en",
  },
  {
    id: "doctorcode",
    index: "02",
    title: "Doctor Code",
    category: "Software Studio · Bilingual Platform",
    description:
      "Engineered the corporate platform for a software studio — bilingual, SSR-rendered on Next.js, optimized for Core Web Vitals and indexed via technical SEO from the schema up.",
    stack: ["Next.js", "React.js", "TypeScript", "Technical SEO"],
    link: "https://doctor-code.net/en",
  },
  {
    id: "auditstation",
    index: "03",
    title: "Audit Station",
    category: "Odoo Partner · Enterprise Platform",
    description:
      "Shipped the enterprise platform for an official Odoo Partner — bilingual CMS-driven workflows, Laravel-powered APIs and deep Odoo-backed operations integration.",
    stack: ["Next.js", "Laravel", "Odoo", "REST APIs"],
    link: "https://www.auditstation.org",
  },
  {
    id: "ether",
    index: "04",
    title: "Ether Services",
    category: "Enterprise · Service Platform",
    description:
      "Built a refined enterprise service platform — structured content systems, SSR rendering on Next.js and edge-cached delivery via Cloudflare for global performance.",
    stack: ["Next.js", "React.js", "Cloudflare", "TypeScript"],
    link: "https://etherservices.co.uk",
  },
  {
    id: "delta",
    index: "05",
    title: "Delta Egypt Company",
    category: "Corporate · Performance-Tuned",
    description:
      "Delivered a performance-tuned corporate platform — fully responsive, image-pipeline optimized and engineered to ace Core Web Vitals on real-world MENA traffic.",
    stack: ["Next.js", "TypeScript", "Cloudflare", "Core Web Vitals"],
    link: "https://deltaegyptcompany.com",
  },
  {
    id: "eram",
    index: "06",
    title: "ERAM Saudi",
    category: "Enterprise · Saudi Arabia",
    description:
      "Engineered a premium enterprise platform for a Saudi client — Laravel-powered backend, MySQL data layer and a Next.js frontend tuned for performance and SEO in MENA.",
    stack: ["Next.js", "Laravel", "MySQL", "Technical SEO"],
    link: "https://eram-sa.com",
  },
  {
    id: "uic",
    index: "07",
    title: "United Insurance",
    category: "Insurance · Enterprise Platform",
    description:
      "Engineered the digital platform for Yemen's leading insurance company — bilingual product catalogues across 12+ insurance lines, customer portals, media center, FAQs and an AI chatbot serving 40+ years of market-leading coverage.",
    stack: ["Next.js", "Laravel", "TypeScript", "REST APIs", "MySQL"],
    link: "https://uicyemen.com/en",
  },
  {
    id: "wagadtoha",
    index: "08",
    title: "Wagadtoha",
    category: "Directory · E-commerce Discovery",
    description:
      "Built Egypt's online shopping directory — searchable catalogues across 25+ categories, bilingual discovery UX, donation listings and a scalable platform indexing 1000+ online shops and services nationwide.",
    stack: ["Next.js", "Laravel", "TypeScript", "MySQL", "Technical SEO"],
    link: "https://wagadtoha.com",
  },
  {
    id: "cacbank",
    index: "09",
    title: "CAC International Bank",
    category: "Banking · Digital Finance",
    description:
      "Delivered the corporate web platform for Djibouti's largest bank — bilingual service catalogues, live exchange rates, digital banking portals and secure customer-facing workflows powering MyCAC, CACPay and CAC Wallet.",
    stack: ["Next.js", "Laravel", "PHP", "REST APIs", "MySQL"],
    link: "https://cacintbank.com/en",
  },
];

export const stack = {
  frontend: [
    "Next.js",
    "React.js",
    "TypeScript",
    "App Router",
    "SSR / ISR",
    "Tailwind",
  ],
  backend: [
    "PHP",
    "Laravel",
    "REST APIs",
    "WebSockets",
  ],
  data: ["PostgreSQL", "MySQL", "Redis", "Firestore"],
  infra: ["Cloudflare", "Google Cloud", "Firebase", "Vercel", "Docker", "AWS"],
  growth: [
    "Technical SEO",
    "Core Web Vitals",
    "Search Console",
    "Analytics",
    "Schema.org",
  ],
  business: ["Multi-tenant SaaS", "ERP", "Odoo", "Stripe", "RBAC"],
};

export const stackList = [
  "Next.js",
  "React.js",
  "TypeScript",
  "PHP",
  "Laravel",
  "WebSockets",
  "REST APIs",
  "Cloudflare",
  "AWS",
  "Google Cloud",
  "Firebase",
  "PostgreSQL",
  "MySQL",
  "Redis",
  "Technical SEO",
  "Core Web Vitals",
  "Multi-tenant SaaS",
];

export const navigation = [
  { label: "ABOUT", href: "#about" },
  { label: "SERVICES", href: "#services" },
  { label: "CAREER", href: "#career" },
  { label: "WORK", href: "#work" },
  { label: "CONTACT", href: "#contact" },
];
