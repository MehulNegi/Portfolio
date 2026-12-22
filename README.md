# Mehul Negi — Portfolio V3

Personal developer portfolio built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, and **pure Modular CSS** (zero Tailwind CSS).

## Architecture

- **Design system**: Independent **Paper** (light) and **Ink** (dark) themes defined via CSS custom properties in `src/app/globals.css`. Pre-paint theme initialization prevents flash on load and respects `prefers-color-scheme`.
- **Typography**: `Space Grotesk` (display), `Inter` (body), `JetBrains Mono` (metadata), and `Noto Sans JP` (used sparingly for the brand mark and colophon).
- **Routes**:
  - `/` — Hero, Selected Work (`AlgoLab`, `Shelf-Sync`, `Next-Bench`, `AniView`), concise About, curated Open Source highlights, evidence-backed Technical Focus, Current Work, and Contact.
  - `/projects` — Filterable catalog of all 8 verified projects.
  - `/projects/[slug]` — Static-prerendered engineering case studies (overview, problem/motivation, architecture flow, decisions, trade-offs, contribution clarity, limitations, and next steps).
  - `/about` — Background, education (`Newton School of Technology 2026–2030`, `St. Patrick's Academy ICSE`), current explorations, and contact actions.
  - `/open-source` — Filterable ledger of all 14 verified merged pull requests with problem/outcome summaries.
- **Navigation & Accessibility**: Sticky header with active route state, subtle scroll-progress hairline, skip-to-content link, accessible mobile drawer, visible `:focus-visible` outlines, reduced-motion support, and `/` command palette.
- **SEO & Security**: Dynamic `opengraph-image.tsx`, `icon.svg`, `sitemap.ts`, `robots.ts`, JSON-LD `Person` schema, custom `not-found.tsx`, and security headers configured in `next.config.ts`.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run start
```

## Content

All project data, case studies, open-source PRs, education entries, and contact info live in `src/data/portfolio.ts`.
