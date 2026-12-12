"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";
import { DiscussProjectButton } from "./ProjectModal";
import { ServiceIcon } from "./ServiceIcon";

const navLinks = [
  { href: "/#clients", label: "Clients", section: "clients" },
  { href: "/#work", label: "Work", section: "work" },
  { href: "/#approach", label: "Approach", section: "approach" },
  { href: "/#faq", label: "FAQs", section: "faq" },
  { href: "/#contact", label: "Contact", section: "contact" },
];

const homeSections = ["home", "clients", "services", "work", "approach", "faq", "contact"];

/** Which section of the home page is in view, so the nav can highlight it. */
function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState("home");

  useEffect(() => {
    if (!enabled) return;
    const elements = homeSections
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) setActive(visible[visible.length - 1]!.target.id);
      },
      // A section counts as "current" when it crosses a band near the top of the viewport.
      { rootMargin: "-35% 0px -60% 0px" },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [enabled]);

  return active;
}

type ServiceLink = { slug: string; title: string };

/** Receives only slugs and titles, so the full service copy isn't shipped to the browser. */
export function Header({ services }: { services: ServiceLink[] }) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const activeSection = useActiveSection(isHome);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLLIElement>(null);

  const current = isHome
    ? activeSection
    : pathname.startsWith("/services")
      ? "services"
      : pathname.startsWith("/work")
        ? "work"
        : "";

  // Close the services dropdown on outside click or Escape.
  useEffect(() => {
    if (!dropdownOpen) return;
    const onClick = (e: MouseEvent) => {
      if (!dropdownRef.current?.contains(e.target as Node)) setDropdownOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDropdownOpen(false);
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [dropdownOpen]);

  const closeAll = () => {
    setMenuOpen(false);
    setDropdownOpen(false);
  };

  const linkClass = (section: string) => `nav-link${current === section ? " active" : ""}`;
  const ariaCurrent = (section: string) => (current === section ? ("location" as const) : undefined);

  return (
    <header className="site-header">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className="container header-inner">
        <Link href="/" className="brand-logo" aria-label={`${site.name} home`} onClick={closeAll}>
          <Image src={site.logo} alt={site.name} width={621} height={100} className="brand-logo-img" priority />
        </Link>

        <button
          type="button"
          className="mobile-menu-btn"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          aria-controls="mainNav"
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav className={`main-nav${menuOpen ? " open" : ""}`} id="mainNav" aria-label="Primary navigation">
          <ul className="nav-list">
            <li>
              <Link href="/" className={linkClass("home")} aria-current={ariaCurrent("home")} onClick={closeAll}>
                Home
              </Link>
            </li>
            <li className="nav-dropdown" ref={dropdownRef}>
              <button
                type="button"
                className={`${linkClass("services")} dropdown-toggle`}
                aria-expanded={dropdownOpen}
                aria-controls="servicesDropdownMenu"
                onClick={() => setDropdownOpen((o) => !o)}
              >
                Services <span className="chevron" aria-hidden="true">▾</span>
              </button>
              <div className={`mega-dropdown${dropdownOpen ? " open" : ""}`} id="servicesDropdownMenu">
                <div className="mega-dropdown-label">EXPLORE OUR SERVICES</div>
                <ul className="mega-dropdown-grid">
                  {services.map((s) => (
                    <li key={s.slug}>
                      <Link href={`/services/${s.slug}`} onClick={closeAll}>
                        <span className="dd-icon">
                          <ServiceIcon slug={s.slug} size={15} />
                        </span>
                        {s.title}
                      </Link>
                    </li>
                  ))}
                </ul>
                <div className="mega-dropdown-footer">
                  <Link href="/services" onClick={closeAll}>
                    View all services <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </li>
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={linkClass(link.section)}
                  aria-current={ariaCurrent(link.section)}
                  onClick={closeAll}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <DiscussProjectButton className="btn btn-primary btn-nav">
            Discuss a project <span aria-hidden="true">↗</span>
          </DiscussProjectButton>
        </nav>
      </div>
    </header>
  );
}
