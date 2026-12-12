export type ServiceCategory = "design" | "engineering" | "systems" | "consulting";

export const serviceCategories: Record<ServiceCategory, string> = {
  design: "Design & Content",
  engineering: "Web & Mobile",
  systems: "Cloud & Systems",
  consulting: "Consulting & Support",
};

export type Service = {
  slug: string;
  title: string;
  category: ServiceCategory;
  /** One line, used on cards and as the meta description. */
  summary: string;
  /** Longer copy for the service's own page. */
  description: string;
  deliverables: string[];
  image: string;
  imageAlt: string;
};

export const services: Service[] = [
  {
    slug: "branding",
    title: "Branding",
    category: "design",
    summary: "Distinctive visual systems that give digital products a clear identity.",
    description:
      "We build identity systems that hold together across your website, product and marketing: logo suites, typography and colour, plus guidelines your web and product teams can apply without guesswork.",
    deliverables: [
      "Logo suites, typography & color systems",
      "Brand guidelines for web & product teams",
      "Marketing collateral & pitch deck templates",
    ],
    image: "/assets/services/branding.jpg",
    imageAlt: "Branding and visual identity systems",
  },
  {
    slug: "web-design",
    title: "Web Design",
    category: "design",
    summary: "Responsive websites designed around clarity, usability, and business goals.",
    description:
      "We design websites that explain what you do quickly and guide visitors to act, with layouts that work on every screen size and accessible contrast, typography and interaction states.",
    deliverables: [
      "Responsive desktop, tablet & mobile layouts",
      "High-converting landing pages & information architecture",
      "Accessible contrast, typography & interactive states",
    ],
    image: "/assets/services/web-design.jpg",
    imageAlt: "Responsive web design",
  },
  {
    slug: "web-development",
    title: "Web Development",
    category: "engineering",
    summary: "Fast, maintainable websites and web applications built for long-term use.",
    description:
      "We build websites and web applications on modern, well-documented stacks so they stay fast, rank well in search, and remain easy for your own team to maintain after launch.",
    deliverables: [
      "Modern front-end (React, Next.js, TypeScript) & APIs",
      "Performance optimization & SEO-ready markup",
      "Automated testing & clean documentation",
    ],
    image: "/assets/services/web-dev.jpg",
    imageAlt: "Web developers pair programming",
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    category: "engineering",
    summary: "Mobile products that make essential workflows available wherever users are.",
    description:
      "We build cross-platform iOS and Android apps for teams that work in the field, including offline-first apps that keep working in low-connectivity areas and sync when a connection returns.",
    deliverables: [
      "Cross-platform iOS & Android applications",
      "Offline-first data sync & push notifications",
      "App Store & Play Store release readiness",
    ],
    image: "/assets/services/mobile-app.jpg",
    imageAlt: "Mobile app development",
  },
  {
    slug: "open-source-development",
    title: "Open Source Development",
    category: "engineering",
    summary: "Flexible open-source platforms adapted to your requirements and ownership model.",
    description:
      "We adapt proven open-source CMS, ERP and portal platforms to your requirements, with custom modules and security hardening, so you own the full source and are never locked into a vendor.",
    deliverables: [
      "No vendor lock-in with full source ownership",
      "Custom modules, plugins & security hardening",
      "Community-backed CMS, ERP & portal stacks",
    ],
    image: "/assets/services/open-source.jpg",
    imageAlt: "Open source software development",
  },
  {
    slug: "it-consulting",
    title: "IT Consulting",
    category: "consulting",
    summary: "Practical technical guidance for systems, architecture, and delivery decisions.",
    description:
      "Not sure what to build or how? We assess your existing systems, recommend the right stack and architecture, and map out milestones and risks before you commit to full engineering.",
    deliverables: [
      "System & legacy code technical assessments",
      "Technology stack & cloud architecture planning",
      "Risk mitigation & technical launch roadmaps",
    ],
    image: "/assets/services/it-consulting.jpg",
    imageAlt: "IT consultants reviewing system architecture",
  },
  {
    slug: "support-and-maintenance",
    title: "Support & Maintenance",
    category: "consulting",
    summary: "Structured support to keep websites and applications secure and dependable.",
    description:
      "We keep your websites, apps and databases secure and running after launch, with monitoring, backups, security patching and ongoing improvements under an extendable maintenance contract.",
    deliverables: [
      "Proactive monitoring, backups & security patching",
      "Database optimization & uptime SLAs",
      "Continuous feature enhancements as you grow",
    ],
    image: "/assets/services/support.jpg",
    imageAlt: "Engineer monitoring application support dashboards",
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    category: "design",
    summary: "Accessible interfaces shaped around users, tasks, and product requirements.",
    description:
      "We map how people actually use your product, then design flows, wireframes and interactive prototypes, backed by a reusable component system and usability testing.",
    deliverables: [
      "User flows, wireframes & interactive prototypes",
      "Reusable component design systems",
      "Usability testing & accessibility compliance",
    ],
    image: "/assets/services/ui-ux.jpg",
    imageAlt: "UI and UX wireframing and design",
  },
  {
    slug: "custom-software-development",
    title: "Custom Software Development",
    category: "systems",
    summary: "Purpose-built applications that connect workflows, data, and teams.",
    description:
      "We build internal tools, portals and SaaS platforms around the way your organization works, including dashboards, role-based access and AI/ML or data pipeline integration.",
    deliverables: [
      "Tailored internal tools, portals & SaaS platforms",
      "AI/ML & data pipeline integration",
      "Role-based access & audit-ready architecture",
    ],
    image: "/assets/services/custom-software.jpg",
    imageAlt: "Custom software development",
  },
  {
    slug: "ecommerce-solutions",
    title: "E-Commerce Solutions",
    category: "engineering",
    summary: "Commerce experiences designed for customers and day-to-day operations.",
    description:
      "We build online stores that work for both your customers and your operations team, from storefront and checkout to payments, subscriptions, inventory and order integrations.",
    deliverables: [
      "Custom storefronts, Shopify & headless commerce",
      "Payment gateways, subscriptions & tax workflows",
      "Inventory, order & analytics integrations",
    ],
    image: "/assets/services/ecommerce.jpg",
    imageAlt: "E-commerce platforms and payment integration",
  },
  {
    slug: "cloud-infrastructure",
    title: "Cloud Infrastructure",
    category: "systems",
    summary: "Cloud foundations designed for deployment, resilience, and maintainability.",
    description:
      "We set up and migrate infrastructure on AWS, Azure and GCP with automated deployments, logging and cost controls, so releases are routine and problems are visible early.",
    deliverables: [
      "AWS, Azure & GCP setup & migration",
      "CI/CD pipelines & containerized deployments",
      "Cost optimization, logging & observability",
    ],
    image: "/assets/services/cloud.jpg",
    imageAlt: "Cloud infrastructure and DevOps",
  },
  {
    slug: "automation-and-integration",
    title: "Automation & Integration",
    category: "systems",
    summary: "Connected processes that reduce manual handoffs between business systems.",
    description:
      "We connect the tools you already use, such as CRM, ERP and data platforms, and automate repetitive document and workflow steps so information moves without manual re-entry.",
    deliverables: [
      "API integrations across CRM, ERP & data tools",
      "AI-assisted document & workflow automation",
      "Webhook orchestration & scheduled sync jobs",
    ],
    image: "/assets/services/automation.jpg",
    imageAlt: "Automation and system integration",
  },
  {
    slug: "social-media-and-content",
    title: "Social Media & Content Creation",
    category: "design",
    summary: "Storytelling, campaign visuals, and consistent digital content that builds brand trust.",
    description:
      "We plan and produce social content that stays on-brand week after week: strategy and calendars, campaign graphics, reels and copy, and reporting on what is working.",
    deliverables: [
      "Social media strategy & content calendars",
      "Campaign graphics, reels & copywriting",
      "Brand-aligned digital storytelling & reporting",
    ],
    image: "/assets/services/social-media.jpg",
    imageAlt: "Social media strategy and content creation",
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

/** Only the fields a card needs, so pages don't send full copy to the browser. */
export const serviceCards = services.map(({ slug, title, summary, image, imageAlt, category }) => ({
  slug,
  title,
  summary,
  image,
  imageAlt,
  category,
}));
