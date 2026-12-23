import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";
import { SiteHeader } from "@/components/SiteHeader";
import { CaseStudyToc, type TocItem } from "@/components/CaseStudyToc";
import { ImageLightbox, type LightboxSlide } from "@/components/ImageLightbox";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";
import { GhostPrShowcase } from "@/components/GhostPrShowcase";
import styles from "@/components/CaseStudy.module.css";

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

const LANG_COLORS = [
  "var(--accent)",
  "var(--text)",
  "var(--text-secondary)",
  "var(--border-strong)",
];

const PROJECT_STATS: Record<string, { value: string; label: string }[]> = {
  algolab: [
    { value: "12", label: "Curriculum categories" },
    { value: "32", label: "Planned DSA topics" },
    { value: "04", label: "Implemented algorithms" },
    { value: "03", label: "Live browser runtimes" },
  ],
  "shelf-sync": [
    { value: "30s", label: "DB cart reservation hold" },
    { value: "Outbox", label: "Transactional Kafka sync" },
    { value: "Multi-city", label: "Storefront & shopkeeper UI" },
  ],
  "next-bench": [
    { value: "Next 16", label: "React 19 & TypeScript" },
    { value: "Drizzle", label: "Typed PostgreSQL queries" },
    { value: "MIT", label: "Open-source license" },
  ],
  aniview: [
    { value: "GraphQL", label: "Live AniList integration" },
    { value: "Dynamic", label: "Profile-based theming" },
    { value: "Anime & Manga", label: "Collection browsing" },
  ],
  "ghost-pr": [
    { value: "Local CLI", label: "Diff scan & pytest runner" },
    { value: "AST", label: "Isolated mutation testing" },
    { value: "MIT", label: "Open-source license" },
  ],
  kyrenis: [
    { value: "RBAC", label: "Pharmacy & consumer views" },
    { value: "FastAPI", label: "MongoDB Atlas backend" },
    { value: "OpenFDA", label: "Drug lookup integration" },
  ],
  "llm-playground": [
    { value: "Vanilla JS", label: "Zero runtime dependencies" },
    { value: "SSE", label: "Direct Groq streaming" },
    { value: "Rule-based", label: "Prompt technique analyzer" },
  ],
  "llm-pipeline-explorer": [
    { value: "Single file", label: "Self-contained index.html" },
    { value: "64D vs 384D", label: "Lexical vs semantic vectors" },
    { value: "3D Plotly", label: "Interactive vector space" },
  ],
};

function heroMatClass(project: ProjectItem): string {
  switch (project.slug) {
    case "algolab":
      return styles.heroMatDark;
    case "shelf-sync":
      return styles.heroMatShelf;
    case "next-bench":
      return styles.heroMatNext;
    case "aniview":
    case "llm-playground":
      return styles.heroMatAni;
    default:
      return styles.heroMatNeutral;
  }
}

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Project not found" };
  return {
    title: `${project.name} — Case Study`,
    description: project.tagline,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: `${project.name} — Mehul Negi`,
      description: project.tagline,
      url: `/projects/${project.slug}`,
      type: "article",
    },
  };
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = PROJECTS[index];
  const caseNum = String(index + 1).padStart(2, "0");
  const prevProject = index > 0 ? PROJECTS[index - 1] : null;
  const nextProject = index < PROJECTS.length - 1 ? PROJECTS[index + 1] : null;
  const stats = PROJECT_STATS[project.slug] ?? [];

  const allSlides: LightboxSlide[] = [];
  if (project.screenshotPath) {
    allSlides.push({
      src: project.screenshotPath,
      alt: project.screenshotAlt ?? `${project.name} interface`,
      caption:
        project.screenshotCaption ??
        project.screenshotAlt ??
        `${project.name} application view`,
    });
  }
  if (project.gallery) {
    for (const g of project.gallery) {
      allSlides.push({ src: g.src, alt: g.alt, caption: g.caption });
    }
  }

  const tocItems: TocItem[] = [
    { id: "overview", num: "01", label: "Overview" },
    { id: "problem", num: "02", label: "Problem & motivation" },
    { id: "architecture", num: "03", label: "Architecture" },
    { id: "decisions", num: "04", label: "Key decisions" },
    { id: "trade-offs", num: "05", label: "Trade-offs & limits" },
    { id: "contribution", num: "06", label: "Contribution" },
    { id: "verification", num: "07", label: "Verification & stack" },
  ];

  return (
    <>
      <SiteHeader />

      <main id="main-content" className={styles.main}>
        <div className={styles.topRow}>
          <Link href="/projects" className={styles.backLink}>
            <ArrowLeft size={14} aria-hidden="true" />
            All projects
          </Link>
          <div className={styles.chapterRail}>
            <span className={styles.chapterNum}>CASE {caseNum}</span>
            <span className={styles.chapterLine} aria-hidden="true" />
            <span className={styles.chapterLabel}>
              {project.categoryLabel.toUpperCase()}
            </span>
          </div>
        </div>

        <header className={styles.header}>
          <div className={styles.titleRow}>
            <div>
              <h1 className={styles.title}>{project.name}</h1>
              <p className={styles.tagline}>{project.tagline}</p>
            </div>

            <div className={styles.btnRow}>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.primaryBtn}
                >
                  Open live app
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              )}
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.secondaryBtn}
              >
                Source code
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className={styles.metaGrid}>
            <div>
              <div className={styles.metaLabel}>Role</div>
              <div className={styles.metaVal}>{project.role}</div>
            </div>
            <div>
              <div className={styles.metaLabel}>Status</div>
              <div className={styles.metaVal}>{project.status}</div>
            </div>
            <div>
              <div className={styles.metaLabel}>Year</div>
              <div className={styles.metaVal}>{project.year}</div>
            </div>
            <div>
              <div className={styles.metaLabel}>Repository</div>
              <div className={styles.metaVal}>{project.repoSlug}</div>
            </div>
            {project.recognition && (
              <div className={styles.metaRecognition}>
                <div className={styles.metaLabel}>Recognition</div>
                <div className={styles.metaRecognitionVal}>
                  {project.recognition}
                </div>
              </div>
            )}
          </div>

          {stats.length > 0 && (
            <div className={styles.statsRow} aria-label="Project highlights">
              {stats.map((st) => (
                <div key={st.label}>
                  <div className={styles.statVal}>{st.value}</div>
                  <div className={styles.statLabel}>{st.label}</div>
                </div>
              ))}
            </div>
          )}
        </header>

        {/* Full-width Project Hero Media (no duplicated architecture diagram for Ghost-PR) */}
        <div className={styles.heroMedia}>
          {project.slug === "ghost-pr" ? (
            <GhostPrShowcase />
          ) : project.screenshotPath ? (
            <div className={`${styles.heroMat} ${heroMatClass(project)}`}>
              <ImageLightbox
                slides={allSlides}
                initialIndex={0}
                contain={project.screenshotFit === "contain"}
                priority
              />
            </div>
          ) : null}
        </div>

        {/* Editorial Article Body with Sticky Contents Rail */}
        <div className={styles.articleShell}>
          <CaseStudyToc items={tocItems} projectName={project.name} />

          <article className={styles.article}>
            <section id="overview" className={styles.section}>
              <div className={styles.sectionHead}>
                <span className={styles.sectionNum}>01</span>
                <h2 className={styles.sectionTitle}>Overview</h2>
              </div>
              <p className={styles.leadProse}>{project.overview}</p>
            </section>

            <section id="problem" className={styles.section}>
              <div className={styles.sectionHead}>
                <span className={styles.sectionNum}>02</span>
                <h2 className={styles.sectionTitle}>Problem &amp; motivation</h2>
              </div>
              <div className={styles.duoGrid}>
                <div className={`${styles.calloutCard} ${styles.calloutAccent}`}>
                  <div className={styles.calloutLabel}>Problem</div>
                  <p className={styles.calloutText}>{project.problem}</p>
                </div>
                <div className={styles.calloutCard}>
                  <div className={styles.calloutLabel}>Motivation</div>
                  <p className={styles.calloutText}>{project.motivation}</p>
                </div>
              </div>
            </section>

            <section id="architecture" className={styles.section}>
              <div className={styles.sectionHead}>
                <span className={styles.sectionNum}>03</span>
                <h2 className={styles.sectionTitle}>Architecture &amp; data flow</h2>
              </div>
              <p className={styles.prose}>{project.architectureSummary}</p>

              <ArchitectureDiagram project={project} />

              {project.gallery && project.gallery.length > 0 && (
                <div className={styles.gallery}>
                  {project.gallery.map((item, gIdx) => (
                    <figure key={item.src} className={styles.galleryFigure}>
                      <ImageLightbox
                        slides={allSlides}
                        initialIndex={gIdx + 1}
                        caption={item.caption}
                      />
                    </figure>
                  ))}
                </div>
              )}
            </section>

            <section id="decisions" className={styles.section}>
              <div className={styles.sectionHead}>
                <span className={styles.sectionNum}>04</span>
                <h2 className={styles.sectionTitle}>Key engineering decisions</h2>
              </div>
              <div className={styles.decisionsGrid}>
                {project.decisions.map((decision, i) => (
                  <div key={decision} className={styles.decisionCard}>
                    <div className={styles.decisionNum}>
                      D.0{i + 1}
                    </div>
                    <p className={styles.decisionText}>{decision}</p>
                  </div>
                ))}
              </div>
            </section>

            <section id="trade-offs" className={styles.section}>
              <div className={styles.sectionHead}>
                <span className={styles.sectionNum}>05</span>
                <h2 className={styles.sectionTitle}>Trade-offs &amp; limitations</h2>
              </div>
              <div className={styles.duoGrid}>
                <div className={styles.calloutCard}>
                  <div className={styles.calloutLabel}>Trade-offs</div>
                  <ul className={styles.list}>
                    {project.tradeOffs.map((t) => (
                      <li key={t} className={styles.listItem}>
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={styles.calloutCard}>
                  <div className={styles.calloutLabel}>Current limitations</div>
                  <ul className={styles.list}>
                    {project.limitations.map((l) => (
                      <li key={l} className={styles.listItem}>
                        {l}
                      </li>
                    ))}
                    {project.nextSteps.map((n) => (
                      <li key={n} className={styles.listItem}>
                        Next: {n}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            <section id="contribution" className={styles.section}>
              <div className={styles.sectionHead}>
                <span className={styles.sectionNum}>06</span>
                <h2 className={styles.sectionTitle}>Contribution &amp; scope</h2>
              </div>
              <div className={styles.contributionBox}>{project.contribution}</div>
            </section>

            <section id="verification" className={styles.section}>
              <div className={styles.sectionHead}>
                <span className={styles.sectionNum}>07</span>
                <h2 className={styles.sectionTitle}>Verification &amp; stack</h2>
              </div>
              <ul className={styles.list}>
                {project.verification.map((item) => (
                  <li key={item} className={styles.listItem}>
                    {item}
                  </li>
                ))}
              </ul>

              <div className={styles.stackRow}>
                {project.stack.map((tech) => (
                  <span key={tech} className={styles.stackChip}>
                    {tech}
                  </span>
                ))}
              </div>

              <div className={styles.langWrap}>
                <div className={styles.langBar} aria-hidden="true">
                  {project.languages.map((lang, i) => (
                    <div
                      key={lang.name}
                      style={{
                        width: `${Math.max(lang.pct, 2)}%`,
                        backgroundColor: LANG_COLORS[i % LANG_COLORS.length],
                      }}
                    />
                  ))}
                </div>
                <div className={styles.langLegend}>
                  {project.languages.map((lang) => (
                    <span key={lang.name}>
                      {lang.name} {lang.pct}%
                    </span>
                  ))}
                </div>
              </div>
            </section>
          </article>
        </div>

        {/* Ending Previous / Next Navigation */}
        <footer className={styles.ending}>
          <nav
            className={`${styles.navCards} ${
              !prevProject || !nextProject ? styles.navCardsSingle : ""
            }`}
            aria-label="Adjacent case studies"
          >
            {prevProject && (
              <Link
                href={`/projects/${prevProject.slug}`}
                className={styles.navCard}
              >
                <span className={styles.navLabel}>← Previous case study</span>
                <span className={styles.navTitle}>{prevProject.name}</span>
                <span className={styles.navDesc}>{prevProject.tagline}</span>
              </Link>
            )}

            {nextProject && (
              <Link
                href={`/projects/${nextProject.slug}`}
                className={`${styles.navCard} ${
                  prevProject ? styles.navCardRight : ""
                }`}
              >
                <span className={styles.navLabel}>Next case study →</span>
                <span className={styles.navTitle}>{nextProject.name}</span>
                <span className={styles.navDesc}>{nextProject.tagline}</span>
              </Link>
            )}
          </nav>

          <div className={styles.returnBar}>
            <Link href="/projects" className={styles.secondaryBtn}>
              <ArrowLeft size={14} aria-hidden="true" />
              Back to all {PROJECTS.length} projects
            </Link>
          </div>
        </footer>
      </main>
    </>
  );
}
