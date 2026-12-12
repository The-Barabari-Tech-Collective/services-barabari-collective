# The Barabari Collective — Services Site

The client-facing site for **services.barabaricollective.org**: what we offer, the work we've done, and a way for prospective clients to reach us.

Built with **Next.js 16** (App Router, TypeScript). Every page is generated as static HTML at build time, so it is fast and fully readable by search engines and link-preview bots. The only server code is the form endpoint, which stores each inquiry in MongoDB and emails the team.

## Quick start

```bash
npm install
cp .env.example .env.local   # optional for local work, see below
npm run dev                   # http://localhost:3000
```

With no environment variables set, the site runs normally and form submissions are printed to the terminal instead of being stored or emailed (development only; in production the form refuses to pretend it worked).

Useful scripts: `npm run build`, `npm start`, `npm run lint`, `npm run typecheck`.

Requires Node.js 20.9 or newer.

## Editing content

All copy lives in typed data files, not in page markup:

| What | File |
| --- | --- |
| Services (title, summary, page copy, deliverables, image) | `content/services.ts` |
| Projects / case studies | `content/projects.ts` |
| Client logos, FAQs, delivery steps, hero words | `content/home.ts` |
| Company name, contact details, social links | `lib/site.ts` |

Adding a service or project to these lists automatically creates its page, its social preview image, its sitemap entry and its links. Images go in `public/assets/`.

Each project accepts an optional `liveUrl`; add one when the client is happy for it to be public, and the project page shows a "Visit live site" button.

## Pages

| URL | Notes |
| --- | --- |
| `/` | Home: hero, services, selected work, approach, FAQs, contact |
| `/services`, `/services/<slug>` | All services, one page per service |
| `/work`, `/work/<slug>` | All projects, one page per project |
| `/sitemap.xml`, `/robots.txt` | Generated from the content files |
| `/api/leads` | `POST` only: receives the two contact forms |

## SEO and link previews

- Each page has its own title, description and canonical URL (`lib/metadata.ts`).
- Each page has a generated 1200×630 preview image (`opengraph-image.tsx` files, layout in `lib/og/render.tsx`), used by WhatsApp, LinkedIn, Slack, X and others. They're kept under ~150 KB because WhatsApp drops larger ones.
- Structured data (schema.org JSON-LD): organization, website, FAQ, services, projects and breadcrumbs.
- Unknown `/services/…` and `/work/…` URLs return a real HTTP 404 (`proxy.ts`).
- `robots.txt` blocks indexing on Vercel preview deployments, and on any server with `NO_INDEX=true`.

After launch: add the site to Google Search Console and submit `https://services.barabaricollective.org/sitemap.xml`, and check a few links with the [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/) to confirm previews render.

## Leads (contact forms)

Both forms (the inline contact section and the "Discuss a project" popup) send to `POST /api/leads`, which:

1. Validates the input with zod (`lib/leads/schema.ts`). Bad input returns per-field errors shown under each field.
2. Silently drops submissions that fill the hidden honeypot field (spam bots).
3. Rate-limits each IP to 5 submissions per 10 minutes (`lib/server/rate-limit.ts`).
4. Saves the lead to MongoDB, then emails it to `LEADS_EMAIL_TO` with Reply-To set to the client.

The request succeeds if either the database save or the email works, so a lead isn't lost when one of them is down. If both fail, the visitor is asked to email us directly.

### The `leads` collection (contract for the admin side)

```ts
{
  _id: ObjectId,
  name: string,
  email: string,              // lowercased
  service: string | null,     // a service title from content/services.ts
  message: string,            // stored as typed: escape it when displaying
  source: "contact-section" | "project-modal",
  page: string | null,        // path the form was sent from
  status: "new" | "contacted" | "qualified" | "won" | "lost" | "spam",
  notes: { text, author, createdAt }[],
  notification: { emailSentAt: Date | null, emailError: string | null },
  meta: { userAgent: string | null, referrer: string | null },
  createdAt: Date,
  updatedAt: Date
}
```

Indexes on `createdAt`, `status + createdAt` and `email` are created automatically. The type lives in `lib/server/leads.ts`; add fields freely, but don't rename these.

## Deploying

### Vercel

1. Import the GitHub repo in Vercel (framework preset: Next.js).
2. Add the environment variables from `.env.example` for the Production environment.
3. Point `services.barabaricollective.org` at the project (Settings → Domains).

On Vercel, the rate limiter only applies per serverless instance; move it to a shared store (e.g. Upstash Redis) if spam gets through.

### VPS (Node.js server)

`next.config.ts` sets `output: "standalone"`, which builds a self-contained server:

```bash
npm ci
npm run build
cp -r public .next/standalone/ && cp -r .next/static .next/standalone/.next/
# run with the environment variables set (systemd, pm2, Docker, ...):
PORT=3000 HOSTNAME=127.0.0.1 node .next/standalone/server.js
```

Put nginx (or Caddy) in front for HTTPS. Pass the original host and client IP through so the rate limiter sees real addresses:

```nginx
location / {
  proxy_pass http://127.0.0.1:3000;
  proxy_set_header Host $host;
  proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
  proxy_set_header X-Forwarded-Proto $scheme;
}
```

Build needs internet access once, to download the Google Fonts that Next.js then serves from the site itself.

## Notes for developers

- **Next.js 16 differs from older versions.** Read the bundled docs in `node_modules/next/dist/docs/` before changing framework-level code (see `AGENTS.md`). Notably, `middleware.ts` is now `proxy.ts`, and Cache Components is on.
- **Visited pages stay in the document.** With Cache Components, Next.js keeps up to three visited pages mounted but hidden, so the back button restores them. Don't hard-code `id`s in components that appear on several pages: use React's `useId`, or pass anchors in from the home page only (see `ContactSection`). End-to-end tests should use `getByRole` or filter for visible elements.
- **Icons** are plain SVG data copied from Lucide (`components/icon-data.ts`) so they render without client JavaScript and inside preview images.
- **Preview image fonts** are bundled in `lib/og/fonts/` (Plus Jakarta Sans, SIL Open Font License).
- `public/assets/services/social-media.jpg` is a branded placeholder graphic. Replace it with a real photo when one is available (800×600 or larger).
