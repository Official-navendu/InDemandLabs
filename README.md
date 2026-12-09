# InDemand Labs — indemandlabs.com

Marketing website for **InDemand Labs**, a product engineering studio from India building web
apps, SaaS, AI automation, websites and mobile apps for clients worldwide.

- **Stack:** Next.js 16 (App Router, Cache Components) · React 19 · TypeScript (strict) ·
  Tailwind CSS v4 · Radix UI · Velite (MDX) · React Hook Form + Zod · Resend · Upstash
- **Output:** every page is prerendered as static HTML; the only server code is the contact form.
- **Lighthouse (mobile, production build):** 100 / 100 / 100 / 100 on all audited pages.

---

## Quick start

Requires Node.js 20.9+ and pnpm 10.

```bash
pnpm install
cp .env.example .env.local   # optional for local dev — the site runs without any keys
pnpm dev                     # http://localhost:3000
```

Without `RESEND_API_KEY`, contact-form submissions are logged to the terminal instead of emailed.

### Scripts

| Command                 | What it does                                                         |
| ----------------------- | -------------------------------------------------------------------- |
| `pnpm dev`              | Builds content, starts Next.js and rebuilds content on save          |
| `pnpm build`            | Production build (`velite build` → `next build`)                     |
| `pnpm start`            | Serves the production build                                          |
| `pnpm content`          | Rebuilds MDX content only (validates frontmatter)                    |
| `pnpm typecheck`        | Content + route types + `tsc`                                        |
| `pnpm lint`             | ESLint (Next.js core-web-vitals + TypeScript + React Compiler rules) |
| `pnpm format`           | Prettier (with Tailwind class sorting)                               |
| `pnpm test`             | Unit tests (Vitest): schema, rate limit, email escaping, formatting  |
| `pnpm test:e2e`         | End-to-end tests (Playwright) — run `pnpm build` first               |
| `pnpm audit:seo`        | SEO audit of every sitemap URL (needs `PORT=3100 pnpm start`)        |
| `pnpm audit:lighthouse` | Lighthouse mobile scores for key pages (needs the same server)       |

---

## Editing content (no code required)

### Blog posts, case studies, careers, legal pages — `content/`

Add or edit an `.mdx` file; the file name becomes the URL.

```
content/
  blog/      → /blog/<file-name>
  work/      → /work/<file-name>
  careers/   → /careers/<file-name>
  legal/     → /privacy, /terms
```

Frontmatter is validated at build time by [`velite.config.ts`](velite.config.ts). A wrong
category, industry, service or date **fails the build with a clear error** instead of shipping a
broken page.

**Blog post** (`content/blog/my-post.mdx`):

```mdx
---
title: How we cut cloud costs by 40%
description: One-sentence summary for search results and social cards (max 200 chars).
date: 2026-12-01
category: engineering # engineering | ai | product-design | guides  (src/data/blog.ts)
tags: [aws, cost]
featured: false
draft: false # true hides the post and 404s its URL
---

Your article in Markdown. You can use <Callout title="Note">…</Callout> and

<Stats items={[{ value: "40%", label: "Lower bill" }]} />.
```

**Case study** (`content/work/*.mdx`): `title`, `client`, `summary`, `industry`, `services`,
`year`, `duration`, `stack`, `metrics` (up to 4), `featured`, `order`, and `sample`.
Pages with `sample: true` show a "Sample" badge, are `noindex` and are excluded from the sitemap.

**Role** (`content/careers/*.mdx`): `title`, `department`, `location`, `remote`, `type`,
`experience`, `summary`, `datePosted`, optional `salary`/`validThrough`. Set `open: false` to close
a role (its URL then 404s). Each role emits JobPosting structured data for Google Jobs.

### Site copy and settings — `src/config` and `src/data`

| File                                             | Controls                                               |
| ------------------------------------------------ | ------------------------------------------------------ |
| `src/config/site.ts`                             | Company details, email, WhatsApp, booking URL, socials |
| `src/config/navigation.ts`                       | Header, mega-menu and footer links                     |
| `src/data/services.ts`                           | Service list (menus, home page)                        |
| `src/data/service-details.ts`                    | Each service page                                      |
| `src/data/industries.ts` / `industry-details.ts` | Industry list and pages                                |
| `src/data/home.ts`                               | Home page copy, process, pricing "from", tech, FAQ     |
| `src/data/planner.ts`                            | Project planner timelines and budget ranges            |
| `src/data/engagement.ts`                         | Engagement & pricing page                              |
| `src/data/about.ts`                              | About page                                             |
| `src/data/contact.ts`                            | Contact form options (budgets in $ and ₹, timelines)   |
| `src/data/blog.ts`                               | Blog categories and authors                            |

---

## Before launch — checklist

- [ ] **Placeholders** in `src/config/site.ts`: WhatsApp number, social profile URLs.
- [ ] **Pricing**: budget ranges in `src/data/planner.ts`, "from" prices in `src/data/home.ts`,
      terms in `src/data/engagement.ts` (milestone split, minimums, warranty), FAQ answers that
      quote prices.
- [ ] **About**: personalise the story in `src/data/about.ts` (founding year, founders, city).
- [ ] **Proof**: replace the sample case studies (`content/work/`), testimonials and client
      logos (`src/data/proof.ts`) with real, client-approved content and set `sample: false`.
      Anything still marked `sample: true` is **automatically hidden on the production site**
      (shown locally and on previews with a "Sample" tag) — see `src/lib/samples.ts`. Home-page
      sections with nothing to show hide themselves.
- [ ] **Commitments**: confirm the promises in `src/data/proof.ts` (reply < 24h, quote in 72h,
      demo in 10 days) and the hero proof points in `src/data/home.ts` — they're specific on
      purpose, so only keep what you'll reliably deliver.
- [ ] **Case-study visuals**: covers use illustrative product mockups
      (`src/components/work/product-mockup.tsx`, chosen by `cover:` in frontmatter). Swap in real
      screenshots via `next/image` when you have them.
- [ ] **Blog**: review the four starter posts; set real authors in `src/data/blog.ts`.
- [ ] **Careers**: keep only roles you're actually hiring for.
- [ ] **Legal**: fill the `[bracketed]` placeholders in `content/legal/*.mdx` and have a lawyer
      review both documents (written for India's DPDP Act 2023 and EU/UK GDPR).
- [ ] **Brand page**: `/brand` is an internal style guide (noindex, disallowed in robots.txt).
      Delete `src/app/brand/` if you don't want it public.

---

## Deploying to Vercel with indemandlabs.com

### 1. Create the project

1. Push this repository to GitHub (or GitLab/Bitbucket).
2. In Vercel: **Add New → Project**, import the repo. The framework is detected as Next.js and
   the build command comes from `package.json` (`velite build --clean && next build`).
3. Add the environment variables below, then **Deploy**.

### 2. Environment variables

Set these in **Vercel → Project → Settings → Environment Variables** (Production, and Preview if
you want the form to work on previews). See [`.env.example`](.env.example).

| Variable                       | Required             | Notes                                                              |
| ------------------------------ | -------------------- | ------------------------------------------------------------------ |
| `NEXT_PUBLIC_SITE_URL`         | yes                  | `https://indemandlabs.com` — canonical URLs, sitemap, OG images    |
| `RESEND_API_KEY`               | yes                  | Contact form email delivery (server-only)                          |
| `CONTACT_TO_EMAIL`             | yes                  | Inbox that receives enquiries                                      |
| `CONTACT_FROM_EMAIL`           | yes                  | e.g. `InDemand Labs <website@indemandlabs.com>` (verified domain) |
| `UPSTASH_REDIS_REST_URL`       | strongly recommended | Shared rate limiting across serverless instances                   |
| `UPSTASH_REDIS_REST_TOKEN`     | strongly recommended |                                                                    |
| `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` | optional             | `indemandlabs.com` — cookieless analytics, no banner needed        |
| `NEXT_PUBLIC_GA_ID`            | optional             | `G-XXXXXXXXXX` — enables GA4 **and** the cookie-consent banner     |
| `NEXT_PUBLIC_BOOKING_URL`      | optional             | Your Cal.com / Calendly link                                       |

`NEXT_PUBLIC_*` values are embedded at build time — redeploy after changing them. Never put secrets
in `NEXT_PUBLIC_*` variables.

### 3. Custom domain

1. **Vercel → Project → Settings → Domains**: add `indemandlabs.com` and `www.indemandlabs.com`.
   Set `www` to redirect to the apex domain (or the reverse — just be consistent with
   `NEXT_PUBLIC_SITE_URL`).
2. At your domain registrar, add the DNS records Vercel shows on that screen (typically an `A`
   record for the apex and a `CNAME` for `www`). Use the exact values Vercel displays.
3. HTTPS certificates are issued automatically once DNS resolves (usually minutes, up to 48h).

### 4. Email (Resend)

1. Create a Resend account and add the domain `indemandlabs.com`.
2. Add the SPF/DKIM DNS records Resend gives you at your registrar and wait for verification.
3. Create an API key → `RESEND_API_KEY`. Send a test enquiry from the live contact page.

### 5. Rate limiting (Upstash)

Create a free Redis database at Upstash (or via the Vercel Marketplace integration, which sets the
variables for you) and copy the REST URL and token. Without it, rate limiting falls back to
per-instance memory, which is not reliable on serverless.

### 6. After the first deploy

- Submit `https://indemandlabs.com/sitemap.xml` in Google Search Console and Bing Webmaster Tools.
- Test a page in Google's Rich Results Test and a share preview on LinkedIn/X.
- Preview deployments are automatically `Disallow: /` in robots.txt.

---

## Testing & CI

- **Unit tests** (`tests/unit/`): contact-form rules, rate limiter, email HTML escaping, currency formatting.
- **End-to-end tests** (`e2e/`): every key page loads with one `<h1>`; unknown URLs return 404;
  sample content is hidden in production; skip link, mega-menu and mobile drawer work from the
  keyboard; every tab stop shows a focus ring; reduced motion is respected; the planner and contact
  form behave correctly. Locally they use your installed Google Chrome.
- **CI** (`.github/workflows/ci.yml`): every push and pull request runs lint, type checks,
  formatting, unit tests, a production build, the end-to-end suite and the SEO audit. Nothing broken
  can be merged unnoticed.

## More content fields

- **About** (`src/data/about.ts`): `founderNote`, `team` and `milestones`. Add photos to
  `public/team/` and set `photo: "/team/name.jpg"`; until then branded monograms are shown.
- **Case studies** (`content/work/*.mdx`): optional `beforeAfter`, `timeline` (weeks) and `gallery`
  (images in `public/work/…`) fields add a before/after table, a delivery Gantt and screenshots.

## How it's built

### Folder structure

```
content/                 MDX content (blog, work, careers, legal)
src/
  app/                   Routes, metadata, sitemap.ts, robots.ts, manifest.ts, OG images
    contact/actions.ts   Server action: validation → spam traps → rate limit → email
  assets/fonts/          Fonts for generated OG images (OFL-licensed)
  components/            ui/, layout/, home/, sections/, mdx/, blog/, work/, analytics/ …
  config/                site.ts, navigation.ts
  data/                  Page copy and options
  lib/                   seo.ts, content.ts, email.ts, rate-limit.ts, analytics.ts, og.tsx
velite.config.ts         Content schemas
next.config.ts           Security headers, CSP, redirects
```

### SEO

- Per-page titles, descriptions and canonical URLs via `pageMetadata()` in `src/lib/seo.ts`.
- Branded Open Graph images generated at build time for every section and every service,
  industry, case study, post, role and blog category (`opengraph-image.tsx` files).
- `sitemap.xml` and `robots.txt` generated from the same data as the pages.
- JSON-LD: Organization, WebSite, BreadcrumbList, Service, FAQPage, Article and JobPosting.
- Unknown URLs return a real HTTP 404 (`ensureStatic = "navigation"` on dynamic routes).

### Performance

- All pages are static; client JavaScript is limited to the header menus, project planner,
  contact form and analytics/consent.
- Fonts self-hosted via `next/font`; code highlighting happens at build time (Shiki).
- Animations are CSS-only and disabled for `prefers-reduced-motion`.

### Accessibility (WCAG 2.1 AA)

- Colour pairs checked for contrast (see `/brand`), visible focus rings, skip link.
- Keyboard-accessible mega-menu and mobile drawer (Radix), with focus management.
- Forms: labelled fields, inline errors linked via `aria-describedby`, focus moves to the first
  error, live status messages.
- Automated checks pass (Lighthouse accessibility 100). Before launch, also do a manual pass with a
  screen reader (VoiceOver/NVDA) — automated tools catch only part of WCAG.

### Security & privacy

- Security headers in `next.config.ts`: CSP, HSTS (preload), `X-Frame-Options: DENY`,
  `nosniff`, Referrer-Policy, Permissions-Policy, COOP.
- **Adding a third-party script or embed** (chat widget, calendar embed, video)? Add its domains
  to the CSP in `next.config.ts` or it will be blocked.
- Contact form: server-side Zod validation, honeypot, minimum fill time, per-IP rate limit, HTML
  escaping in emails, `POST` only. Secrets are server-only (`import "server-only"`).
- Analytics: Plausible loads without cookies; GA4 loads only after consent.
