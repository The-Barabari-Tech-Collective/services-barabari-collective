import { NextResponse, type NextRequest } from "next/server";
import { projects } from "@/content/projects";
import { services } from "@/content/services";

/**
 * Unknown /services/<slug> and /work/<slug> URLs must return HTTP 404.
 * With Cache Components, a page that calls notFound() has already started
 * streaming with status 200 (a "soft 404"), so the check happens here, before
 * rendering. Unknown slugs are rewritten to a path no route matches, which
 * renders app/not-found.tsx with a real 404 status.
 */
const known = {
  services: new Set(services.map((s) => s.slug)),
  work: new Set(projects.map((p) => p.slug)),
};

export function proxy(request: NextRequest) {
  const [, section, slug] = request.nextUrl.pathname.split("/") as [string, "services" | "work", string | undefined];
  if (slug && !known[section].has(slug)) {
    return NextResponse.rewrite(new URL("/__not-found", request.url));
  }
}

export const config = {
  matcher: ["/services/:slug/:rest*", "/work/:slug/:rest*"],
};
