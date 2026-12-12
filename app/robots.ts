import type { MetadataRoute } from "next";
import { absoluteUrl, siteUrl } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  // Preview and staging deployments should never be indexed. Vercel says which
  // deployment this is; on a VPS staging server, set NO_INDEX=true.
  const isProduction =
    process.env.NO_INDEX !== "true" &&
    (process.env.VERCEL_ENV ? process.env.VERCEL_ENV === "production" : process.env.NODE_ENV === "production");
  return {
    rules: isProduction ? { userAgent: "*", allow: "/", disallow: "/api/" } : { userAgent: "*", disallow: "/" },
    sitemap: absoluteUrl("/sitemap.xml"),
    host: siteUrl,
  };
}
