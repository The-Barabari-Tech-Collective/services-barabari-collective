import Image from "next/image";
import Link from "next/link";
import { clients, deliverySteps, faqs, rotatingCapabilities, techCapabilities } from "@/content/home";
import { services } from "@/content/services";
import { DiscussProjectButton } from "./ProjectModal";
import { LeadForm } from "./LeadForm";
import { RotatingWord } from "./RotatingWord";

export function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-media" aria-hidden="true">
        <div className="hero-bg-img">
          <Image
            src="/assets/hero-team.jpg"
            alt=""
            fill
            priority
            sizes="(max-width: 980px) 100vw, 58vw"
            style={{ objectFit: "cover" }}
          />
        </div>
        <div className="hero-gradient-overlay"></div>
        <svg className="hero-hex-shape" viewBox="0 0 200 200" fill="none">
          <polygon points="100,8 184,54 184,146 100,192 16,146 16,54" stroke="#FDCB36" strokeOpacity="0.24" strokeWidth="2" />
          <polygon points="100,28 166,64 166,136 100,172 34,136 34,64" stroke="#FFFFFF" strokeOpacity="0.14" strokeWidth="1.5" />
        </svg>
      </div>

      <div className="container hero-grid">
        <div className="hero-content">
          <p className="hero-eyebrow">
            <span className="eyebrow-line" aria-hidden="true"></span>
            THE BARABARI COLLECTIVE
          </p>

          <h1 className="hero-title">
            <span className="hero-line-1">
              Engineering <RotatingWord words={rotatingCapabilities} />
            </span>
            <span className="hero-line-2">Systems Built to Last</span>
          </h1>

          <p className="hero-subtitle">
            We&apos;re more than a delivery team — we&apos;re your long-term engineering partner, building ambitious
            software and AI together, standing alongside you as it grows, and turning bold ideas into lasting solutions.
          </p>

          <div className="hero-actions">
            <DiscussProjectButton className="btn btn-yellow">
              Discuss your project <span aria-hidden="true">↗</span>
            </DiscussProjectButton>
            <Link href="/#services" className="btn btn-outline-white">
              Explore services <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        <aside className="hero-glass-panel" aria-label="Studio highlights">
          <div className="glass-badge">CO-DEVELOPMENT STUDIO</div>
          <div className="glass-stat-row">
            <div className="glass-stat">
              <strong>Concept → Live</strong>
              <span>End-to-End Delivery</span>
            </div>
            <div className="glass-stat">
              <strong>Scale-Ready</strong>
              <span>Team Absorption</span>
            </div>
          </div>
          <p className="glass-note">
            Product strategy, UI/UX, full-stack engineering, and dedicated team scaling under one roof.
          </p>
        </aside>
      </div>
    </section>
  );
}

export function TechMarquee() {
  const group = (hidden: boolean) => (
    <ul className="marquee-group" aria-hidden={hidden || undefined}>
      {techCapabilities.map((t) => (
        <li key={t} className="tech-pill">
          {t}
        </li>
      ))}
    </ul>
  );
  return (
    <section className="tech-marquee-bar" aria-label="Technology capabilities">
      <div className="marquee-track">
        {group(false)}
        {group(true)}
      </div>
    </section>
  );
}

/** `anchor` sets the section id; pass it only on the home page (see note in ContactSection). */
export function ClientsMarquee({ anchor }: { anchor?: string }) {
  const group = (hidden: boolean) => (
    <ul className="clients-group" aria-hidden={hidden || undefined}>
      {clients.map((c) => (
        <li key={c.name} className="client-logo-card">
          <Image
            src={c.logo}
            alt={hidden ? "" : c.name}
            width={c.width}
            height={c.height}
            sizes="180px"
            className={c.fit}
          />
        </li>
      ))}
    </ul>
  );
  return (
    <section className="clients-section" id={anchor} aria-label="Previous clients and partners">
      <div className="container clients-header">
        <p className="clients-eyebrow">TRUSTED ACROSS INDUSTRIES &amp; GROWING TEAMS</p>
        <h2 className="clients-title">
          Previous Clients &amp; Partners
        </h2>
      </div>

      <div className="clients-marquee-wrapper">
        <div className="clients-marquee-track">
          {group(false)}
          {group(true)}
        </div>
      </div>

      <div className="wave-divider" aria-hidden="true">
        <svg viewBox="0 0 1440 64" preserveAspectRatio="none">
          <path d="M0,32 C320,68 720,0 1120,38 C1280,52 1380,44 1440,28 L1440,64 L0,64 Z" fill="#FFFDF4" />
        </svg>
      </div>
    </section>
  );
}

export function BeyondSection() {
  return (
    <section className="beyond-section">
      <div className="beyond-top">
        <div className="container">
          <h2 className="beyond-title">
            But what happens when your
            <br />
            tech project ends?
          </h2>
          <p className="beyond-subtitle">Do you get left stranded, or do you gain a self-sustaining solution?</p>
        </div>
      </div>

      <div className="beyond-band beyond-band-1">
        <div className="container beyond-band-inner beyond-band-right">
          <p className="beyond-lead">
            We don&apos;t just build systems and walk away. We act as your co-development studio from{" "}
            <strong>concept creation to deployment</strong>—giving you true strategic partnership beyond standard vendor
            development.
          </p>
          <div className="beyond-shield-wrap" aria-hidden="true">
            <div className="beyond-shield-card">
              <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="#FDCB36" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      <div className="beyond-band beyond-band-2">
        <div className="container beyond-band-inner beyond-band-spaced">
          <div className="beyond-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="38" height="38" fill="none" stroke="#344499" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
          </div>
          <div className="beyond-copy">
            <h3>Full-Time Absorption (Scale Your In-House Team)</h3>
            <p>
              Don&apos;t stay dependent on external agencies. Seamlessly absorb our project developers or designers as
              interns or full-time team members to lead your tech from within.
            </p>
          </div>
        </div>
      </div>

      <div className="beyond-band beyond-band-3">
        <div className="container beyond-band-inner beyond-band-spaced">
          <div className="beyond-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="38" height="38" fill="none" stroke="#344499" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
          </div>
          <div className="beyond-copy">
            <h3>Long-Term Support &amp; Maintenance</h3>
            <p>
              Enjoy peace of mind with extendable maintenance contracts that keep your custom databases, workflows, and
              apps secure year after year.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ApproachSection({ anchor }: { anchor?: string }) {
  return (
    <section className="section approach-section" id={anchor}>
      <div className="approach-blob" aria-hidden="true"></div>
      <div className="container approach-layout">
        <div className="approach-sticky">
          <p className="section-eyebrow">HOW WE DELIVER</p>
          <h2 className="section-title">
            Technology Built Around Clarity, Speed &amp; Ownership
          </h2>
          <p className="section-desc">
            We combine senior technical architecture with dedicated product engineering squads—delivering dependable
            software with clean documentation and zero vendor lock-in.
          </p>
          <ul className="approach-pill-row">
            <li className="shape-pill">Clear Blueprints</li>
            <li className="shape-pill">Zero Vendor Lock-In</li>
            <li className="shape-pill">Scalable UX</li>
          </ul>
        </div>

        <ol className="timeline-list">
          {deliverySteps.map((step, i) => (
            <li className="timeline-item" key={step.title}>
              <div className="timeline-node" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </div>
              <div className="timeline-body">
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Native <details> elements: the answers are in the HTML and work without JavaScript. */
export function FaqSection({ anchor }: { anchor?: string }) {
  return (
    <section className="section faq-section" id={anchor}>
      <div className="container faq-layout">
        <div className="faq-intro">
          <p className="section-eyebrow">FREQUENTLY ASKED QUESTIONS</p>
          <h2 className="section-title">
            Everything You Need to Know Before We Start
          </h2>
          <p className="section-desc">
            Clear answers about how we scope projects, protect your code ownership, and support your team after launch.
          </p>
        </div>

        <div className="faq-list">
          {faqs.map((faq, i) => (
            <details className="faq-item" key={faq.q} open={i === 0}>
              <summary className="faq-question">
                <span>{faq.q}</span>
                <span className="faq-toggle" aria-hidden="true"></span>
              </summary>
              <div className="faq-answer">
                <p>{faq.a}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Next.js keeps up to three visited pages in the document (hidden) so the back
 * button restores them. Fixed ids would then exist more than once, and a link
 * to /#contact could scroll to a hidden copy. So section ids are passed in as
 * `anchor` by the home page only, and form fields use React's useId.
 */
export function ContactSection({ defaultService, anchor }: { defaultService?: string; anchor?: string }) {
  return (
    <section className="section contact-section" id={anchor}>
      <div className="contact-wave-top" aria-hidden="true">
        <svg viewBox="0 0 1440 56" preserveAspectRatio="none">
          <path d="M0,0 L1440,0 L1440,28 C1120,62 640,4 0,44 Z" fill="#FFFFFF" />
        </svg>
      </div>
      <div className="container contact-box">
        <div className="contact-copy">
          <p className="hero-eyebrow">
            <span className="eyebrow-line" aria-hidden="true"></span>
            LET&apos;S BUILD TOGETHER
          </p>
          <h2>Ready to build something that lasts?</h2>
          <p>
            Share where you are in your roadmap—from early technical consulting to full-scale product engineering—and
            we&apos;ll respond within one business day.
          </p>
        </div>

        <LeadForm
          variant="inline"
          source="contact-section"
          serviceOptions={services.map((s) => s.title)}
          defaultService={defaultService}
        />
      </div>
    </section>
  );
}
