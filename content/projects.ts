export type ProjectCategory = "mobile" | "web" | "data";

export const projectCategories: Record<ProjectCategory, string> = {
  mobile: "Mobile Platforms",
  web: "Web Platforms & Portals",
  data: "Data & Analytics",
};

export type Project = {
  slug: string;
  title: string;
  client: string;
  /** Badge shown on the card, e.g. "Mobile Platform". */
  type: string;
  categories: ProjectCategory[];
  /** Card text and meta description. */
  summary: string;
  /** Longer copy for the project's own page. */
  description: string;
  highlights: string[];
  tags: string[];
  /** Client logo shown on the project page and its preview image. */
  logo?: string;
  /** Slugs from content/services.ts, used to cross-link pages. */
  services: string[];
  /** Optional public link to the live product. Add when the client approves it. */
  liveUrl?: string;
};

export const projects: Project[] = [
  {
    slug: "thenudge-lens",
    title: "The/Nudge L.E.N.S",
    client: "The/Nudge Institute",
    type: "Mobile Platform",
    categories: ["mobile", "data"],
    summary:
      "Empowering field healthcare teams with an offline-first mobile platform to run mass vision screenings, manage local eyeglass inventory, and track distribution.",
    description:
      "Empowering field healthcare teams with an offline-first mobile platform to run mass vision screenings, manage local eyeglass inventory, and track distribution down to the last mile.",
    highlights: [
      "Offline-First Data Sync for low-connectivity regions",
      "Inventory & Stock Tracking across distribution hubs",
      "Field Worker Logs & Live Analytics Dashboard",
    ],
    tags: ["Offline-First Sync", "Inventory Tracking", "Live Analytics"],
    logo: "/assets/clients/thenudge.png",
    services: ["mobile-app-development", "custom-software-development"],
  },
  {
    slug: "asude-industryconnect",
    title: "Asude — IndustryConnect.app",
    client: "Asude Foundation",
    type: "Data & Analytics Portal",
    categories: ["web", "data"],
    summary:
      "Connecting hundreds of schools and students with industry mentors, site visits, and structured career pathways through a centralized matching platform.",
    description:
      "Bridging education and employment by connecting hundreds of schools and students with industry mentors, real-world site visits, and structured career pathways.",
    highlights: [
      "School-to-Industry Mapping & Mentor Matching Portals",
      "Experiential Learning Logs & Attendance Tracking",
      "Multi-School Executive Analytics Dashboards",
    ],
    tags: ["Mentor Matching", "Multi-School Dashboards", "Learning Logs"],
    logo: "/assets/clients/asude.png",
    services: ["web-development", "custom-software-development"],
  },
  {
    slug: "safa-ledgher",
    title: "Safa — LedgHer",
    client: "Safa India",
    type: "Mobile Platform",
    categories: ["mobile"],
    summary:
      "Equipping entrepreneurs and self-help groups with a secure, multilingual digital passbook app to track micro-loans, savings, and financial transactions.",
    description:
      "Equipping urban women entrepreneurs and self-help groups with a secure, digital passbook app to track micro-loans, savings, and financial transactions transparently.",
    highlights: [
      "Digital Micro-Passbooks & Automated Loan Tracking",
      "Multilingual Interface for accessible adoption",
      "Community Group Financial Reports",
    ],
    tags: ["Digital Passbooks", "Loan Tracking", "Multilingual UI"],
    logo: "/assets/clients/safa.png",
    services: ["mobile-app-development"],
  },
  {
    slug: "raithan-agro",
    title: "Raithan — Agro Solutions",
    client: "Raithan",
    type: "Mobile Marketplace",
    categories: ["mobile"],
    summary:
      "Bridging farmers, landowners, and equipment providers through an integrated mobile marketplace for machinery rentals and agricultural services.",
    description:
      "Bridging smallholder farmers, landowners, and equipment providers through an integrated mobile marketplace for farming machinery rentals and agricultural services.",
    highlights: [
      "Equipment Rental Booking & Farm Asset Management",
      "Verified Service Provider Directories",
      "Local Language Search & Scheduling",
    ],
    tags: ["Rental Booking", "Asset Management", "Local Language Search"],
    logo: "/assets/clients/raithan.jpg",
    services: ["mobile-app-development"],
  },
  {
    slug: "sitara-akka",
    title: "Sitara Akka",
    client: "Sitara Akka",
    type: "Web Platform & MIS",
    categories: ["web", "data"],
    summary:
      "Streamlining district-level administration by enabling coordinators to monitor institution performance, track progress, and generate automated reports.",
    description:
      "Streamlining district-level administration by enabling educators and administrators to monitor school performance, track student progress, and generate automated reports.",
    highlights: [
      "District-Level MIS & Student Growth Tracking",
      "Automated Report Generator for administrators",
      "Multi-School Performance Analytics",
    ],
    tags: ["District-Level MIS", "Automated Reports", "Multi-Unit Analytics"],
    logo: "/assets/clients/sitara-akka.png",
    services: ["web-development", "custom-software-development"],
  },
  {
    slug: "iam-wellbeing",
    title: "I am Wellbeing",
    client: "I Am Wellbeing",
    type: "Web Platform",
    categories: ["web"],
    summary:
      "Building an accessible, user-centric web platform to deliver mental health resources, structured resource hubs, and seamless session booking workflows.",
    description:
      "Building an accessible, user-centric web platform to deliver trauma-informed care, mental health resources, and seamless therapeutic support services.",
    highlights: [
      "Accessible Web Design & Trauma-Informed UX",
      "Structured Resource Library Hub",
      "Confidential Session Booking Workflows",
    ],
    tags: ["Accessible Web", "Resource Library", "Booking Workflows"],
    logo: "/assets/clients/iam-wellbeing.png",
    services: ["web-development"],
  },
  {
    slug: "umeed",
    title: "Umeed",
    client: "Umeed",
    type: "Web Portal",
    categories: ["web"],
    summary:
      "Engaging web platform showcasing regional programs across Telangana with cohort registration workflows, career trackers, and clean storytelling layouts.",
    description:
      "Engaging web platform showcasing programs across Telangana with cohort registration workflows, career pathway trackers, and clean storytelling layouts.",
    highlights: [
      "Program Showcase Portals & Storytelling Layouts",
      "Cohort Registration Forms & Intake Workflows",
      "Career Pathway & Placement Trackers",
    ],
    tags: ["Program Portals", "Cohort Registration", "Pathway Trackers"],
    logo: "/assets/clients/umeed.png",
    services: ["web-development"],
  },
  {
    slug: "tims-techno-group",
    title: "TIMS — Techno Group",
    client: "Techno Group of Institutions",
    type: "Institutional Portal",
    categories: ["web"],
    summary:
      "Designed and deployed an AICTE-approved institutional portal with high-converting admission funnels, placement hubs, and interactive program showcases.",
    description:
      "Designed and deployed an AICTE-approved institutional portal with high-converting admission funnels, placement hubs, and interactive program showcases.",
    highlights: [
      "Institutional Admissions Engine & Lead Capture",
      "Academic Program Showcase & Placement Gateway",
      "Mobile-First Campus Portal Architecture",
    ],
    tags: ["Admissions Engine", "Placement Gateway", "Mobile-First Portal"],
    logo: "/assets/clients/techno-group.png",
    services: ["web-development"],
  },
  {
    slug: "codeguru-lms",
    title: "CodeGuru — Barabari LMS",
    client: "The Barabari Collective",
    type: "EdTech & LMS",
    categories: ["web", "data"],
    summary:
      "Engineered a responsive Learning Management System delivering outcome-driven technical training, multi-role cohort access, and real-time progress analytics.",
    description:
      "Engineered a responsive Learning Management System designed to deliver outcome-driven tech education, multi-role cohort management, and real-time progress tracking.",
    highlights: [
      "Interactive LMS Engine & Multi-Role Portal Access",
      "Cohort, Assignment & Skill Tracking",
      "Talent Readiness & Placement Analytics",
    ],
    tags: ["Interactive LMS", "Multi-Role Access", "Skill Analytics"],
    logo: "/assets/logo-mark.png",
    services: ["web-development", "custom-software-development"],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function projectsForService(serviceSlug: string) {
  return projects.filter((p) => p.services.includes(serviceSlug));
}

/** Only the fields a card needs, so pages don't send full copy to the browser. */
export const projectCards = projects.map(({ slug, title, type, summary, tags, categories }) => ({
  slug,
  title,
  type,
  summary,
  tags,
  categories,
}));
