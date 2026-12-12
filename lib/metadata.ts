import type { Metadata } from "next";
import { site } from "./site";

/**
 * Next.js merges metadata shallowly: a page that sets `openGraph` replaces the
 * layout's `openGraph` entirely. Every page builds its metadata here so no
 * field (site name, locale, card type) is silently dropped.
 *
 * Preview images come from the opengraph-image.tsx files, which Next.js
 * applies automatically as long as `images` is not set here.
 */
export function pageMetadata({
  title,
  description,
  path,
  type = "website",
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  /** Use the title as-is instead of appending "| The Barabari Collective". */
  absoluteTitle?: boolean;
}): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${site.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      url: path,
      siteName: site.name,
      locale: "en_IN",
      title: fullTitle,
      description,
    },
    twitter: {
      card: "summary_large_image",
      site: site.social.xHandle,
      title: fullTitle,
      description,
    },
  };
}
