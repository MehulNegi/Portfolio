export type ProjectCategory = "featured" | "systems" | "ai-lab";

export type ProjectStatus =
  | "Active"
  | "Shipped"
  | "Deployment Limited"
  | "In Development"
  | "Experimental";

export interface ArchitectureStep {
  label: string;
  detail: string;
}

export interface ProjectGalleryItem {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectItem {
  slug: string;
  name: string;
  repoSlug: string;
  category: ProjectCategory;
  categoryLabel: string;
  featuredRank?: number;
  status: ProjectStatus;
  recognition?: string;
  year: string;
  role: string;
  tagline: string;
  challenge: string;
  overview: string;
  problem: string;
  motivation: string;
  architectureSummary: string;
  architectureFlow: ArchitectureStep[];
  decisions: string[];
  tradeOffs: string[];
  contribution: string;
  verification: string[];
  limitations: string[];
  nextSteps: string[];
  languages: { name: string; pct: number }[];
  stack: string[];
  githubUrl: string;
  liveUrl?: string;
  screenshotPath?: string;
  screenshotAlt?: string;
  screenshotCaption?: string;
  screenshotWidth?: number;
  screenshotHeight?: number;
  screenshotPosition?: string;
  screenshotFit?: "cover" | "contain";
  gallery?: ProjectGalleryItem[];
  diagramType:
    | "algolab"
    | "shelf-sync"
    | "next-bench"
    | "aniview"
    | "ghost-pr"
    | "kyrenis"
    | "llm-playground"
    | "llm-pipeline";
}

export type PullRequestPurpose =
  | "Bug fix"
  | "Feature"
  | "Testing & tooling"
  | "Documentation"
  | "Community";

export interface PullRequestItem {
  id: string;
  repo: string;
  prNumber: number;
  title: string;
  url: string;
  category: "Major OSS" | "AI & Robotics" | "Community";
  purpose: PullRequestPurpose;
  impactTag: string;
  status: "Merged";
  mergedAt: string;
  filesChanged: number;
  additions: number;
  deletions: number;
  featured?: boolean;
  highlight?: boolean;
  problem: string;
  outcome: string;
}

export interface EducationEntry {
  id: string;
  institution: string;
  degree: string;
  period: string;
  status: "Current" | "Completed";
  note?: string;
}

export interface ExpertiseGroup {
  title: string;
  summary: string;
  items: string[];
  evidence: { label: string; slug: string }[];
}

export const SITE = {
  name: "Mehul Negi",
  fullName: "Mehul Pundir Negi",
  handle: "MehulNegi",
  url: "https://mehulnegi.dev",
  email: "mehulnegi2008@gmail.com",
  location: "Bangalore, India",
  description:
    "Computer science undergraduate and student developer in Bangalore learning through personal projects, hackathons, and open-source contributions.",
  githubUrl: "https://github.com/MehulNegi",
  linkedinUrl: "https://www.linkedin.com/in/mehul-negi",
  xUrl: "https://x.com/mehulnegi27",
  stackOverflowUrl: "https://stackoverflow.com/users/32454055/mehul",
  orgs: ["sonamii", "NST-DEVFORGE", "Cotal-AI"],
};

export const RESUME = {
  url: "/resume/mehul-pundir-negi-resume.pdf",
  downloadFilename: "Mehul_Pundir_Negi_Resume.pdf",
  label: "Résumé",
  fileType: "PDF",
  pages: 1,
  sizeBytes: 90079,
  sizeLabel: "88 KB",
  available: true,
} as const;

export interface AchievementItem {
  id: string;
  title: string;
  context: string;
  year?: string;
  projectSlug?: string;
  projectLabel?: string;
}

export const OSS_VERIFIED_DATE = "Dec 2026";

export const EDUCATION_ENTRIES: EducationEntry[] = [
  {
    id: "nst",
    institution: "Newton School of Technology × S-VYASA University",
    degree: "Bachelor of Technology in Computer Science (AI/ML)",
    period: "2026 – 2030 (Expected)",
    status: "Current",
    note: "Bangalore, India",
  },
  {
    id: "spa-xii",
    institution: "St. Patrick's Academy",
    degree: "Class XII — ISC · 92%",
    period: "2026",
    status: "Completed",
  },
  {
    id: "spa-x",
    institution: "St. Patrick's Academy",
    degree: "Class X — ICSE · 92%",
    period: "2024",
    status: "Completed",
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "nst-vanguard",
    title: "1st Place — NST Vanguard Hackathon",
    context: "Team project: Kyrenis",
    year: "2026",
    projectSlug: "kyrenis",
    projectLabel: "Kyrenis",
  },
  {
    id: "hacktoberfest",
    title: "Top 10 Position — Hacktoberfest Hackathon",
    context: "Project: Ghost-PR",
    year: "2026",
    projectSlug: "ghost-pr",
    projectLabel: "Ghost-PR",
  },
  {
    id: "build-blr",
    title: "Build Bengaluru 2.0",
    context: "Participant · Team project: Shelf-Sync",
    projectSlug: "shelf-sync",
    projectLabel: "Shelf-Sync",
  },
  {
    id: "vice-sports-captain",
    title: "Vice Sports Captain",
    context: "St. Patrick's Academy",
    year: "2025",
  },
  {
    id: "tech-board",
    title: "Tech Board Member",
    context: "St. Patrick's Academy",
    year: "2026",
  },
];

export interface BeyondCodingItem {
  id: string;
  title: string;
  description: string;
  linkLabel?: string;
  href?: string;
  /** Set to false to hide a provisional item without editing layout code. */
  enabled: boolean;
}

export const BEYOND_CODING: BeyondCodingItem[] = [
  {
    id: "anime",
    title: "Anime",
    description:
      "I enjoy watching anime and exploring different stories, characters, and animation styles.",
    linkLabel: "AniView",
    href: "/projects/aniview",
    enabled: true,
  },
  {
    id: "gaming",
    title: "Gaming",
    description: "I enjoy playing video games in my free time.",
    enabled: true,
  },
  {
    id: "technology",
    title: "Technology",
    description:
      "I enjoy exploring new software, hardware, operating systems, and interesting technologies.",
    enabled: true,
  },
  {
    // Provisional — confirm before keeping permanently
    id: "photography",
    title: "Photography & Videography",
    description:
      "I enjoy experimenting with photography, video recording, editing, and color grading.",
    enabled: true,
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "algolab",
    name: "AlgoLab",
    repoSlug: "MehulNegi/AlgoLab",
    category: "featured",
    categoryLabel: "Flagship · Execution Runtime",
    featuredRank: 1,
    status: "In Development",
    year: "2026",
    role: "Personal Project (AI-assisted development)",
    tagline:
      "Multi-language algorithm visualizer that executes real TypeScript, Python, and Java inside browser Web Workers.",
    challenge:
      "Executing three real language runtimes client-side without freezing the UI, emitting unified immutable trace frames for step-by-step scrubbing.",
    overview:
      "AlgoLab is an interactive data structures and algorithms workspace spanning 12 curriculum categories and 32 planned topics, with 4 sorting algorithms implemented across 3 live browser runtimes: Bubble Sort, Selection Sort, Insertion Sort, and Merge Sort. Real TypeScript, Python (Pyodide), and Java (TeaVM) code executes inside isolated Web Workers, driving synchronized execution traces, live source-code highlighting, variable inspection, and step-by-step playback controls.",
    problem:
      "Most algorithm visualizers either hard-code one animation sequence detached from actual source code, or require a backend sandbox to compile languages like Python and Java.",
    motivation:
      "Students understand recursion, swaps, and scoped variables far faster when they can scrub backwards and forwards through frames produced by real code in the language they actually study.",
    architectureSummary:
      "A React + Vite SPA coordinates dedicated Web Workers for Python (Pyodide) and Java 17 (TeaVM bytecode compiled to JS) alongside TypeScript execution. Every step emits an immutable trace frame consumed by a single playback controller, live source-code highlighter, variables/call-stack inspector, and timeline scrubber.",
    architectureFlow: [
      { label: "Curriculum UI", detail: "12 categories · 32 topics · React + Radix" },
      { label: "Runtime Workers", detail: "TypeScript · Pyodide (Py) · TeaVM (Java 17)" },
      { label: "Trace Frames", detail: "Immutable step snapshots & variable scope" },
      { label: "Playback Engine", detail: "Scrubbing timeline, call stack & recursion tree" },
    ],
    decisions: [
      "Used Pyodide and TeaVM inside Web Workers so real Python and Java run client-side with zero server execution costs or container latency.",
      "Standardized on immutable trace frames so TypeScript, Python, and Java all drive one identical timeline scrubber, speed selector (0.25×–4×), and inspector UI.",
      "Built dedicated recursion tree and call-stack views for Merge Sort rather than forcing recursive algorithms into a flat bar chart.",
    ],
    tradeOffs: [
      "First-load runtime initialization for Pyodide/TeaVM workers is heavier than pure JavaScript visualizers, mitigated by keeping execution off the main thread.",
      "Trace-based execution prioritizes educational clarity and deterministic scrubbing over raw algorithmic benchmarking speed.",
    ],
    contribution:
      "Personal project developed with AI-assisted tools (8/8 commits in repository). Commit counts reflect repository activity rather than independent hand-authoring of every runtime integration. Used to explore browser-based execution runtimes, trace frames, and interactive algorithm visualization.",
    verification: [
      "Deployment reachable on Vercel at algolab-app.vercel.app (HTTP 200; worker assets loaded without network errors).",
      "Live worker execution spot-checked across all three runtimes: TypeScript Merge Sort (116 steps), Python/Pyodide Bubble Sort (198 steps on 8 values), and Java/TeaVM Bubble Sort (125 steps on 6 values).",
      "Repository includes a Vitest test suite.",
    ],
    limitations: [
      "4 of 32 curriculum topics are currently implemented (Bubble, Selection, Insertion, and Merge Sort); Quick Sort and additional categories are still planned.",
      "The standalone /code playground and /compare views currently serve as minimal placeholder pages.",
    ],
    nextSteps: [
      "Implement Quick Sort and extend live worker tracing to searching, trees, and graph traversal topics.",
      "Build out the standalone Code Playground and side-by-side Algorithm Comparison views.",
    ],
    languages: [
      { name: "TypeScript", pct: 78.3 },
      { name: "CSS", pct: 10.0 },
      { name: "Java", pct: 5.5 },
      { name: "Python", pct: 4.4 },
      { name: "JavaScript", pct: 1.7 },
      { name: "HTML", pct: 0.1 },
    ],
    stack: ["TypeScript", "React", "Vite", "Pyodide", "TeaVM", "WebAssembly", "Vitest", "Radix UI"],
    githubUrl: "https://github.com/MehulNegi/AlgoLab",
    liveUrl: "https://algolab-app.vercel.app/",
    screenshotPath: "/images/projects/algolab-mergesort.webp",
    screenshotAlt:
      "AlgoLab Merge Sort recursive tree visualization in TypeScript showing completed merge array, comparison and write counters, Left/Right/Destination pointers, and synchronized merge-sort.ts source code",
    screenshotCaption:
      "Merge Sort recursive tree with completed merge state, operation counters (comparisons, reads, writes, merges), pointer arrays, and synchronized TypeScript source inspector.",
    screenshotWidth: 2000,
    screenshotHeight: 1091,
    screenshotPosition: "top left",
    gallery: [
      {
        src: "/images/projects/algolab.png",
        alt: "AlgoLab Bubble Sort visualizer running in Python via Pyodide with highlighted comparison bars, live Python source code inspector, and playback timeline controls",
        caption:
          "Bubble Sort executing in Python via Pyodide with active bar comparisons, executable line highlighting, and Step 8 / 198 timeline playback.",
      },
      {
        src: "/images/projects/algolab-variables.png",
        alt: "AlgoLab Variables scope inspector showing live n, i, swapped, and j values mid-execution in Python",
        caption:
          "Variables inspector tab tracking live loop indices and swap state synchronized with Pyodide execution.",
      },
      {
        src: "/images/projects/algolab-library.png",
        alt: "AlgoLab DSA Library displaying 12 curriculum categories, 32 topics, and 4 implemented sorting algorithms",
        caption:
          "DSA Library curriculum index: 12 categories, 32 planned topics, and 4 implemented sorting algorithms.",
      },
    ],
    diagramType: "algolab",
  },
  {
    slug: "shelf-sync",
    name: "Shelf-Sync",
    repoSlug: "MehulNegi/Shelf-Sync",
    category: "systems",
    categoryLabel: "Hackathon · Distributed Systems",
    featuredRank: 4,
    status: "Deployment Limited",
    recognition: "Build Bengaluru 2.0",
    year: "2026",
    role: "Team Member — Build Bengaluru 2.0 (2-person team)",
    tagline:
      "Multi-city retail storefront with concurrency-safe 30-second cart reservations and event-driven inventory sync.",
    challenge:
      "Preventing inventory drift between transactional writes and search projections using a PostgreSQL outbox streaming through Kafka to OpenSearch.",
    overview:
      "Built collaboratively by a 2-person hackathon team (@MehulNegi and @umairkai), Shelf-Sync pairs a customer storefront (with city-specific availability and race-safe 30-second cart reservations) with a shopkeeper workspace covering My Shop, My Products, Customer Orders, and an in-memory My Earnings scenario simulator.",
    problem:
      "Multi-city retail platforms frequently suffer from overselling under concurrent checkouts and stale search results when product availability lives in separate read/write stores.",
    motivation:
      "Model an honest, production-style event pipeline inside a hackathon timeframe: keep PostgreSQL strictly transactional while projecting changes asynchronously into search.",
    architectureSummary:
      "A React + TypeScript frontend communicates through a Vercel same-origin API proxy with a Fastify API backed by Aiven PostgreSQL as the transactional source of truth. Inventory mutations write to an outbox table, publish into Aiven Kafka topics, and project into Aiven OpenSearch.",
    architectureFlow: [
      { label: "Storefront / Shop", detail: "React + TypeScript + Vite" },
      { label: "Fastify API", detail: "30s concurrency-safe reservations" },
      { label: "PostgreSQL Outbox", detail: "Transactional source of truth" },
      { label: "Kafka → OpenSearch", detail: "Async events & search projections" },
    ],
    decisions: [
      "Used a transactional outbox in PostgreSQL so inventory updates and event records commit atomically without dual-write failure modes.",
      "Implemented 30-second cart reservations at the database layer to prevent concurrent shoppers from claiming the same final unit.",
      "Configured a Vercel same-origin API proxy and separated customer storefront flows from the shopkeeper operations and earnings simulator.",
    ],
    tradeOffs: [
      "OpenSearch read projections are eventually consistent with PostgreSQL writes, trading sub-second freshness during event lag for decoupled search scaling.",
      "The shopkeeper earnings scenario simulator intentionally runs in browser memory rather than persisting speculative forecasts to PostgreSQL.",
    ],
    contribution:
      "Collaborative 2-person Build Bengaluru 2.0 hackathon project with @umairkai, built with AI-assisted development tools. Repository commit activity shows 59 commits under MehulNegi (focused around frontend, storefront/checkout views, shopkeeper dashboards, API contract docs, and Vercel proxy setup) and 22 commits under @umairkai (Fastify API, PostgreSQL schema/outbox, Kafka publisher, OpenSearch consumer, and Render config). Exact split of personal vs. AI-assisted code is documented at the repo level.",
    verification: [
      "Re-verified Dec 23, 2026: frontend shell at shelf-sync-tau.vercel.app returned HTTP 200 (0.50s), while GET /api/products?city=pune returned HTTP 502 (0.50s).",
      "End-to-end live checkout and shopkeeper API mutations are not currently verified online due to the unhealthy external backend service.",
    ],
    limitations: [
      "Built as a Build Bengaluru 2.0 hackathon prototype; external backend API routes remain unavailable (HTTP 502 on /api/products?city=pune during Dec 23, 2026 check), causing storefront cards and shopkeeper routes to stay on loading skeletons.",
    ],
    nextSteps: [
      "Restore or wake the hosted backend API service, add request timeouts with an explicit error/retry state in the UI, and run automated load tests around the 30-second reservation boundary.",
    ],
    languages: [
      { name: "TypeScript", pct: 81.8 },
      { name: "JavaScript", pct: 10.8 },
      { name: "CSS", pct: 5.4 },
      { name: "PLpgSQL", pct: 1.9 },
      { name: "HTML", pct: 0.1 },
    ],
    stack: ["TypeScript", "React", "Fastify", "PostgreSQL", "Kafka", "OpenSearch", "Vite"],
    githubUrl: "https://github.com/MehulNegi/Shelf-Sync",
    liveUrl: "https://shelf-sync-tau.vercel.app",
    screenshotPath: "/images/projects/shelf-sync-storefront.webp",
    screenshotAlt:
      "ShelfSync storefront for Bengaluru showing product search, My Orders and Cart controls, hero banner, category and price filters, and availability loading skeletons",
    screenshotCaption:
      "Bengaluru storefront shell with search, city selector, orders/cart navigation, and catalog filter bar. Product cards display the loading state captured while the external backend API was unreachable.",
    screenshotWidth: 2000,
    screenshotHeight: 1090,
    screenshotPosition: "top center",
    diagramType: "shelf-sync",
  },
  {
    slug: "next-bench",
    name: "Next-Bench",
    repoSlug: "sonamii/next-bench",
    category: "featured",
    categoryLabel: "Flagship · Full-Stack Platform",
    featuredRank: 3,
    status: "Active",
    year: "2026",
    role: "Student Collaborator (@sonamii)",
    tagline:
      "Student discovery and academic planning platform for researching universities, colleges, and tuition providers.",
    challenge:
      "Rendering structured MDX-like institutional profiles from PostgreSQL via Drizzle ORM alongside authenticated student goal tracking.",
    overview:
      "Hosted under the @sonamii organization, Next-Bench structures academic planning and institution comparison in one application. Students browse university, college, and tuition provider profiles through dynamic /edu/[slug] routes backed by Supabase and PostgreSQL via Drizzle ORM, compare options side by side, and track up to three target universities inside authenticated /me workspaces.",
    problem:
      "Students comparing colleges and tuition providers often juggle scattered spreadsheets, outdated brochures, and inconsistent comparison criteria.",
    motivation:
      "Create one structured, fast, open-source planning hub where institutional profiles remain cleanly typed and easy to maintain.",
    architectureSummary:
      "Built on Next.js 16 and React 19 with strict TypeScript 5.8, querying Supabase/PostgreSQL via Drizzle ORM to render dynamic /edu/[slug] profiles and authenticated /me workspaces.",
    architectureFlow: [
      { label: "Next.js 16 App", detail: "React 19 · TypeScript 5.8 · Once UI" },
      { label: "Dynamic Routing", detail: "/edu/[slug] MDX-like profiles" },
      { label: "Drizzle ORM", detail: "Type-safe queries & schema" },
      { label: "Supabase / PG", detail: "Auth & /me student goals" },
    ],
    decisions: [
      "Used Drizzle ORM over raw SQL strings or heavy abstraction layers to keep queries explicit, lightweight, and type-safe.",
      "Scoped authenticated student tracking to three target universities to encourage deliberate prioritization over endless bookmark lists.",
      "Published under an MIT license under @sonamii so student contributors can add profiles and docs openly.",
    ],
    tradeOffs: [
      "Structured MDX-like content stored in PostgreSQL requires deliberate schema discipline compared to loose markdown files, in exchange for queryability and dynamic filtering.",
    ],
    contribution:
      "Collaborative student project under @sonamii led by @divyanshudhruv (299 commits). Repository activity includes 21 commits under MehulNegi covering work on the NextAI page, comparison page, About Us and home page sections, responsiveness/navigation fixes, and README updates (PR #34). Developed in a collaborative setting with documentation and AI-assisted tooling.",
    verification: [
      "Landing page reachable at next-bench-dev.vercel.app (HTTP 200; unauthenticated state rendered cleanly, while authenticated /me flows were not tested in this audit).",
    ],
    limitations: [
      "Institutional dataset coverage continues to grow iteratively as profiles are curated.",
    ],
    nextSteps: [
      "Expand structured comparison fields and search filtering across institutions.",
    ],
    languages: [
      { name: "TypeScript", pct: 81.1 },
      { name: "JavaScript", pct: 9.5 },
      { name: "MDX", pct: 6.5 },
      { name: "CSS", pct: 2.8 },
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Supabase", "PostgreSQL", "Drizzle ORM"],
    githubUrl: "https://github.com/sonamii/next-bench",
    liveUrl: "https://next-bench-dev.vercel.app/",
    screenshotPath: "/images/projects/next-bench-overview.webp",
    screenshotAlt:
      "Next-Bench by Sonamii landing page featuring the university roadmap headline, navigation bar with Explore, NextAI, and Dashboard links, waitlist badge, and school and college search preview",
    screenshotCaption:
      "Next-Bench landing interface showcasing the university roadmap entry flow, Explore and NextAI navigation, and college search highlights.",
    screenshotWidth: 2000,
    screenshotHeight: 1087,
    screenshotPosition: "top center",
    diagramType: "next-bench",
  },
  {
    slug: "aniview",
    name: "AniView",
    repoSlug: "MehulNegi/AniView",
    category: "featured",
    categoryLabel: "Flagship · GraphQL UI",
    featuredRank: 2,
    status: "Shipped",
    year: "2026",
    role: "Personal Project (AI-assisted development)",
    tagline:
      "AniList profile viewer powered by GraphQL with runtime color theming derived from each user's profile.",
    challenge:
      "Reshaping nested GraphQL responses into fast filterable collections while dynamically generating coherent UI themes per profile.",
    overview:
      "AniView fetches any public AniList user's anime and manga collections along with aggregate statistics (titles, episodes, mean score). Users can search and filter by watch status, open detailed entry modals (synopses, genres, studios, season metadata), and see the interface adapt dynamically to the profile's own accent color.",
    problem:
      "Default anime list tables can feel dense and visually dated when browsing someone's library or comparing stats across titles.",
    motivation:
      "Learn GraphQL query design hands-on while crafting a focused reader experience that respects each user's visual identity.",
    architectureSummary:
      "A Next.js and TypeScript app queries the public AniList GraphQL API, normalizes collection groups and stats, and applies dynamic CSS accent variables derived from the fetched user profile.",
    architectureFlow: [
      { label: "Username Lookup", detail: "Next.js + TypeScript client" },
      { label: "AniList GraphQL", detail: "Nested media lists & stats" },
      { label: "Theme Engine", detail: "Accent color extracted at runtime" },
      { label: "Filter & Modal", detail: "Search, status tabs & metadata view" },
    ],
    decisions: [
      "Queried AniList's GraphQL endpoint directly to request only the fields needed for collection cards and detail modals.",
      "Used runtime CSS variable overrides to adapt the page theme dynamically without triggering heavy style recalculations.",
    ],
    tradeOffs: [
      "Depends directly on the public AniList GraphQL API rate limits and availability, with no custom caching proxy layer.",
    ],
    contribution:
      "Personal project developed with AI-assisted tools to learn GraphQL query design, data normalization, dynamic CSS accent theming, and responsive collection filtering.",
    verification: [
      "Deployment reachable at ani-view.vercel.app (HTTP 200, zero failed GraphQL requests during lookup).",
      "Demonstration lookup using public AniList profile Centaurus27 returned 419 titles, 8,099 episodes, and 8.15 mean score (profile-specific demo data, not platform-wide metrics).",
    ],
    limitations: [
      "Read-only viewer for public profiles; authenticated list editing is intentionally out of scope.",
    ],
    nextSteps: [
      "Add contrast verification guards for extreme user-selected AniList profile accent colors.",
    ],
    languages: [
      { name: "TypeScript", pct: 54.2 },
      { name: "CSS", pct: 44.8 },
      { name: "JavaScript", pct: 1.0 },
    ],
    stack: ["Next.js", "TypeScript", "GraphQL", "CSS"],
    githubUrl: "https://github.com/MehulNegi/AniView",
    liveUrl: "https://ani-view.vercel.app",
    screenshotPath: "/images/projects/aniview-collection.webp",
    screenshotAlt:
      "AniView collection view for public AniList user Centaurus27 showing 419 titles, 8,099 episodes, 8.15 mean score, dynamic purple accent theme, status tabs, format filters, and anime poster grid",
    screenshotCaption:
      "Public AniList lookup for Centaurus27 (demonstration profile data) showing runtime profile-based accent theming, watch-status tabs, format filters, and collection cards.",
    screenshotWidth: 2000,
    screenshotHeight: 1096,
    screenshotPosition: "top center",
    diagramType: "aniview",
  },
  {
    slug: "ghost-pr",
    name: "Ghost-PR",
    repoSlug: "MehulNegi/Ghost-PR",
    category: "systems",
    categoryLabel: "Hackathon · Developer CLI",
    status: "Shipped",
    recognition: "Top 10 Position — Hacktoberfest Hackathon",
    year: "2026",
    role: "Student Project — Hacktoberfest Hackathon",
    tagline:
      "100% local Python CLI that scans staged Git diffs for issues and runs AST mutation testing on your tests.",
    challenge:
      "Running isolated AST mutations against temporary repository snapshots and optionally asking a local Ollama model to propose distinguishing tests.",
    overview:
      "Ghost-PR gives open-source contributors two focused local commands: ghost scan inspects staged Git changes for whitespace issues and suspected secrets, while ghost haunt runs baseline pytest checks followed by AST-based mutations in isolated temporary snapshots. If a mutant survives, an optional local Ollama loop (using Gemma 4 structured output) attempts to propose and verify a test that kills it.",
    problem:
      "Contributors often rely on code coverage percentages that look high even when tests fail to catch subtle logic regressions, while cloud AI PR reviewers introduce privacy and API-cost friction.",
    motivation:
      "Make pre-PR sanity checks and mutation testing approachable from the terminal without ever sending local diffs off the machine.",
    architectureSummary:
      "A Python 3.11+ CLI wrapping Git diff inspection, pytest subprocess runs, AST mutation synthesis in temporary directories, and optional local Ollama inference.",
    architectureFlow: [
      { label: "Staged Git Diff", detail: "Whitespace & secret scan (local)" },
      { label: "Baseline pytest", detail: "Verifies green starting state" },
      { label: "AST Mutations", detail: "Isolated temporary snapshots" },
      { label: "Ollama Loop", detail: "Optional test proposal & verification" },
    ],
    decisions: [
      "Executed all mutations inside ephemeral snapshot directories so the user's real working tree is never modified.",
      "Kept Ollama strictly optional so teams without local GPU models still get full scan and mutation reporting.",
    ],
    tradeOffs: [
      "Mutation testing scales with test suite execution time; targeting staged diffs narrows scope enough to stay practical locally.",
    ],
    contribution:
      "Hacktoberfest Hackathon project developed with AI-assisted tools. Repository activity includes 11 commits under MehulNegi (covering scan/haunt CLI commands, staged diff checks, snapshot-based AST mutation runner, optional Ollama test synthesis, and docs), following an initial repository commit by @rishabh1240.",
    verification: [
      "MIT-licensed Python 3.11+ CLI with unittest suite (python -m unittest discover -s tests -v); README notes development validation on macOS.",
    ],
    limitations: [
      "Disposable mutation directories are not security sandboxes — run only on trusted repositories.",
      "Development validation covers macOS; Linux and Windows are not established by that evidence, and AI test synthesis quality depends on the local Ollama model (default gemma4:e2b-it-q4_K_M).",
    ],
    nextSteps: [
      "Add structured JSON/Markdown report output suitable for CI summaries.",
    ],
    languages: [{ name: "Python", pct: 100 }],
    stack: ["Python", "Git", "pytest", "Ollama", "AST Mutation Testing"],
    githubUrl: "https://github.com/MehulNegi/Ghost-PR",
    diagramType: "ghost-pr",
  },
  {
    slug: "kyrenis",
    name: "Kyrenis",
    repoSlug: "MehulNegi/Kyrenis",
    category: "systems",
    categoryLabel: "Hackathon · Team Build",
    status: "Shipped",
    recognition: "1st Place — NST Vanguard Hackathon",
    year: "2026",
    role: "Team Member — NST Vanguard Hackathon (5-person team)",
    tagline:
      "Pharmacy workflow and medicine batch verification platform with expiry tracking, OCR-assisted lookup, and OpenFDA integration.",
    challenge:
      "Uniting role-based pharmacy operations, batch expiry monitoring, OCR/batch verification workflows, and OpenFDA drug lookup under hackathon deadlines.",
    overview:
      "Built collaboratively by a 5-member team for the NST Vanguard Hackathon (1st Place), Kyrenis addresses medicine safety and pharmacy workflow bottlenecks. It combines role-based pharmacy dashboards, batch-wise inventory and expiry tracking, distributor records, OpenFDA drug lookup, OCR/scanning workflow concepts for batch intake, and a consumer portal for verifying batch IDs and reporting suspicious medicines.",
    problem:
      "Pharmacies struggle with fragmented expiry monitoring and lack simple consumer-facing flows to verify medicine batch authenticity.",
    motivation:
      "Deliver a cohesive end-to-end prototype connecting pharmacy staff, distributors, and patients in a single operational interface.",
    architectureSummary:
      "A React + CRACO frontend deployed on Vercel connects to a FastAPI Python backend using Motor/MongoDB Atlas (hosted on Render) and queries the public OpenFDA API.",
    architectureFlow: [
      { label: "React Frontend", detail: "RBAC dashboards & consumer portal" },
      { label: "FastAPI Backend", detail: "Async REST API on Render" },
      { label: "MongoDB Atlas", detail: "Batches, expiry & reports (Motor)" },
      { label: "OpenFDA API", detail: "Structured drug lookup" },
    ],
    decisions: [
      "Used FastAPI + Motor for async MongoDB I/O alongside clean Python validation models.",
      "Separated pharmacy operator workflows from the public consumer batch-verification portal via role-based access.",
    ],
    tradeOffs: [
      "Built rapidly by a 5-person team for a hackathon; Render free-tier cold starts can introduce initial API wake latency.",
    ],
    contribution:
      "Collaborative 5-person NST Vanguard Hackathon team project (1st Place). Public repository commits are split between MehulNegi (20 commits) and @emergent-agent-e1 (12 commits), reflecting shared team and AI-assisted development rather than solo authorship.",
    verification: [
      "Frontend landing page reachable on Vercel at kyrenis.vercel.app (HTTP 200; backend batch-verification mutations and pharmacy RBAC workflows were not exercised live in this audit).",
    ],
    limitations: [
      "Hackathon prototype; production pharmaceutical use would require regulatory compliance auditing, hardened auth, and verified distributor data feeds.",
    ],
    nextSteps: [
      "Document individual module boundaries and add automated backend integration tests.",
    ],
    languages: [
      { name: "JavaScript", pct: 73.1 },
      { name: "Python", pct: 26.0 },
      { name: "CSS", pct: 0.7 },
      { name: "HTML", pct: 0.3 },
    ],
    stack: ["React", "FastAPI", "Python", "MongoDB Atlas", "OpenFDA API"],
    githubUrl: "https://github.com/MehulNegi/Kyrenis",
    liveUrl: "https://kyrenis.vercel.app",
    screenshotPath: "/images/projects/kyrenis-verification.webp",
    screenshotAlt:
      "Kyrenis landing page showing CDSCO regulatory intelligence headline, Verify a Batch and For Pharmacies actions, and sample batch CR0241001 Low Risk preview card",
    screenshotCaption:
      "Consumer batch verification entry screen and pharmacy portal link alongside a sample Low Risk batch card (hackathon prototype; sample preview state).",
    screenshotWidth: 2000,
    screenshotHeight: 1090,
    screenshotPosition: "top center",
    diagramType: "kyrenis",
  },
  {
    slug: "llm-playground",
    name: "LLM Playground",
    repoSlug: "MehulNegi/llm-playground",
    category: "ai-lab",
    categoryLabel: "AI Lab · Zero-Dependency Tool",
    status: "Experimental",
    year: "2026",
    role: "Personal Project (AI-assisted development)",
    tagline:
      "Zero-dependency browser workbench for Groq SSE streaming, prompt engineering analysis, and live token telemetry.",
    challenge:
      "Implementing real-time Server-Sent Events streaming, token-rate telemetry, and code snippet generation in pure HTML, CSS, and Vanilla JS.",
    overview:
      "A single-purpose LLM workbench built with zero frameworks, backend, or build tools. Connects directly to the Groq API over SSE streaming with configurable model selection, temperature, max tokens, and stop sequences. A deterministic rule-based analyzer flags prompt techniques (such as few-shot or chain-of-thought), exports equivalent cURL/Python snippets, and tracks time-to-first-token (TTFT), total latency, and tokens/sec when a request runs.",
    problem:
      "Heavy playground web apps hide raw HTTP payloads, streaming mechanics, and timing metrics behind opaque UI abstractions.",
    motivation:
      "Understand LLM API streaming and prompt inspection from first principles using nothing beyond native browser APIs.",
    architectureSummary:
      "Vanilla HTML5, CSS3, and JavaScript using Fetch + SSE streaming, Session Storage for ephemeral state, and a deterministic rule-based prompt technique analyzer.",
    architectureFlow: [
      { label: "Prompt & Params", detail: "Temperature, tokens, stop sequences" },
      { label: "Fetch SSE Stream", detail: "Direct browser call to Groq API" },
      { label: "Telemetry Meter", detail: "TTFT, latency & tok/s breakdown" },
      { label: "Code Export", detail: "cURL & Python request payloads" },
    ],
    decisions: [
      "Avoided frameworks and bundlers so the entire app can be inspected and opened directly in a browser.",
      "Kept prompt analysis rule-based so feedback is instant, transparent, and incurs zero extra LLM calls.",
    ],
    tradeOffs: [
      "Users supply their own Groq API key client-side via Session Storage since there is intentionally no backend proxy.",
    ],
    contribution:
      "Personal project developed with AI-assisted tools to explore direct Fetch SSE streaming, rule-based prompt inspection, and basic request telemetry in plain HTML, CSS, and JavaScript.",
    verification: [
      "Static page reachable on GitHub Pages at mehulnegi.github.io/llm-playground (HTTP 200; live Groq inference requires supplying your own API key client-side).",
    ],
    limitations: [
      "Browser-side API keys restrict this tool to personal experimentation rather than shared multi-user deployments.",
    ],
    nextSteps: [
      "Add side-by-side response comparison across two selected models.",
    ],
    languages: [{ name: "HTML", pct: 100 }],
    stack: ["HTML5", "CSS3", "JavaScript", "Groq API", "SSE"],
    githubUrl: "https://github.com/MehulNegi/llm-playground",
    liveUrl: "https://mehulnegi.github.io/llm-playground/",
    screenshotPath: "/images/projects/llm-playground-workbench.webp",
    screenshotAlt:
      "LLM Playground workbench showing openai/gpt-oss-20b model selector, parameter sliders, empty API key placeholder, few-shot review classification prompt, live rule-based FEW-SHOT (2) prompt analysis, and empty Speed and Token usage panels",
    screenshotCaption:
      "Zero-dependency Groq workbench displaying model/parameter controls, live rule-based FEW-SHOT (2) prompt analysis, and ready-state telemetry panels (no API key supplied in screenshot).",
    screenshotWidth: 2000,
    screenshotHeight: 1092,
    screenshotPosition: "top left",
    diagramType: "llm-playground",
  },
  {
    slug: "llm-pipeline-explorer",
    name: "LLM Pipeline Explorer",
    repoSlug: "MehulNegi/llm-pipeline-explorer",
    category: "ai-lab",
    categoryLabel: "AI Lab · Interactive Visualizer",
    status: "Experimental",
    year: "2026",
    role: "Personal Project (AI-assisted development)",
    tagline:
      "Single-file client-side lab for exploring tokenization, trigram vs. semantic embeddings, and 3D vector similarity.",
    challenge:
      "Running all-MiniLM-L6-v2 embeddings in-browser via Transformers.js and projecting 384D vectors into interactive 3D space with zero servers.",
    overview:
      "LLM Pipeline Explorer packs an interactive educational pipeline into a single index.html file with no backend or API keys. A frequency-based tokenizer with [UNK] fallback feeds side-by-side 64D character trigram hashes (lexical spelling similarity) and 384D all-MiniLM-L6-v2 embeddings (semantic meaning). In the captured trigram comparison, spelling overlap drives \"The cat sat on the mat.\" / \"The bat sat on the mat.\" (0.857) higher than \"I love programming in Python.\" / \"Coding in Python is my passion.\" (0.556)—illustrating why semantic embeddings matter—all inspectable in a 3D Plotly.js projection.",
    problem:
      "Beginners often treat tokenization, embeddings, and vector search as magical black boxes because running real models usually requires Python setups or paid APIs.",
    motivation:
      "Make the intuition gap between lexical similarity and semantic similarity tangible right inside a single shareable HTML file.",
    architectureSummary:
      "A single-file HTML5 + Vanilla JS app combining a custom tokenizer, Transformers.js (all-MiniLM-L6-v2) running locally in-browser, random projection down to 3D, and Plotly.js interactive charts.",
    architectureFlow: [
      { label: "Tokenizer", detail: "Frequency vocab + [UNK] fallback" },
      { label: "64D vs 384D", detail: "Trigram hashes vs. MiniLM-L6-v2" },
      { label: "Random Projection", detail: "384D vectors mapped to 3D" },
      { label: "Plotly.js Space", detail: "Cosine similarity & neighbors" },
    ],
    decisions: [
      "Used random projection in JS instead of heavy UMAP/t-SNE libraries so 3D plotting stays fast and self-contained.",
      "Paired lexical (64D trigram) and semantic (384D MiniLM) views side by side to make the conceptual contrast unmistakable.",
    ],
    tradeOffs: [
      "Random projection is a fast visual approximation and does not preserve all semantic relationships or local cluster fidelity the way higher-order methods like UMAP can, traded for zero heavy dependencies and instant recalculation.",
    ],
    contribution:
      "Personal learning experiment developed with AI-assisted tools to visualize tokenization, lexical vs. semantic embeddings, and cosine similarity in the browser.",
    verification: [
      "Static page reachable on GitHub Pages at mehulnegi.github.io/llm-pipeline-explorer (HTTP 200); spelling-based trigram tokenization and 3D Plotly plotting exercised live in-browser.",
    ],
    limitations: [
      "Initial browser download of the Transformers.js model weights depends on network speed before caching locally.",
    ],
    nextSteps: [
      "Add preset sentence packs demonstrating polysemy and cross-topic semantic clustering.",
    ],
    languages: [{ name: "HTML", pct: 100 }],
    stack: ["JavaScript", "Transformers.js", "Plotly.js", "HTML5"],
    githubUrl: "https://github.com/MehulNegi/llm-pipeline-explorer",
    liveUrl: "https://mehulnegi.github.io/llm-pipeline-explorer/",
    screenshotPath: "/images/projects/llm-pipeline-explorer-embeddings.webp",
    screenshotAlt:
      "LLM Pipeline Explorer interactive 3D Plotly scatter plot of eight sentences alongside the closest sentence pairs cosine similarity table and custom sentence input",
    screenshotCaption:
      "Interactive 3D Plotly projection paired with cosine similarity rankings for closest sentence pairs (approximate random projection used for client-side display).",
    screenshotWidth: 2000,
    screenshotHeight: 1089,
    screenshotPosition: "center",
    screenshotFit: "cover",
    diagramType: "llm-pipeline",
  },
];

export const FLAGSHIP_PROJECTS = PROJECTS.filter(
  (p) => typeof p.featuredRank === "number"
).sort((a, b) => (a.featuredRank ?? 99) - (b.featuredRank ?? 99));

export const OPEN_SOURCE_PRS: PullRequestItem[] = [
  {
    id: "cotal-2490",
    repo: "Cotal-AI/Cotal",
    prNumber: 2490,
    title: "fix(cli): name a remedy the seed-store refusal actually accepts",
    url: "https://github.com/Cotal-AI/Cotal/pull/2490",
    category: "AI & Robotics",
    purpose: "Bug fix",
    impactTag: "CLI Fix",
    status: "Merged",
    mergedAt: "2026-10-07",
    filesChanged: 7,
    additions: 48,
    deletions: 7,
    featured: true,
    highlight: true,
    problem:
      "The seed-store refusal message suggested a remedy flag/action that the CLI itself rejected.",
    outcome:
      "Updated the error message and related files so the suggested remedy matches what the refusal handler actually accepts.",
  },
  {
    id: "hflow-492",
    repo: "Hebbian-Robotics/hflow",
    prNumber: 492,
    title: "fix: validate camera FPS thresholds",
    url: "https://github.com/Hebbian-Robotics/hflow/pull/492",
    category: "AI & Robotics",
    purpose: "Bug fix",
    impactTag: "Robotics",
    status: "Merged",
    mergedAt: "2026-09-10",
    filesChanged: 2,
    additions: 72,
    deletions: 4,
    featured: true,
    highlight: true,
    problem:
      "Invalid camera FPS threshold values were not properly validated before use.",
    outcome:
      "Added explicit threshold validation to reject malformed camera frame-rate configurations.",
  },
  {
    id: "stdlib-14926",
    repo: "stdlib-js/stdlib",
    prNumber: 14926,
    title: "chore: fix EditorConfig lint errors",
    url: "https://github.com/stdlib-js/stdlib/pull/14926",
    category: "Major OSS",
    purpose: "Testing & tooling",
    impactTag: "Linting",
    status: "Merged",
    mergedAt: "2026-09-15",
    filesChanged: 1,
    additions: 11,
    deletions: 11,
    featured: true,
    problem:
      "Repository file failed EditorConfig formatting checks in stdlib's strict lint suite.",
    outcome:
      "Resolved EditorConfig lint errors to restore repository formatting conformance.",
  },
  {
    id: "fcc-70318",
    repo: "freeCodeCamp/freeCodeCamp",
    prNumber: 70318,
    title: "fix(curriculum): format business card lab",
    url: "https://github.com/freeCodeCamp/freeCodeCamp/pull/70318",
    category: "Major OSS",
    purpose: "Testing & tooling",
    impactTag: "Curriculum",
    status: "Merged",
    mergedAt: "2026-09-23",
    filesChanged: 1,
    additions: 51,
    deletions: 51,
    featured: true,
    problem:
      "Formatting inconsistency inside the curriculum business card lab instructions.",
    outcome:
      "Standardized formatting in the lab to match freeCodeCamp curriculum conventions.",
  },
  {
    id: "cotal-2383",
    repo: "Cotal-AI/Cotal",
    prNumber: 2383,
    title: "docs(cli): say what running from a dev clone needs",
    url: "https://github.com/Cotal-AI/Cotal/pull/2383",
    category: "AI & Robotics",
    purpose: "Documentation",
    impactTag: "Docs",
    status: "Merged",
    mergedAt: "2026-10-10",
    filesChanged: 3,
    additions: 32,
    deletions: 4,
    problem:
      "CLI documentation omitted requirements needed when running directly from a development clone.",
    outcome:
      "Clarified local dev-clone setup requirements across 3 documentation files.",
  },
  {
    id: "avoid-ai-192",
    repo: "conorbronsdon/avoid-ai-writing",
    prNumber: 192,
    title: "ci: run detector tests for CLI changes",
    url: "https://github.com/conorbronsdon/avoid-ai-writing/pull/192",
    category: "AI & Robotics",
    purpose: "Testing & tooling",
    impactTag: "CI / Tests",
    status: "Merged",
    mergedAt: "2026-09-12",
    filesChanged: 1,
    additions: 6,
    deletions: 0,
    highlight: true,
    problem:
      "CLI-only pull requests did not trigger the detector test suite in CI.",
    outcome:
      "Expanded CI path triggers so CLI changes run detector regression checks automatically.",
  },
  {
    id: "archive-216",
    repo: "amponce/archive-movie-browser",
    prNumber: 216,
    title: "fix: limit search query length",
    url: "https://github.com/amponce/archive-movie-browser/pull/216",
    category: "Major OSS",
    purpose: "Bug fix",
    impactTag: "Input Safety",
    status: "Merged",
    mergedAt: "2026-09-22",
    filesChanged: 4,
    additions: 23,
    deletions: 3,
    problem:
      "Unbounded search query inputs could be submitted to the archive browser.",
    outcome:
      "Added a search query length limit across 4 files to guard input handling.",
  },
  {
    id: "archive-141",
    repo: "amponce/archive-movie-browser",
    prNumber: 141,
    title: "docs: add changelog",
    url: "https://github.com/amponce/archive-movie-browser/pull/141",
    category: "Major OSS",
    purpose: "Documentation",
    impactTag: "Docs",
    status: "Merged",
    mergedAt: "2026-09-21",
    filesChanged: 3,
    additions: 91,
    deletions: 1,
    problem:
      "Repository lacked a centralized changelog documenting releases and changes.",
    outcome:
      "Added a structured changelog file to track updates.",
  },
  {
    id: "devforge-151",
    repo: "NST-DEVFORGE/DevForge",
    prNumber: 151,
    title: "fix: add missing routes to sitemap",
    url: "https://github.com/NST-DEVFORGE/DevForge/pull/151",
    category: "Community",
    purpose: "Bug fix",
    impactTag: "SEO / Web",
    status: "Merged",
    mergedAt: "2026-09-23",
    filesChanged: 1,
    additions: 2,
    deletions: 0,
    problem:
      "Several live routes were absent from the generated club portal sitemap.",
    outcome:
      "Added missing routes so search engines index the full DevForge site.",
  },
  {
    id: "devboard-495",
    repo: "anoopcodehack/DevBoard",
    prNumber: 495,
    title: "feat: display pomodoro sessions based on estimate",
    url: "https://github.com/anoopcodehack/DevBoard/pull/495",
    category: "Community",
    purpose: "Feature",
    impactTag: "Feature",
    status: "Merged",
    mergedAt: "2026-09-01",
    filesChanged: 1,
    additions: 26,
    deletions: 1,
    problem:
      "Task estimates did not translate into visible Pomodoro session counts.",
    outcome:
      "Displayed estimated Pomodoro session counts directly in the task UI.",
  },
  {
    id: "nextbench-34",
    repo: "sonamii/next-bench",
    prNumber: 34,
    title: "Updated the README file",
    url: "https://github.com/sonamii/next-bench/pull/34",
    category: "Community",
    purpose: "Documentation",
    impactTag: "Docs",
    status: "Merged",
    mergedAt: "2026-08-27",
    filesChanged: 1,
    additions: 0,
    deletions: 10,
    problem:
      "Repository README contained outdated text that needed cleanup.",
    outcome:
      "Trimmed outdated content from the Next-Bench README.",
  },
  {
    id: "workbook-31",
    repo: "NST-DEVFORGE/workbook",
    prNumber: 31,
    title: "Sign the workbook: Mehul Negi",
    url: "https://github.com/NST-DEVFORGE/workbook/pull/31",
    category: "Community",
    purpose: "Community",
    impactTag: "Milestone",
    status: "Merged",
    mergedAt: "2026-09-22",
    filesChanged: 1,
    additions: 6,
    deletions: 0,
    problem: "Onboarding contribution to the NST DevForge member workbook.",
    outcome: "Added entry to the club workbook.",
  },
  {
    id: "firstcontrib-125305",
    repo: "firstcontributions/first-contributions",
    prNumber: 125305,
    title: "Add Mehul Negi to Contributors list",
    url: "https://github.com/firstcontributions/first-contributions/pull/125305",
    category: "Community",
    purpose: "Community",
    impactTag: "Milestone",
    status: "Merged",
    mergedAt: "2026-09-22",
    filesChanged: 1,
    additions: 1,
    deletions: 0,
    problem: "First open-source workflow practice PR.",
    outcome: "Added contributor entry via fork → branch → PR workflow.",
  },
  {
    id: "devwall-4",
    repo: "ssagar1999/our-dev-wall",
    prNumber: 4,
    title: "Added my profile",
    url: "https://github.com/ssagar1999/our-dev-wall/pull/4",
    category: "Community",
    purpose: "Community",
    impactTag: "Milestone",
    status: "Merged",
    mergedAt: "2026-08-21",
    filesChanged: 1,
    additions: 7,
    deletions: 0,
    problem: "Community developer wall profile submission.",
    outcome: "Added profile card to the shared directory.",
  },
];

export const FEATURED_PRS = OPEN_SOURCE_PRS.filter((pr) => pr.featured);

export const EXPERTISE_GROUPS: ExpertiseGroup[] = [
  {
    title: "Languages & Foundations",
    summary: "Core languages I am actively learning and practicing.",
    items: ["Python", "JavaScript", "TypeScript", "Java", "HTML", "CSS"],
    evidence: [
      { label: "AlgoLab", slug: "algolab" },
      { label: "Ghost-PR", slug: "ghost-pr" },
    ],
  },
  {
    title: "Frameworks & Development Tools",
    summary: "Tools and libraries used across student and hackathon projects.",
    items: [
      "React",
      "Next.js",
      "Node.js",
      "Vite",
      "Tailwind CSS",
      "Git",
      "GitHub",
      "Vercel",
    ],
    evidence: [
      { label: "Next-Bench", slug: "next-bench" },
      { label: "AniView", slug: "aniview" },
    ],
  },
  {
    title: "Technologies Explored Through Projects",
    summary: "Systems and runtimes encountered through coursework, teams, and experiments.",
    items: [
      "PostgreSQL",
      "Supabase",
      "GraphQL",
      "Kafka",
      "OpenSearch",
      "Local LLMs",
      "WebAssembly",
      "Pyodide",
      "TeaVM",
    ],
    evidence: [
      { label: "Shelf-Sync", slug: "shelf-sync" },
      { label: "AlgoLab", slug: "algolab" },
      { label: "LLM Pipeline Explorer", slug: "llm-pipeline-explorer" },
    ],
  },
];

export const CURRENT_WORK = [
  {
    title: "AlgoLab",
    note: "Exploring algorithm visualization and programming education.",
    href: "/projects/algolab",
    linkLabel: "View project",
  },
  {
    title: "Native macOS Development",
    note: "Experimenting with native applications and AI-assisted tools.",
  },
  {
    title: "Open Source",
    note: "Learning from public repositories and contributing where possible.",
    href: "/open-source",
    linkLabel: "View contributions",
  },
];

export const HIGHLIGHTED_PRS = OPEN_SOURCE_PRS.filter((pr) => pr.highlight);

export const EXPLORING_TOPICS = [
  "Running Python and Java cleanly inside isolated browser Web Workers",
  "Preventing overselling with concurrency-safe database inventory reservations",
  "Guaranteeing reliable event propagation via a PostgreSQL transactional outbox",
  "Integrating local LLM inference with Ollama into developer CLIs",
  "Writing small, accurate, verifiable pull requests across public repositories",
];
