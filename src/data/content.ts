export const personal = {
  name: "Hassan Alhossiny",
  firstName: "HASSAN",
  lastName: "ALHOSSINY",
  initials: "HA",
  role: "Full-Stack Engineer",
  taglineLine1: "Building",
  taglineAccent: "High-Performance",
  taglineLine3: "Web Applications",
  taglineBlurb:
    "React.js · Next.js · Laravel · TypeScript · Tailwind · MySQL · AWS · Cloudflare · CI/CD · SEO",
  taglineRotators: [
    "Web Applications",
    "SaaS Platforms",
    "Cloud Infrastructure",
    "Scalable Architectures",
  ],
  email: "hasan.yasser.alhossiny@gmail.com",
  phone: "+201090626124",
  phoneDisplay: "+20 109 062 6124",
  location: "Cairo · Available Worldwide",
  github: "https://github.com/Hassan-yasser",
  linkedin: "https://www.linkedin.com/in/hassan-alhossiny-580343408",
  resume: "/Hassan-Alhossiny.pdf",
  status: "Open for full-stack engineering engagements · 2026",
} as const;

export const about = {
  eyebrow: "About",
  headline:
    "Full-Stack Engineer building scalable web applications, SaaS platforms and high-performance products end-to-end.",
  body: [
    "I ship production-grade products across the stack — React.js and Next.js frontends with TypeScript and Tailwind, Laravel + PHP backends with REST APIs, and MySQL data layers designed for real-world traffic.",
    "From CI/CD pipelines to cloud delivery on AWS and Cloudflare, I focus on clean architecture, technical SEO and performance — shipping platforms that are fast on day one and stay fast as they scale.",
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
    title: "Web Application Architecture",
    description:
      "Architect scalable web and SaaS platforms from the schema up — clean domain models, role-based access, REST APIs, and infrastructure that survives real customer load.",
    tags: [
      "Multi-tenant",
      "RBAC",
      "REST APIs",
      "MySQL",
      "PostgreSQL",
      "TypeScript",
    ],
  },
  {
    id: "full-stack",
    title: "Full-Stack Product Development",
    description:
      "Ship end-to-end products on Next.js + Laravel: React.js UI with Tailwind, typed REST APIs, battle-tested authentication, and CI/CD pipelines from concept to production.",
    tags: ["Next.js", "React.js", "Laravel", "PHP", "Tailwind", "TypeScript"],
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
    title: "Cloud Infrastructure & CI/CD",
    description:
      "Deploy and operate production workloads on AWS and Cloudflare — CI/CD pipelines, edge caching, DNS and security hardening, with monitoring and release automation built in.",
    tags: ["AWS", "Cloudflare", "CI/CD", "Docker", "Linux", "Vercel"],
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
    role: "Full-Stack Engineer",
    status: "current",
    description:
      "Ship production-grade SaaS and corporate web platforms — Next.js + Laravel stacks, typed REST APIs, CI/CD delivery, Cloudflare-backed performance and technical SEO for real-world client traffic.",
    tools: ["Next.js", "React.js", "Laravel", "TypeScript", "Cloudflare", "MySQL"],
  },
  {
    company: "LIMSS AI",
    role: "Full-Stack Engineer",
    description:
      "Built a multi-tenant SaaS platform end-to-end — dashboards, data workflows, REST APIs and a production-ready UX shipping to live users on Next.js and Laravel.",
    tools: ["Next.js", "TypeScript", "Laravel", "REST APIs", "PostgreSQL"],
  },
  {
    company: "Audit Station — Official Odoo Partner",
    role: "Full-Stack Engineer",
    description:
      "Engineered bilingual enterprise web platforms — financial dashboards, Laravel-powered APIs and Next.js frontends integrated across audit, finance and operations workflows.",
    tools: ["Next.js", "Laravel", "PHP", "MySQL", "REST APIs"],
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
    category: "SaaS · Multi-tenant Platform",
    description:
      "Built a multi-tenant SaaS platform end-to-end — dashboards, data workflows, REST APIs and a production UX shipping to live users on Next.js and Laravel.",
    stack: ["Next.js", "TypeScript", "Laravel", "REST APIs", "PostgreSQL"],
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
    category: "Enterprise · Bilingual Platform",
    description:
      "Shipped a bilingual enterprise platform — CMS-driven workflows, Laravel-powered REST APIs and a Next.js frontend integrated across audit, finance and operations.",
    stack: ["Next.js", "Laravel", "REST APIs", "MySQL", "TypeScript"],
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
      "Engineered the digital platform for Yemen's leading insurance company — bilingual product catalogues across 12+ insurance lines, customer portals, media center and FAQs serving 40+ years of market-leading coverage.",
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
    "Node.js",
  ],
  data: ["MySQL", "SQL", "PostgreSQL", "Redis"],
  infra: ["AWS", "Cloudflare", "CI/CD", "Docker", "Linux", "Vercel"],
  growth: [
    "Technical SEO",
    "Core Web Vitals",
    "Search Console",
    "Analytics",
    "Schema.org",
  ],
  business: ["Multi-tenant SaaS", "CI/CD", "AWS", "Cloudflare", "RBAC"],
};

export const stackList = [
  "Next.js",
  "React.js",
  "TypeScript",
  "Tailwind",
  "PHP",
  "Laravel",
  "REST APIs",
  "MySQL",
  "SQL",
  "AWS",
  "Cloudflare",
  "CI/CD",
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
