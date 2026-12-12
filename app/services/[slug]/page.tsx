import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectCard, ServiceCard } from "@/components/Cards";
import { breadcrumbJsonLd, JsonLd, organizationId } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { DiscussProjectButton } from "@/components/ProjectModal";
import { ApproachSection, ContactSection } from "@/components/sections";
import { projectsForService } from "@/content/projects";
import { getService, serviceCategories, services } from "@/content/services";
import { pageMetadata } from "@/lib/metadata";
import { absoluteUrl, site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) return {};
  return pageMetadata({ title: service.title, description: service.summary, path: `/services/${service.slug}` });
}

const promises = [
  {
    title: "Co-development, not hand-off",
    body: "We work alongside your team from concept to deployment, with weekly demos and clear documentation.",
  },
  {
    title: "You own everything",
    body: "All custom code, configurations, databases, and design files belong to you, with zero proprietary lock-in.",
  },
  {
    title: "Support or absorb the team",
    body: "After launch, extend with a maintenance contract or bring the people who built it onto your in-house team.",
  },
];

export default async function ServicePage({ params }: Props) {
  const service = getService((await params).slug);
  if (!service) notFound();

  const relatedWork = projectsForService(service.slug).slice(0, 3);
  const relatedServices = services.filter((s) => s.category === service.category && s.slug !== service.slug).slice(0, 3);
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: service.title, path: `/services/${service.slug}` },
  ];

  return (
    <>
      <PageHero
        crumbs={crumbs}
        eyebrow={`SERVICE • ${serviceCategories[service.category].toUpperCase()}`}
        title={service.title}
        lead={service.description}
        actions={
          <>
            <DiscussProjectButton className="btn btn-yellow" service={service.title}>
              Discuss your project <span aria-hidden="true">↗</span>
            </DiscussProjectButton>
            <Link href="/services" className="btn btn-outline-white">
              All services <span aria-hidden="true">→</span>
            </Link>
          </>
        }
        aside={
          <div className="page-hero-image">
            <Image src={service.image} alt={service.imageAlt} fill priority sizes="(max-width: 980px) 100vw, 460px" />
          </div>
        }
      />

      <section className="section detail-section">
        <div className="container detail-grid">
          <div>
            <p className="section-eyebrow">WHAT&apos;S INCLUDED</p>
            <h2 className="section-title">
              What we deliver
            </h2>
            <ul className="check-list">
              {service.deliverables.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <aside className="detail-aside" aria-label="How we work">
            <h2 className="detail-aside-title">Why teams choose us</h2>
            <ul className="promise-list">
              {promises.map((p) => (
                <li key={p.title}>
                  <strong>{p.title}</strong>
                  <span>{p.body}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      {relatedWork.length > 0 && (
        <section className="section work-section">
          <div className="container">
            <div className="section-header">
              <div>
                <p className="section-eyebrow">SELECTED WORK</p>
                <h2 className="section-title">
                  {service.title} projects we&apos;ve delivered
                </h2>
              </div>
            </div>
            <div className="projects-grid">
              {relatedWork.map((p) => (
                <ProjectCard key={p.slug} project={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      <ApproachSection />

      {relatedServices.length > 0 && (
        <section className="section services-section">
          <div className="container">
            <div className="section-header">
              <div>
                <p className="section-eyebrow">{serviceCategories[service.category].toUpperCase()}</p>
                <h2 className="section-title">
                  Related services
                </h2>
              </div>
            </div>
            <div className="services-grid">
              {relatedServices.map((s) => (
                <ServiceCard key={s.slug} service={s} />
              ))}
            </div>
          </div>
        </section>
      )}

      <ContactSection defaultService={service.title} />

      <JsonLd
        data={[
          breadcrumbJsonLd(crumbs),
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: service.title,
            serviceType: service.title,
            description: service.description,
            url: absoluteUrl(`/services/${service.slug}`),
            image: absoluteUrl(service.image),
            provider: { "@id": organizationId, name: site.name },
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: `${service.title} deliverables`,
              itemListElement: service.deliverables.map((d) => ({
                "@type": "Offer",
                itemOffered: { "@type": "Service", name: d },
              })),
            },
          },
        ]}
      />
    </>
  );
}
