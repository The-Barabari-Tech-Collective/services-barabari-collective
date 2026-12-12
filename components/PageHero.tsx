import Link from "next/link";
import type { ReactNode } from "react";

export type Crumb = { name: string; path: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <ol>
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={item.path}>
              {last ? (
                <span aria-current="page">{item.name}</span>
              ) : (
                <Link href={item.path}>{item.name}</Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/** Blue header band used by every page except home, matching the home hero. */
export function PageHero({
  crumbs,
  eyebrow,
  title,
  lead,
  actions,
  aside,
  children,
}: {
  crumbs: Crumb[];
  eyebrow?: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  actions?: ReactNode;
  aside?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="page-hero">
      <svg className="hero-hex-shape" viewBox="0 0 200 200" fill="none" aria-hidden="true">
        <polygon points="100,8 184,54 184,146 100,192 16,146 16,54" stroke="#FDCB36" strokeOpacity="0.24" strokeWidth="2" />
        <polygon points="100,28 166,64 166,136 100,172 34,136 34,64" stroke="#FFFFFF" strokeOpacity="0.14" strokeWidth="1.5" />
      </svg>
      <div className={`container page-hero-grid${aside ? "" : " no-aside"}`}>
        <div className="page-hero-content">
          <Breadcrumbs items={crumbs} />
          {eyebrow ? (
            <p className="hero-eyebrow">
              <span className="eyebrow-line" aria-hidden="true"></span>
              {eyebrow}
            </p>
          ) : null}
          <h1 className="page-hero-title">{title}</h1>
          {lead ? <p className="hero-subtitle">{lead}</p> : null}
          {children}
          {actions ? <div className="hero-actions">{actions}</div> : null}
        </div>
        {aside ? <div className="page-hero-aside">{aside}</div> : null}
      </div>
    </section>
  );
}
