import { ServicesExplorer, WorkExplorer } from "@/components/Explorers";
import { JsonLd } from "@/components/JsonLd";
import {
  ApproachSection,
  BeyondSection,
  ClientsMarquee,
  ContactSection,
  FaqSection,
  Hero,
  TechMarquee,
} from "@/components/sections";
import { faqs } from "@/content/home";
import { projectCards, projectCategories } from "@/content/projects";
import { serviceCards, serviceCategories } from "@/content/services";

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <TechMarquee />
      <ClientsMarquee anchor="clients" />

      <section className="section services-section" id="services">
        <div className="container">
          <ServicesExplorer
            services={serviceCards}
            categories={serviceCategories}
            intro={
              <div>
                <p className="section-eyebrow">OUR SERVICES</p>
                <h2 className="section-title">
                  End-to-End Digital, Creative &amp; Engineering Services
                </h2>
                <p className="section-desc">
                  Combining strategy, design, content, and software engineering to build reliable, user-centric systems
                  tailored to your operational workflows and long-term roadmap.
                </p>
              </div>
            }
          />
        </div>
      </section>

      <section className="section work-section" id="work">
        <div className="container">
          <WorkExplorer
            projects={projectCards}
            categories={projectCategories}
            intro={
              <div>
                <p className="section-eyebrow">SELECTED WORK</p>
                <h2 className="section-title">
                  Technology Trusted Across Sectors
                </h2>
                <p className="section-desc">
                  Production web platforms, offline-first mobile apps, and real-time analytics portals built for
                  organizations operating at scale.
                </p>
              </div>
            }
          />
        </div>
      </section>

      <BeyondSection />
      <ApproachSection anchor="approach" />
      <FaqSection anchor="faq" />
      <ContactSection anchor="contact" />
      <JsonLd data={faqJsonLd} />
    </>
  );
}
