import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectCard } from "@/components/Cards";
import { breadcrumbJsonLd, JsonLd, organizationId } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { DiscussProjectButton } from "@/components/ProjectModal";
import { ContactSection } from "@/components/sections";
import { ServiceIcon } from "@/components/ServiceIcon";
import { getProject, projects } from "@/content/projects";
import { getService } from "@/content/services";
import { pageMetadata } from "@/lib/metadata";
import { absoluteUrl } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return pageMetadata({
    title: `${project.title}: ${project.type}`,
    description: project.summary,
    path: `/work/${project.slug}`,
    type: "article",
  });
}

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  const projectServices = project.services.map(getService).filter((s) => s !== undefined);
  const otherWork = projects
    .filter((p) => p.slug !== project.slug)
    .sort(
      (a, b) =>
        // Most shared categories first, then original order.
        b.categories.filter((c) => project.categories.includes(c)).length -
        a.categories.filter((c) => project.categories.includes(c)).length,
    )
    .slice(0, 3);
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Work", path: "/work" },
    { name: project.title, path: `/work/${project.slug}` },
  ];

  return (
    <>
      <PageHero
        crumbs={crumbs}
        eyebrow={`PROJECT • ${project.type.toUpperCase()}`}
        title={project.title}
        lead={project.description}
        actions={
          <>
            <DiscussProjectButton className="btn btn-yellow">
              Build something similar <span aria-hidden="true">↗</span>
            </DiscussProjectButton>
            {project.liveUrl ? (
              <a href={project.liveUrl} className="btn btn-outline-white" target="_blank" rel="noopener noreferrer">
                Visit live site <span aria-hidden="true">↗</span>
              </a>
            ) : (
              <Link href="/work" className="btn btn-outline-white">
                All projects <span aria-hidden="true">→</span>
              </Link>
            )}
          </>
        }
        aside={
          project.logo ? (
            <div className="page-hero-logo">
              <Image src={project.logo} alt={`${project.client} logo`} width={320} height={200} sizes="320px" />
            </div>
          ) : undefined
        }
      >
        <ul className="project-tags page-hero-tags" aria-label="Highlights">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      </PageHero>

      <section className="section detail-section">
        <div className="container detail-grid">
          <div>
            <p className="section-eyebrow">WHAT WE BUILT</p>
            <h2 className="section-title">
              Key capabilities
            </h2>
            <ul className="check-list">
              {project.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <aside className="detail-aside" aria-label="Project details">
            <h2 className="detail-aside-title">Project details</h2>
            <dl className="detail-facts">
              <div>
                <dt>Client</dt>
                <dd>{project.client}</dd>
              </div>
              <div>
                <dt>Platform</dt>
                <dd>{project.type}</dd>
              </div>
              {projectServices.length > 0 && (
                <div>
                  <dt>Services</dt>
                  <dd>
                    <ul className="detail-service-links">
                      {projectServices.map((s) => (
                        <li key={s.slug}>
                          <Link href={`/services/${s.slug}`}>
                            <span className="dd-icon">
                              <ServiceIcon slug={s.slug} size={14} />
                            </span>
                            {s.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              )}
            </dl>
          </aside>
        </div>
      </section>

      <section className="section work-section">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="section-eyebrow">MORE WORK</p>
              <h2 className="section-title">
                Other projects
              </h2>
            </div>
          </div>
          <div className="projects-grid">
            {otherWork.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </div>
      </section>

      <ContactSection />

      <JsonLd
        data={[
          breadcrumbJsonLd(crumbs),
          {
            "@context": "https://schema.org",
            "@type": "CreativeWork",
            name: project.title,
            description: project.description,
            url: absoluteUrl(`/work/${project.slug}`),
            keywords: project.tags.join(", "),
            creator: { "@id": organizationId },
            ...(project.client !== "The Barabari Collective"
              ? { sourceOrganization: { "@type": "Organization", name: project.client } }
              : {}),
          },
        ]}
      />
    </>
  );
}
