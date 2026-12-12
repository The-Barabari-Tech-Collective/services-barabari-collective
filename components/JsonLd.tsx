import { absoluteUrl, site } from "@/lib/site";

/** Structured data for search engines (schema.org), per the Next.js JSON-LD guide. */
export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export const organizationId = `${site.url}/#organization`;

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": organizationId,
  name: site.name,
  url: site.url,
  logo: absoluteUrl(site.logo),
  image: absoluteUrl("/opengraph-image"),
  description: site.tagline,
  email: site.email,
  telephone: site.phone,
  address: {
    "@type": "PostalAddress",
    addressLocality: `${site.address.locality}, ${site.address.city}`,
    addressRegion: site.address.region,
    addressCountry: site.address.country,
  },
  sameAs: [site.mainSiteUrl, site.social.linkedin, site.social.x],
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  name: site.name,
  url: site.url,
  publisher: { "@id": organizationId },
};

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
