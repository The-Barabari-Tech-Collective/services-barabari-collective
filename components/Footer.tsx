import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import { DiscussProjectButton } from "./ProjectModal";

// Evaluated when the server starts (or at build), not on every render.
const year = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-col footer-brand-col">
          <Link href="/" className="footer-brand">
            <Image src={site.logoMark} alt="" width={34} height={38} />
            <span>{site.name}</span>
          </Link>
          <p className="footer-tagline">{site.tagline}</p>
          <p className="footer-location">
            {site.address.locality}, {site.address.city}
          </p>
        </div>

        <div className="footer-col">
          <h2 className="footer-heading">Explore</h2>
          <ul className="footer-nav-list">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/services">Services</Link></li>
            <li><Link href="/work">Selected Work</Link></li>
            <li><Link href="/#approach">How We Deliver</Link></li>
            <li><Link href="/#faq">FAQs</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h2 className="footer-heading">Collaborate</h2>
          <ul className="footer-nav-list">
            <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
            <li><a href={`tel:${site.phone}`}>{site.phoneDisplay}</a></li>
            <li>
              <a href={site.mainSiteUrl} target="_blank" rel="noopener noreferrer">
                barabaricollective.org ↗
              </a>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h2 className="footer-heading">Connect</h2>
          <div className="footer-socials">
            <a href={site.social.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn ↗
            </a>
            <a href={site.social.x} target="_blank" rel="noopener noreferrer">
              X / Twitter ↗
            </a>
          </div>
          <DiscussProjectButton className="btn btn-yellow btn-sm footer-cta-btn">Discuss a project ↗</DiscussProjectButton>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>
            &copy; {year} {site.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
