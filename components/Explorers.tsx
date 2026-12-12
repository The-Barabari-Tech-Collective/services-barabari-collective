"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import type { Service, ServiceCategory } from "@/content/services";
import type { Project, ProjectCategory } from "@/content/projects";
import { ProjectCard, ServiceCard } from "./Cards";
import { DiscussProjectButton } from "./ProjectModal";

type FilterOption<T extends string> = { value: T | "all"; label: string };

function FilterButtons<T extends string>({
  options,
  value,
  onChange,
  label,
}: {
  options: FilterOption<T>[];
  value: T | "all";
  onChange: (v: T | "all") => void;
  label: string;
}) {
  return (
    <div className="filter-tabs" role="group" aria-label={label}>
      {options.map((opt) => (
        <button
          key={opt.value}
          type="button"
          className={`filter-tab${value === opt.value ? " active" : ""}`}
          aria-pressed={value === opt.value}
          onClick={() => onChange(opt.value)}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}

type ExplorerService = Pick<Service, "slug" | "title" | "summary" | "image" | "imageAlt" | "category">;

export function ServicesExplorer({
  intro,
  services,
  categories,
  headingLevel = 3,
}: {
  intro?: ReactNode;
  services: ExplorerService[];
  categories: Record<ServiceCategory, string>;
  headingLevel?: 2 | 3;
}) {
  const [filter, setFilter] = useState<ServiceCategory | "all">("all");
  const visible = filter === "all" ? services : services.filter((s) => s.category === filter);

  // The "not sure?" card fills the empty cells of the last row, so the grid never ends on a lone card.
  const fill = (cols: number) => (visible.length % cols === 0 ? cols : cols - (visible.length % cols));
  const ctaStyle = { "--span-3": fill(3), "--span-2": fill(2) } as CSSProperties;

  return (
    <>
      <div className="section-header">
        {intro}
        <FilterButtons
          label="Filter services"
          value={filter}
          onChange={setFilter}
          options={[
            { value: "all", label: "All Services" },
            ...(Object.entries(categories) as [ServiceCategory, string][]).map(([value, label]) => ({ value, label })),
          ]}
        />
      </div>
      <div className="services-grid">
        {visible.map((service) => (
          <ServiceCard key={service.slug} service={service} headingLevel={headingLevel} />
        ))}
        <aside className="service-cta-card" style={ctaStyle}>
          <div>
            <p className="section-eyebrow">NOT SURE WHERE TO START?</p>
            <p className="service-cta-title">Tell us what you&apos;re trying to build.</p>
            <p className="service-cta-text">
              Many clients begin with a technical assessment and discovery sprint. We&apos;ll recommend the right mix of
              services, milestones, and costs before you commit.
            </p>
          </div>
          <DiscussProjectButton className="btn btn-yellow">
            Discuss your project <span aria-hidden="true">↗</span>
          </DiscussProjectButton>
        </aside>
      </div>
    </>
  );
}

type ExplorerProject = Pick<Project, "slug" | "title" | "type" | "summary" | "tags" | "categories">;

export function WorkExplorer({
  intro,
  projects,
  categories,
  headingLevel = 3,
}: {
  intro?: ReactNode;
  projects: ExplorerProject[];
  categories: Record<ProjectCategory, string>;
  headingLevel?: 2 | 3;
}) {
  const [filter, setFilter] = useState<ProjectCategory | "all">("all");
  const visible = filter === "all" ? projects : projects.filter((p) => p.categories.includes(filter));

  return (
    <>
      <div className="section-header">
        {intro}
        <FilterButtons
          label="Filter projects by platform"
          value={filter}
          onChange={setFilter}
          options={[
            { value: "all", label: "All Projects" },
            ...(Object.entries(categories) as [ProjectCategory, string][]).map(([value, label]) => ({ value, label })),
          ]}
        />
      </div>
      <div className="projects-grid">
        {visible.map((project) => (
          <ProjectCard key={project.slug} project={project} headingLevel={headingLevel} />
        ))}
      </div>
    </>
  );
}
