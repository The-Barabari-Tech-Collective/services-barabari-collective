/**
 * Site-wide constants. The public URL drives canonical links, preview images,
 * the sitemap and structured data, so it must be the real production domain.
 */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://services.barabaricollective.org").replace(/\/$/, "");

export const site = {
  name: "The Barabari Collective",
  shortName: "Barabari Collective",
  title: "The Barabari Collective — Tech Services & Co-Development Studio",
  description:
    "We're more than a delivery team — we're your long-term engineering partner, building ambitious software and AI together.",
  tagline:
    "Co-development studio building scalable software, AI/ML systems, and digital brands for startups, businesses, and institutions.",
  url: siteUrl,
  mainSiteUrl: "https://barabaricollective.org",
  email: "info@barabaricollective.org",
  phone: "+918639322365",
  phoneDisplay: "+91 86393 22365",
  address: {
    locality: "Banjara Hills",
    city: "Hyderabad",
    region: "Telangana",
    country: "IN",
  },
  social: {
    linkedin: "https://www.linkedin.com/company/the-barabari-collective/",
    x: "https://x.com/BarabariOrg",
    xHandle: "@BarabariOrg",
  },
  logo: "/assets/barabari-logo.png",
  logoMark: "/assets/logo-mark.png",
} as const;

export function absoluteUrl(path = "/") {
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}
