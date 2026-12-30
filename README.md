# American Website Co

Agency website for [americanwebsiteco.com](https://americanwebsiteco.com), built with Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS 4.

Design direction: a blend of the two reference homepages. Colors follow deswave (black, charcoal #121212, white bands, lime #c9f31d); the hero has an animated canvas particle wave in the style of autobyte (`src/components/home/HeroCanvas.tsx`). Layout cues: Space Grotesk + italic serif accent words, floating pill header, rolling keyword band, giant "Work" heading, sticky stacked process cards). Photos are the owner's images in `public/images` (mapped in `src/content/visuals.ts` and `src/content/case-studies.ts`), served through the built-in `next/image` optimizer; a few remaining Unsplash ids use a per-image loader (`src/lib/image-loader.ts`). Designed to be SEO, GEO (generative engine) and AEO (answer engine) friendly.

## Deploying

See [DEPLOY.md](DEPLOY.md) for Hostinger (Node.js web app) settings and the environment variables. `npm run smtp:test` checks the email settings.

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

| Script | What it does |
| --- | --- |
| `npm run lint` | ESLint (Next.js core-web-vitals rules) |
| `npm run typecheck` | TypeScript, no emit |
| `npm run build` | Production build (static prerender) |
| `npm run test:e2e` | Playwright tests on desktop, tablet and mobile viewports (run `npm run build` first) |

Set `NEXT_PUBLIC_SITE_URL` to override the canonical site URL (defaults to `https://americanwebsiteco.com`).

## Structure

```
src/
  app/            routes + metadata files (robots, sitemap, manifest, OG image, icon)
  components/     Header, Footer, JsonLd, Logo
  components/home Home page sections (Module 1)
  content/site.ts brand, navigation and all page copy (single source of truth)
  lib/schema.ts   schema.org JSON-LD builders
public/llms.txt   summary for AI assistants (GEO)
tests/            Playwright e2e tests
```

## SEO / GEO / AEO checklist (built in)

- Per-page metadata, canonical URLs, Open Graph + Twitter cards, generated OG image
- schema.org JSON-LD: Organization + ProfessionalService, WebSite, FAQPage
- `robots.txt` that explicitly allows search and AI crawlers, `sitemap.xml`, `llms.txt`
- Semantic HTML (one `h1`, labelled sections, question-style FAQ headings)
- Static prerendering, `next/font` self-hosted fonts, no layout-shifting images

## Modules

Modules are built one at a time, each tested and pushed before the next. Page set follows the reference IA.

1. **Home** (done)
2. About
3. Services (overview + 6 service pages)
4. Industries (overview + 6 industry pages)
5. Plans & pricing
6. Case studies
7. Blog
8. Contact (real form delivery)
9. Reviews + legal pages (privacy, terms, refund)

> Content in `src/content/site.ts` marked `PLACEHOLDER` (stats, prices, testimonials, phone, address) must be replaced with real, verifiable information before launch.
