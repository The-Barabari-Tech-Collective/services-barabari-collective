import type { Metadata } from "next";
import { ServicesExplorer } from "@/components/Explorers";
import { breadcrumbJsonLd, JsonLd, organizationId } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { DiscussProjectButton } from "@/components/ProjectModal";
import { ApproachSection, ContactSection } from "@/components/sections";
import { serviceCards, serviceCategories, services } from "@/content/services";
import { pageMetadata } from "@/lib/metadata";
import { absoluteUrl } from "@/lib/site";

const title = "Services";
const description =
  "Branding, web and mobile development, UI/UX, cloud, automation, IT consulting and support: end-to-end digital, creative and engineering services from The Barabari Collective.";

export const metadata: Metadata = pageMetadata({ title, description, path: "/services" });

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumbs={crumbs}
        eyebrow="OUR SERVICES"
        title="End-to-End Digital, Creative & Engineering Services"
        lead="Combining strategy, design, content, and software engineering to build reliable, user-centric systems tailored to your operational workflows and long-term roadmap."
        actions={
          <DiscussProjectButton className="btn btn-yellow">
            Discuss your project <span aria-hidden="true">↗</span>
          </DiscussProjectButton>
        }
      />

      <section className="section services-section" aria-label="All services">
        <div className="container">
          <ServicesExplorer services={serviceCards} categories={serviceCategories} headingLevel={2} />
        </div>
      </section>

      <ApproachSection />
      <ContactSection />

      <JsonLd
        data={[
          breadcrumbJsonLd(crumbs),
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Services by The Barabari Collective",
            itemListElement: services.map((s, i) => ({
              "@type": "ListItem",
              position: i + 1,
              url: absoluteUrl(`/services/${s.slug}`),
              name: s.title,
            })),
            provider: { "@id": organizationId },
          },
        ]}
      />
    </>
  );
}
