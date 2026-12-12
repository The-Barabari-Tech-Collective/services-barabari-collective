export const rotatingCapabilities = ["AI/ML", "Cloud & Data", "Web & Mobile", "Custom Software", "IT Consulting"];

export const techCapabilities = [
  "FRONT-END",
  "WEB DESIGN",
  "OPEN-SOURCE",
  "E-COMMERCE",
  "CMS",
  "PAYMENT GATEWAYS",
  "CLOUD",
  "DATABASE",
  "MOBILE",
  "APIs & INTEGRATIONS",
  "CORE AI/ML",
  "SOCIAL & CONTENT",
];

/**
 * Logo files are cropped differently, so each gets a sizing class that
 * balances it optically inside the card (see .client-logo-card in globals.css).
 */
export const clients = [
  { name: "Raithan", logo: "/assets/clients/raithan.jpg", width: 512, height: 512, fit: "logo-padded-square" },
  { name: "The/Nudge Institute", logo: "/assets/clients/thenudge.png", width: 1024, height: 204, fit: "logo-tight-wide" },
  { name: "Sitara Akka", logo: "/assets/clients/sitara-akka.png", width: 1024, height: 315, fit: "logo-tight-wide" },
  { name: "Techno Group of Institutions", logo: "/assets/clients/techno-group.png", width: 200, height: 200, fit: "logo-padded-square" },
  { name: "Safa India", logo: "/assets/clients/safa.png", width: 1024, height: 622, fit: "logo-tight-tall" },
  { name: "I Am Wellbeing", logo: "/assets/clients/iam-wellbeing.png", width: 500, height: 500, fit: "logo-padded-square" },
  { name: "Asude Foundation", logo: "/assets/clients/asude.png", width: 1024, height: 1024, fit: "logo-padded-square" },
  { name: "Umeed", logo: "/assets/clients/umeed.png", width: 200, height: 200, fit: "logo-padded-small" },
] as const;

export const deliverySteps = [
  {
    title: "Discovery & Product Blueprint",
    body: "We audit existing systems, map real user workflows, and define clear scope, milestones, and technical specifications before writing code.",
  },
  {
    title: "Architecture & Stack Planning",
    body: "We select maintainable open-source, cloud, and AI/ML components that align with your budget, performance targets, and ownership goals.",
  },
  {
    title: "Iterative Engineering & Design",
    body: "Weekly demos, clean codebases, and responsive interfaces shaped around accessibility, speed, and real-world usability.",
  },
  {
    title: "Deployment, Support or Absorption",
    body: "Launch with confidence—then choose ongoing maintenance SLAs or bring the engineers who built your product onto your in-house team.",
  },
];

export const faqs = [
  {
    q: "What types of organizations do you work with?",
    a: "We work with startups, SMBs, MSMEs, NGOs, non-profits, agencies, individual clients, and institutions—delivering custom web and mobile platforms, e-commerce systems, automation workflows, and brand/social campaigns tailored to each stage of growth.",
  },
  {
    q: "How is The Barabari Collective different from a standard dev agency?",
    a: "We act as a co-development studio rather than a transactional vendor. Alongside delivering production software, design, and AI systems, we give you the option to absorb our project developers or designers into your in-house team once the product stabilizes.",
  },
  {
    q: "What happens after our tech project is launched?",
    a: "You have two clear paths: either extend with a structured Support & Maintenance contract for ongoing security updates and feature iterations, or absorb the project developers and designers full-time so your organization owns its tech internally.",
  },
  {
    q: "Can we start with IT consulting or a technical audit before building?",
    a: "Yes. Many clients begin with a technical assessment and discovery sprint where we evaluate existing systems, recommend the right tech stack, and map out milestones and costs before committing to full engineering.",
  },
  {
    q: "Do we own 100% of our source code and design assets?",
    a: "Completely. All custom code, open-source configurations, databases, and design files belong to you with full documentation and zero proprietary lock-in.",
  },
];
