export type ProjectCategory = "featured" | "hackathon" | "lab";

export type ProjectStatus =
  | "SHIPPED"
  | "IN DEVELOPMENT"
  | "EXPERIMENTAL"
  | "ACTIVE";

export interface EducationEntry {
  id: string;
  institution: string;
  period: string;
  program: string;
  status: "CURRENT" | "COMPLETED";
}

export interface ActivityDay {
  day: number;
  label: string;
  commits: number;
  level: 0 | 1 | 2 | 3;
}

export interface ProjectItem {
  id: string;
  name: string;
  repoSlug: string;
  category: ProjectCategory;
  status: ProjectStatus;
  badge: string;
  tagline: string;
  description: string;
  architectureHighlights: string[];
  languages: { name: string; pct: number }[];
  techStack: string[];
  githubUrl: string;
  liveUrl?: string;
  stars: number;
  forks: number;
  accent: "cyan" | "violet" | "emerald" | "amber";
  previewType:
    | "next-bench"
    | "aniview"
    | "algolab"
    | "ghost-pr"
    | "shelf-sync"
    | "kyrenis"
    | "llm-playground"
    | "llm-pipeline";
  metrics: { label: string; value: string }[];
  yearLabel: string;
}

export interface PullRequestItem {
  id: string;
  repo: string;
  prNumber: number;
  title: string;
  url: string;
  category: "Major OSS" | "AI & DevTools" | "Community";
  impactTag: string;
  accent: "cyan" | "violet" | "emerald" | "amber";
}

export const PROFILE = {
  name: "Mehul Negi",
  handle: "@MehulNegi",
  initials: "MN",
  role: "Software Developer & CS Student",
  headlineLines: ["BUILDING", "INTELLIGENT", "SYSTEMS"],
  bio: "CS Student • Software Developer • Building native macOS apps, AI systems & full-stack applications • Open Source",
  summary:
    "Based in Bangalore, India. I engineer full-stack web platforms, interactive algorithm sandboxes, local-first AI developer tools, and native macOS software—while actively shipping merged pull requests to open-source ecosystems.",
  location: "Bangalore, India",
  timezone: "Asia/Kolkata",
  email: "mehulnegi2008@gmail.com",
  avatarUrl: "https://avatars.githubusercontent.com/u/75469921?v=4",
  githubUrl: "https://github.com/MehulNegi",
  linkedinUrl: "https://www.linkedin.com/in/mehul-negi",
  xUrl: "https://x.com/mehulnegi27",
  stackOverflowUrl: "https://stackoverflow.com/users/32454055/mehul",
  orgs: ["sonamii", "NST-DEVFORGE", "Cotal-AI"],
  stats: [
    { label: "Public Repos", value: "117+", detail: "Active GitHub catalog" },
    { label: "Merged PRs", value: "14", detail: "Across major OSS repos" },
    { label: "Contributions", value: "202", detail: "Last 12 months" },
    { label: "Flagship Builds", value: "08", detail: "Featured, AI & Hackathon" },
  ],
  achievements: [
    { title: "Pull Shark", detail: "Multiple merged pull requests across OSS" },
    { title: "Pair Extraordinaire", detail: "Co-authored collaborative engineering" },
    { title: "GitHub Pro", detail: "Verified active builder profile" },
  ],
};

export const TECH_STACK_ROW_1 = [
  "TypeScript",
  "Next.js 16",
  "React 19",
  "Node.js",
  "Fastify",
  "Python",
  "FastAPI",
  "PostgreSQL",
  "Supabase",
  "Drizzle ORM",
  "Kafka",
  "OpenSearch",
];

export const TECH_STACK_ROW_2 = [
  "GraphQL",
  "Tailwind CSS",
  "Framer Motion",
  "MongoDB Atlas",
  "Pyodide",
  "TeaVM",
  "Transformers.js",
  "Ollama",
  "Groq SSE",
  "Plotly.js",
  "Java 17",
  "Linux & macOS",
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: "next-bench",
    name: "Next-Bench",
    repoSlug: "sonamii/next-bench",
    category: "featured",
    status: "ACTIVE",
    badge: "FEATURED // 01",
    tagline: "Comprehensive discovery & planning tool for students.",
    description:
      "A student-first academic platform for exploring universities, colleges, and tuition providers. Dynamic /edu/[slug] profiles render structured MDX-like data directly from Supabase/PostgreSQL, paired with authenticated /me student dashboards for saving admission goals and target institutions.",
    architectureHighlights: [
      "Built on Next.js 16, React 19, TypeScript 5.8, Once UI, Tailwind CSS 4 & Sass",
      "Dynamic /edu/[slug] education profile engine backed by Supabase & Drizzle ORM",
      "Authenticated /me student workspace supporting admission goals & up to 3 target universities",
      "Persistent adaptive dark/light theme architecture with MIT open-source license",
    ],
    languages: [
      { name: "TypeScript", pct: 81.2 },
      { name: "JavaScript", pct: 9.5 },
      { name: "MDX", pct: 6.5 },
      { name: "CSS", pct: 2.8 },
    ],
    techStack: ["Next.js 16", "React 19", "TypeScript", "Supabase", "PostgreSQL", "Drizzle ORM", "Tailwind 4"],
    githubUrl: "https://github.com/sonamii/next-bench",
    liveUrl: "https://next-bench-dev.vercel.app/",
    stars: 4,
    forks: 2,
    accent: "cyan",
    previewType: "next-bench",
    metrics: [
      { label: "STACK", value: "Next 16" },
      { label: "STARS", value: "4" },
      { label: "FORKS", value: "2" },
    ],
    yearLabel: "ORG: @sonamii",
  },
  {
    id: "aniview",
    name: "AniView",
    repoSlug: "MehulNegi/AniView",
    category: "featured",
    status: "SHIPPED",
    badge: "FEATURED // 02",
    tagline: "Adaptive AniList profile viewer powered by GraphQL.",
    description:
      "A sleek AniList profile viewer engineered with Next.js, TypeScript, and the AniList GraphQL API. Fetches anime & manga collections with aggregate statistics, instant search and status filtering, rich entry modals, and dynamic color theming derived straight from each user's profile palette.",
    architectureHighlights: [
      "Direct AniList GraphQL API integration with structured user stats (titles, episodes, mean score)",
      "Dynamic runtime theme derivation matching the viewed user's AniList profile accent color",
      "Responsive search, media status filtering, and animated detail modal overlays",
      "Displays synopses, genres, studios, season metadata, and personal score breakdowns",
    ],
    languages: [
      { name: "TypeScript", pct: 54.2 },
      { name: "CSS", pct: 44.8 },
      { name: "JavaScript", pct: 1.0 },
    ],
    techStack: ["Next.js", "TypeScript", "GraphQL", "AniList API", "CSS"],
    githubUrl: "https://github.com/MehulNegi/AniView",
    liveUrl: "https://ani-view.vercel.app",
    stars: 1,
    forks: 0,
    accent: "violet",
    previewType: "aniview",
    metrics: [
      { label: "API", value: "GraphQL" },
      { label: "THEMING", value: "Dynamic" },
      { label: "STARS", value: "1" },
    ],
    yearLabel: "PINNED",
  },
  {
    id: "algolab",
    name: "AlgoLab",
    repoSlug: "MehulNegi/AlgoLab",
    category: "featured",
    status: "IN DEVELOPMENT",
    badge: "FEATURED // 03",
    tagline: "Multi-language DSA visualizer running real code in the browser.",
    description:
      "An interactive browser-based DSA workspace spanning 12 curriculum categories and 32 topics with real execution for Bubble, Selection, Insertion, and Merge Sort. Executes real TypeScript, Python (Pyodide Web Worker), and Java 17 (TeaVM Worker) code that emits immutable trace frames for step-by-step scrubbing.",
    architectureHighlights: [
      "Dual Web Worker runtimes: Pyodide for Python and TeaVM (Java 17 bytecode → JS) in-browser",
      "Immutable execution trace frames piped into a unified timeline scrubber & playback controller",
      "Scoped variable inspection alongside Merge Sort recursion tree & call stack visualization",
      "12 structured curriculum categories, 32 interactive lessons, and Vitest test coverage",
    ],
    languages: [
      { name: "TypeScript", pct: 78.3 },
      { name: "CSS", pct: 10.0 },
      { name: "Java", pct: 5.5 },
      { name: "Python", pct: 4.4 },
    ],
    techStack: ["React", "Vite", "TypeScript", "Pyodide", "TeaVM", "Tailwind CSS", "Radix UI", "Vitest"],
    githubUrl: "https://github.com/MehulNegi/AlgoLab",
    liveUrl: "https://algolab-tan.vercel.app/",
    stars: 0,
    forks: 0,
    accent: "emerald",
    previewType: "algolab",
    metrics: [
      { label: "TOPICS", value: "32" },
      { label: "RUNTIMES", value: "TS / Py / Java" },
      { label: "WORKERS", value: "WASM" },
    ],
    yearLabel: "IN-BROWSER IDE",
  },
];

export const HACKATHON_PROJECTS: ProjectItem[] = [
  {
    id: "ghost-pr",
    name: "Ghost-PR",
    repoSlug: "MehulNegi/Ghost-PR",
    category: "hackathon",
    status: "SHIPPED",
    badge: "HACKATHON // CLI",
    tagline: "Scan your changes. Haunt your tests.",
    description:
      "A 100% local Python CLI for open-source contributors. `ghost scan` inspects staged Git diffs for whitespace traps and leaked secrets, while `ghost haunt` runs baseline pytest checks and AST-based mutations on isolated snapshots—optionally prompting a local Ollama model to synthesize distinguishing tests.",
    architectureHighlights: [
      "Zero cloud dependency: staged Git diff analysis for secrets & hygiene runs locally",
      "AST-based mutation testing against ephemeral temporary repository snapshots",
      "Optional local Ollama LLM loop that proposes & verifies tests killing surviving mutants",
      "Clean Python 3.11+ CLI architecture with MIT license for macOS/Linux workflows",
    ],
    languages: [{ name: "Python", pct: 100 }],
    techStack: ["Python 3.11+", "Git AST", "pytest", "Ollama", "Mutation Testing"],
    githubUrl: "https://github.com/MehulNegi/Ghost-PR",
    stars: 0,
    forks: 0,
    accent: "amber",
    previewType: "ghost-pr",
    metrics: [
      { label: "PRIVACY", value: "100% Local" },
      { label: "ENGINE", value: "AST Mutants" },
    ],
    yearLabel: "HACKATHON",
  },
  {
    id: "shelf-sync",
    name: "Shelf-Sync",
    repoSlug: "MehulNegi/Shelf-Sync",
    category: "hackathon",
    status: "SHIPPED",
    badge: "HACKATHON // FULLSTACK",
    tagline: "Multi-city retail storefront with real-time inventory sync.",
    description:
      "A distributed commerce prototype uniting a multi-city customer storefront (with concurrency-safe 30-second cart reservations) and a shopkeeper dashboard. Pairs React/Vite and Fastify with PostgreSQL transactional outbox publishing to Kafka and live product search projections in OpenSearch.",
    architectureHighlights: [
      "PostgreSQL as transactional source of truth with 30-second race-safe cart reservations",
      "Transactional outbox pattern streaming inventory mutations into Aiven Kafka topics",
      "Near-real-time search projections indexed in Aiven OpenSearch via Fastify API",
      "Dual workspace: customer storefront + shopkeeper orders & earnings simulator",
    ],
    languages: [
      { name: "TypeScript", pct: 81.8 },
      { name: "JavaScript", pct: 10.8 },
      { name: "CSS", pct: 5.4 },
      { name: "PLpgSQL", pct: 1.9 },
    ],
    techStack: ["React", "TypeScript", "Fastify", "PostgreSQL", "Kafka", "OpenSearch", "Vite"],
    githubUrl: "https://github.com/MehulNegi/Shelf-Sync",
    liveUrl: "https://shelf-sync-tau.vercel.app",
    stars: 0,
    forks: 0,
    accent: "cyan",
    previewType: "shelf-sync",
    metrics: [
      { label: "PIPELINE", value: "Kafka Outbox" },
      { label: "LOCK", value: "30s Safe" },
    ],
    yearLabel: "HACKATHON",
  },
  {
    id: "kyrenis",
    name: "Kyrenis",
    repoSlug: "MehulNegi/Kyrenis",
    category: "hackathon",
    status: "SHIPPED",
    badge: "HACKATHON // AI OS",
    tagline: "AI-powered Pharmacy Operating System & anti-counterfeit portal.",
    description:
      "Built by a 5-member team to improve medicine safety and combat counterfeit pharmaceuticals. Combines role-based authentication, pharmacy analytics, batch-wise inventory and expiry tracking, OpenFDA drug lookup, and a consumer verification portal for flagging suspicious batches.",
    architectureHighlights: [
      "Role-based access across pharmacy operators, distributors, and consumers",
      "Batch-level inventory & expiry alerting powered by FastAPI & Motor/MongoDB Atlas",
      "Live OpenFDA integration for structured drug lookup and safety checks",
      "Consumer authenticity portal for verifying batch IDs and reporting counterfeits",
    ],
    languages: [
      { name: "JavaScript", pct: 73.0 },
      { name: "Python", pct: 26.0 },
      { name: "Other", pct: 1.0 },
    ],
    techStack: ["React", "FastAPI", "Python", "MongoDB Atlas", "OpenFDA API", "CRACO"],
    githubUrl: "https://github.com/MehulNegi/Kyrenis",
    liveUrl: "https://kyrenis.vercel.app",
    stars: 0,
    forks: 0,
    accent: "violet",
    previewType: "kyrenis",
    metrics: [
      { label: "TEAM", value: "5 Builders" },
      { label: "API", value: "OpenFDA" },
    ],
    yearLabel: "HACKATHON",
  },
];

export const LAB_PROJECTS: ProjectItem[] = [
  {
    id: "llm-playground",
    name: "LLM Playground",
    repoSlug: "MehulNegi/llm-playground",
    category: "lab",
    status: "EXPERIMENTAL",
    badge: "AI LAB // INFERENCE",
    tagline: "Zero-dependency Groq inference workbench with live telemetry.",
    description:
      "A lightweight browser-based LLM playground built purely with HTML5, CSS3, and Vanilla JS. Streams responses over Server-Sent Events (SSE) via Groq, tracks TTFT and tokens/sec in real time, exports cURL/Python snippets, and analyzes prompts for zero/one/few-shot, CoT, and role-prompting patterns.",
    architectureHighlights: [
      "Zero frameworks or backend: direct browser Fetch + SSE streaming against Groq API",
      "Dynamic model discovery with multi-turn retention, temperature, stop sequences & reasoning controls",
      "Live inference telemetry: TTFT, total latency, tokens/sec, input/reasoning/output token splits",
      "Built-in rule-based prompt engineering analyzer & one-click cURL / Python code generation",
    ],
    languages: [{ name: "HTML / JS", pct: 100 }],
    techStack: ["Vanilla JS", "Groq API", "SSE Streaming", "Prompt Analysis", "Session Storage"],
    githubUrl: "https://github.com/MehulNegi/llm-playground",
    stars: 0,
    forks: 0,
    accent: "cyan",
    previewType: "llm-playground",
    metrics: [
      { label: "DEPS", value: "Zero" },
      { label: "STREAM", value: "Groq SSE" },
    ],
    yearLabel: "AI TOOLING",
  },
  {
    id: "llm-pipeline-explorer",
    name: "LLM Pipeline Explorer",
    repoSlug: "MehulNegi/llm-pipeline-explorer",
    category: "lab",
    status: "EXPERIMENTAL",
    badge: "AI LAB // VECTORS",
    tagline: "Interactive tokenization, embeddings & 3D vector visualizer.",
    description:
      "A single-file client-side educational lab unpacking LLM internals without servers or API keys. Compare custom frequency tokenization with `[UNK]` fallback, inspect 64D character trigram hashes versus 384D `all-MiniLM-L6-v2` semantic embeddings in-browser, and explore cosine similarity in 3D via Plotly.js.",
    architectureHighlights: [
      "Single-file index.html app running Transformers.js (`all-MiniLM-L6-v2`) locally in-browser",
      "Side-by-side comparison: 64D spelling-based trigram hashes vs. 384D semantic embeddings",
      "Interactive 3D scatter projection powered by Plotly.js random projection math",
      "Real-time cosine similarity matrices and nearest-neighbor exploration with zero API keys",
    ],
    languages: [{ name: "HTML / JS", pct: 100 }],
    techStack: ["Transformers.js", "all-MiniLM-L6-v2", "Plotly.js", "Cosine Similarity", "3D Vectors"],
    githubUrl: "https://github.com/MehulNegi/llm-pipeline-explorer",
    stars: 0,
    forks: 0,
    accent: "violet",
    previewType: "llm-pipeline",
    metrics: [
      { label: "MODEL", value: "MiniLM-L6" },
      { label: "DIMS", value: "384D → 3D" },
    ],
    yearLabel: "INTERACTIVE",
  },
];

export const ALL_PROJECTS: ProjectItem[] = [
  ...FEATURED_PROJECTS,
  ...HACKATHON_PROJECTS,
  ...LAB_PROJECTS,
];

export const EDUCATION_ENTRIES: EducationEntry[] = [
  {
    id: "nst",
    institution: "Newton School of Technology",
    period: "2026 – 2030",
    program: "B.Tech / Undergraduate (Currently Studying)",
    status: "CURRENT",
  },
  {
    id: "spicse",
    institution: "St. Patrick's Academy (ICSE)",
    period: "High School",
    program: "PCM (Physics, Chemistry, Mathematics)",
    status: "COMPLETED",
  },
];

// TODO: replace mock commit counts with live GitHub GraphQL/REST API data when ready
const RAW_30D_COMMITS: number[] = [
  1, 0, 3, 2, 0, 4, 6,
  2, 1, 0, 3, 5, 2, 0,
  1, 4, 7, 3, 2, 0, 1,
  5, 3, 0, 2, 4, 6, 3,
  1, 4,
];

const toActivityLevel = (commits: number): 0 | 1 | 2 | 3 => {
  if (commits <= 0) return 0;
  if (commits <= 2) return 1;
  if (commits <= 4) return 2;
  return 3;
};

export const GITHUB_ACTIVITY_30D: ActivityDay[] = RAW_30D_COMMITS.map(
  (commits, idx) => ({
    day: idx + 1,
    label: `D-${String(30 - idx).padStart(2, "0")}`,
    commits,
    level: toActivityLevel(commits),
  })
);

export const OPEN_SOURCE_PRS: PullRequestItem[] = [
  {
    id: "fcc-70318",
    repo: "freeCodeCamp/freeCodeCamp",
    prNumber: 70318,
    title: "fix(curriculum): format business card lab",
    url: "https://github.com/freeCodeCamp/freeCodeCamp/pull/70318",
    category: "Major OSS",
    impactTag: "Curriculum",
    accent: "emerald",
  },
  {
    id: "stdlib-14926",
    repo: "stdlib-js/stdlib",
    prNumber: 14926,
    title: "chore: fix EditorConfig lint errors",
    url: "https://github.com/stdlib-js/stdlib/pull/14926",
    category: "Major OSS",
    impactTag: "Linting",
    accent: "cyan",
  },
  {
    id: "cotal-2490",
    repo: "Cotal-AI/Cotal",
    prNumber: 2490,
    title: "fix(cli): name a remedy the seed-store refusal actually accepts",
    url: "https://github.com/Cotal-AI/Cotal/pull/2490",
    category: "AI & DevTools",
    impactTag: "CLI Fix",
    accent: "violet",
  },
  {
    id: "cotal-2383",
    repo: "Cotal-AI/Cotal",
    prNumber: 2383,
    title: "docs(cli): say what running from a dev clone needs",
    url: "https://github.com/Cotal-AI/Cotal/pull/2383",
    category: "AI & DevTools",
    impactTag: "Docs",
    accent: "violet",
  },
  {
    id: "hflow-492",
    repo: "Hebbian-Robotics/hflow",
    prNumber: 492,
    title: "fix: validate camera FPS thresholds",
    url: "https://github.com/Hebbian-Robotics/hflow/pull/492",
    category: "AI & DevTools",
    impactTag: "Robotics",
    accent: "amber",
  },
  {
    id: "avoid-ai-192",
    repo: "conorbronsdon/avoid-ai-writing",
    prNumber: 192,
    title: "ci: run detector tests for CLI changes",
    url: "https://github.com/conorbronsdon/avoid-ai-writing/pull/192",
    category: "AI & DevTools",
    impactTag: "CI / Tests",
    accent: "cyan",
  },
  {
    id: "archive-216",
    repo: "amponce/archive-movie-browser",
    prNumber: 216,
    title: "fix: limit search query length",
    url: "https://github.com/amponce/archive-movie-browser/pull/216",
    category: "Major OSS",
    impactTag: "Security / UX",
    accent: "emerald",
  },
  {
    id: "archive-141",
    repo: "amponce/archive-movie-browser",
    prNumber: 141,
    title: "docs: add changelog",
    url: "https://github.com/amponce/archive-movie-browser/pull/141",
    category: "Major OSS",
    impactTag: "Docs",
    accent: "emerald",
  },
  {
    id: "devforge-151",
    repo: "NST-DEVFORGE/DevForge",
    prNumber: 151,
    title: "fix: add missing routes to sitemap",
    url: "https://github.com/NST-DEVFORGE/DevForge/pull/151",
    category: "Community",
    impactTag: "SEO / Web",
    accent: "cyan",
  },
  {
    id: "devboard-495",
    repo: "anoopcodehack/DevBoard",
    prNumber: 495,
    title: "feat: display pomodoro sessions based on estimate",
    url: "https://github.com/anoopcodehack/DevBoard/pull/495",
    category: "Community",
    impactTag: "Feature",
    accent: "violet",
  },
  {
    id: "nextbench-34",
    repo: "sonamii/next-bench",
    prNumber: 34,
    title: "Updated the README file",
    url: "https://github.com/sonamii/next-bench/pull/34",
    category: "Community",
    impactTag: "Docs",
    accent: "cyan",
  },
  {
    id: "workbook-31",
    repo: "NST-DEVFORGE/workbook",
    prNumber: 31,
    title: "Sign the workbook: Mehul Negi",
    url: "https://github.com/NST-DEVFORGE/workbook/pull/31",
    category: "Community",
    impactTag: "Community",
    accent: "amber",
  },
  {
    id: "firstcontrib-125305",
    repo: "firstcontributions/first-contributions",
    prNumber: 125305,
    title: "Add Mehul Negi to Contributors list",
    url: "https://github.com/firstcontributions/first-contributions/pull/125305",
    category: "Community",
    impactTag: "Milestone",
    accent: "emerald",
  },
  {
    id: "devwall-4",
    repo: "ssagar1999/our-dev-wall",
    prNumber: 4,
    title: "Added my profile",
    url: "https://github.com/ssagar1999/our-dev-wall/pull/4",
    category: "Community",
    impactTag: "Profile",
    accent: "amber",
  },
];

export const FOCUS_PILLARS = [
  {
    index: "01",
    title: "Full-Stack Architecture",
    description:
      "Designing resilient Next.js, React 19, Fastify, and PostgreSQL/Supabase systems with transactional integrity and clean UX.",
    accent: "cyan" as const,
  },
  {
    index: "02",
    title: "AI Systems & Local Tooling",
    description:
      "Building Groq SSE playgrounds, client-side Transformers.js vector visualizers, and local Ollama-assisted CLI workflows.",
    accent: "violet" as const,
  },
  {
    index: "03",
    title: "Interactive Engineering & CS",
    description:
      "Compiling real Python and Java runtimes to Web Workers for step-by-step algorithm tracing and visual comprehension.",
    accent: "emerald" as const,
  },
  {
    index: "04",
    title: "Open Source & macOS Craft",
    description:
      "Shipping PRs across freeCodeCamp, stdlib, Cotal-AI, and robotics repos while crafting fast native macOS applications.",
    accent: "amber" as const,
  },
];
