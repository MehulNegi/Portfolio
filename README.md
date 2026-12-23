# Mehul Pundir Negi — Portfolio V3.7.1

Personal developer portfolio built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, and **pure Modular CSS** (zero Tailwind CSS).

## Architecture

- **Design system**: Independent **Paper** (light) and **Ink** (dark) themes defined via CSS custom properties in `src/app/globals.css`. Pre-paint theme initialization prevents flash on load and respects `prefers-color-scheme`.
- **Typography**: `Space Grotesk` (display), `Inter` (body), `JetBrains Mono` (metadata), and `Noto Sans JP` (used sparingly for the brand mark and colophon).
- **Routes**:
  - `/` — Editorial hero with interactive **Engineering in Layers** axonometric illustration (hidden below `768px`), evidence strip derived from canonical data (`08` builds, `14` merged PRs, `07` live deployments), Selected Work (`AlgoLab`, `Shelf-Sync`, `Next-Bench`, `AniView`), concise About, curated Open Source highlights, evidence-backed Technical Focus, Current Work, and inverted Contact panel.
  - `/projects` — Filterable catalog of all 8 verified projects with screenshot lightbox inspection.
  - `/projects/[slug]` — Static-prerendered engineering case studies featuring a sticky table of contents (with mobile disclosure), project-specific responsive SVG architecture diagrams with modal zoom, screenshot lightbox, contribution clarity, limitations, and previous/next navigation.
  - `/about` — Profile record, engineering philosophy, education timeline (`Newton School of Technology 2026–2030`, `St. Patrick's Academy ICSE`), current explorations, Outside Code, and contact actions.
  - `/open-source` — Filterable, sortable (`Curated` / `Newest`) ledger of all 14 verified merged pull requests distinguishing engineering fixes from community milestones.
- **Navigation & Accessibility**: Sticky header with numbered routes and active state, scroll-progress hairline, skip-to-content link, accessible mobile drawer, visible `:focus-visible` outlines, reduced-motion support, modal focus trapping, and `/` command palette.
- **SEO & Security**: Dynamic site and per-project `opengraph-image.tsx`, `icon.svg`, `sitemap.ts`, `robots.ts`, JSON-LD `Person` schema, custom `not-found.tsx`, and security headers configured in `next.config.ts`.

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Automated Testing

```bash
npx tsc --noEmit
npm run build
npm run start
npm run test:e2e
```

Playwright regression and `@axe-core/playwright` suites (`tests/e2e/portfolio.spec.ts`, `playwright.config.ts`) run against `http://localhost:3000` in **Chromium** and **WebKit** (`devDependencies` only):

- Evidence wording & canonical stats check (`Live deployments`)
- Zero horizontal overflow, broken media, or missing `alt` attributes across **12 routes × 9 viewports (`320–1920px`) × Paper/Ink themes**, plus custom `404`
- Automated axe WCAG 2.0/2.1 AA checks across all public routes in both themes
- Functional regressions: skip link, theme persistence, `/projects` filters, `/open-source` filters/sorting, `/` command palette, screenshot lightbox, architecture diagram lightbox, case study TOC hash/back-forward navigation and mobile disclosure, reduced-motion, and copy-email control
- Chromium-only acceptance screenshot capture (intentionally skipped in WebKit to avoid duplicate capture runs)

## Release Notes — V3.7.1 Content Refinement

- **AniView case study**: Removed demo-profile headline metrics (`419` titles, `8,099` episodes) and replaced them with factual feature highlights (`GraphQL` — Live AniList integration, `Dynamic` — Profile-based theming, `Anime & Manga` — Collection browsing). Simplified verification and screenshot `alt` wording while preserving `aniview-collection.webp`.
- **Project role labels**: Simplified `"Personal Project (AI-assisted development)"` to `"Personal Project"` across role metadata while keeping AI-assisted disclosures in `Contribution & Scope` and `/about` and retaining team/hackathon labels.
- **Project metrics audit**: Replaced commit-split and redundant percentage headline stats across `Shelf-Sync`, `Next-Bench`, `Ghost-PR`, `Kyrenis`, `LLM Playground`, and `LLM Pipeline Explorer` with factual feature summaries (keeping exact commit splits inside `Contribution & Scope` prose).
- **Homepage & copy variety**: Updated Selected Work description to `"A selection of personal projects, collaborative builds, and hackathon experiments."` and reduced repetitive `"learning"`, `"exploring"`, and `"experimenting"` phrasing across `/`, `EngineeringInLayers`, `/about`, and `src/data/portfolio.ts`.

## Release Notes — V3.7 Personal Branding, Authenticity & Content Refinement

- **Authentic student framing**: Updated hero, biography, SEO/JSON-LD (`Computer Science Undergraduate & Student Developer`), *Engineering in Layers* layer descriptions, and **Current work** to accurately reflect a first-year CS undergraduate learning through projects, hackathons, open source, and AI-assisted development tools.
- **Footer removal + persistent Command Palette**: Removed the redundant global `<SiteFooter />` across all routes and mounted `<CommandPalette />` inside `SiteHeader` (desktop `Jump /` trigger; global `/` shortcut active everywhere).
- **Statistics labels**: Refined to `Documented Projects`, `Merged Pull Requests`, and `Deployed Projects`.
- **About page restructuring**: Simplified to 7 sections (`Introduction`, `My Journey`, `Interests & Learning`, `Education & Journey`, `Achievements & Leadership`, `Beyond Coding`, `Contact`); removed `CGPA: Awaited` from the website (preserved in the PDF), removed `OSS / COLLAB` metadata, pull quote, and `Concurrency-safe reservations` / `Transactional outbox` cards from personal biography (kept in Shelf-Sync case study).
- **Skills & Technologies**: Reorganized into 3 honest groups (`Languages & Foundations`, `Frameworks & Development Tools`, `Technologies Explored Through Projects`) with `Used in projects` links.
- **AI-assisted development transparency**: Revised all 8 project `role` and `contribution` statements to remove overstated `Sole Developer` wording and distinguish repository commit activity, team work, and AI-assisted implementation.

## Release Notes — V3.6 Editorial Refinement

- **Homepage**: Promoted full name (`Mehul Pundir Negi`) in the hero, tightened desktop hero vertical footprint (~12–15%) so Selected Work appears closer to the first viewport, added inline **`Download résumé`** alongside **`View résumé`**, and reordered featured projects to **`AlgoLab → AniView → Next-Bench → Shelf-Sync`**.
- **Education & Achievements**: Updated About page to accurately list **Newton School of Technology × S-VYASA University** (`B.Tech in Computer Science (AI/ML) · 2026–2030 (Expected) · CGPA: Awaited`) and separate **Class XII — ISC (2026 · 92%)** and **Class X — ICSE (2024 · 92%)**, plus restrained editorial **Achievements & leadership** ledger (NST Vanguard 1st Place, Hacktoberfest Top 10, Build Bengaluru 2.0, Vice Sports Captain 2025, Tech Board Member 2026).
- **Case Studies**: Updated **Shelf-Sync** status to **`Deployment Limited`** following live Dec 23, 2026 verification (`HTTP 200` frontend, `HTTP 502` `/api/products?city=pune`); added tasteful recognition metadata on **Kyrenis**, **Ghost-PR**, and **Shelf-Sync**; sharpened technical clarity across **AlgoLab**, **Next-Bench**, **LLM Playground**, and **LLM Pipeline Explorer** while preserving all existing media and Ghost-PR unchanged.
- **Open Source**: Added explicit **`Last verified: Dec 2026`** freshness indicator driven by `OSS_VERIFIED_DATE` in `src/data/portfolio.ts`.
- **Footer**: Edition stamp updated to **`V3.6`**.

## Release Notes — V3.3 / V3.3.1

### V3.3 Editorial Refinements (`ca28ab7`)
- Refined Paper & Ink contrast tokens, typographic rhythm, and hero **evidence strip** derived from `src/data/portfolio.ts`.
- Added interactive architecture diagram enlargement lightbox and refined project-specific SVG data-flow diagrams across all eight case studies.
- Polished sticky case study table of contents, Open Source sorting/filtering, and recruiter navigation hierarchy while preserving existing screenshots and routes.

### V3.3.1 Validation & Targeted Fixes (`293403d`)
- **Evidence wording**: Updated public statistic label from `"Verified live deployments"` to **`"Live deployments"`** so deployment reachability is not equated with full end-to-end functional verification.
- **Responsive (`320px`)**: Fixed horizontal overflow on `/` flagship card (`minmax(0, 1fr)` single-column tracks, `min-width: 0`, `.matTop` wrapping at `<= 480px`).
- **Contrast**: Removed `opacity: 0.86` from `.ossRowMilestone` in Paper theme (`3.98:1` → AA) and tuned Ink `--accent-subtle` alpha (`0.13` → `0.08`, raising `.eduBadgeCurrent` contrast from `4.34:1` to `4.65:1`).
- **ARIA & keyboard focus**: Changed `EngineeringInLayers` `<svg>` from `role="img"` to `role="group"`, aligned visible/accessible labels across `SiteHeader`, `CommandPalette`, `ArchitectureDiagram`, and `EngineeringInLayers` (`<tspan>` separator), and updated `ImageLightbox` to cycle `Tab` / `Shift+Tab` inside the modal for reliable WebKit focus trapping.
- **Final validation results**: `tsc --noEmit` (0 errors), `next build` (26/26 static pages, `.next/static/chunks/` `1008 KB`), `npm audit --audit-level=moderate` (0 vulnerabilities), `npm run test:e2e` (**31 passed, 1 skipped, 0 failed**; 0 serious/critical axe violations across 24 route×theme checks in both Chromium and WebKit).

## Known & Outstanding Limitations

- **Shelf-Sync backend (external)**: Shelf-Sync's backend availability remains an external limitation (previously observed as HTTP 502 / pending); the external Shelf-Sync repository was not modified as part of this portfolio release.
- **Accessibility caveat**: Automated axe scans do **not** establish complete WCAG AA compliance; comprehensive manual screen reader testing (VoiceOver / NVDA) remains outstanding.
- **Unrun checks**: Lighthouse desktop/mobile audits (`lighthouse` CLI not installed), ESLint (no repository ESLint config present), and **physical iOS/macOS Safari** verification (tested via Playwright WebKit, not physical hardware) remain manual follow-ups.

## Content

All project data, case studies, open-source PRs, education entries, and contact info live in `src/data/portfolio.ts`.
