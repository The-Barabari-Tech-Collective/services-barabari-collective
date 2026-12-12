import type { Metadata } from "next";
import { WorkExplorer } from "@/components/Explorers";
import { breadcrumbJsonLd, JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { DiscussProjectButton } from "@/components/ProjectModal";
import { BeyondSection, ClientsMarquee, ContactSection } from "@/components/sections";
import { projectCards, projectCategories, projects } from "@/content/projects";
import { pageMetadata } from "@/lib/metadata";
import { absoluteUrl } from "@/lib/site";

const title = "Selected Work";
const description =
  "Production web platforms, offline-first mobile apps, and real-time analytics portals built by The Barabari Collective for organizations operating at scale.";

export const metadata: Metadata = pageMetadata({ title, description, path: "/work" });

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Work", path: "/work" },
];

export default function WorkPage() {
  return (
    <>
      <PageHero
        crumbs={crumbs}
        eyebrow="SELECTED WORK"
        title="Technology Trusted Across Sectors"
        lead="Production web platforms, offline-first mobile apps, and real-time analytics portals built for organizations operating at scale."
        actions={
          <DiscussProjectButton className="btn btn-yellow">
            Build something similar <span aria-hidden="true">↗</span>
          </DiscussProjectButton>
        }
      />

      <section className="section work-section" aria-label="All projects">
        <div className="container">
          <WorkExplorer projects={projectCards} categories={projectCategories} headingLevel={2} />
        </div>
      </section>

      <ClientsMarquee />
      <BeyondSection />
      <ContactSection />

      <JsonLd
        data={[
          breadcrumbJsonLd(crumbs),
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Selected work by The Barabari Collective",
            itemListElement: projects.map((p, i) => ({
              "@type": "ListItem",
              position: i + 1,
              url: absoluteUrl(`/work/${p.slug}`),
              name: p.title,
            })),
          },
        ]}
      />
    </>
  );
}
