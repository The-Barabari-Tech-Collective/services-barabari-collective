import Image from "next/image";
import Link from "next/link";
import type { Service } from "@/content/services";
import type { Project } from "@/content/projects";
import { ServiceIcon } from "./ServiceIcon";

type CardService = Pick<Service, "slug" | "title" | "summary" | "image" | "imageAlt">;
type CardProject = Pick<Project, "slug" | "title" | "type" | "summary" | "tags">;

export function ServiceCard({ service, headingLevel = 3 }: { service: CardService; headingLevel?: 2 | 3 }) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <article className="service-card">
      <div className="service-img-wrap">
        <Image
          src={service.image}
          alt={service.imageAlt}
          fill
          sizes="(max-width: 720px) 100vw, (max-width: 980px) 50vw, 380px"
        />
      </div>
      <div className="service-body">
        <span className="service-icon-badge">
          <ServiceIcon slug={service.slug} />
        </span>
        <Heading>{service.title}</Heading>
        <p>{service.summary}</p>
        {/* The link stretches over the whole card (see .stretched-link), so the card is one click target. */}
        <Link href={`/services/${service.slug}`} className="service-link stretched-link">
          Explore service <span aria-hidden="true">→</span>
          <span className="visually-hidden">: {service.title}</span>
        </Link>
      </div>
    </article>
  );
}

export function ProjectCard({ project, headingLevel = 3 }: { project: CardProject; headingLevel?: 2 | 3 }) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <article className="project-card">
      <div className="project-top">
        <span className="project-type-badge">{project.type}</span>
        <Heading>{project.title}</Heading>
        <p>{project.summary}</p>
      </div>
      <ul className="project-tags" aria-label="Highlights">
        {project.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
      <Link href={`/work/${project.slug}`} className="service-link stretched-link">
        View Project <span aria-hidden="true">→</span>
        <span className="visually-hidden">: {project.title}</span>
      </Link>
    </article>
  );
}
