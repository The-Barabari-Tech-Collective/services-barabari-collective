import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <PageHero
      crumbs={[{ name: "Home", path: "/" }]}
      eyebrow="404"
      title="We couldn't find that page"
      lead="The link may be outdated, or the page may have moved. Here are some good places to start."
      actions={
        <>
          <Link href="/services" className="btn btn-yellow">
            Explore services <span aria-hidden="true">→</span>
          </Link>
          <Link href="/work" className="btn btn-outline-white">
            See our work <span aria-hidden="true">→</span>
          </Link>
        </>
      }
    />
  );
}
