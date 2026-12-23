import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Download } from "lucide-react";
import { ACHIEVEMENTS, EDUCATION_ENTRIES, RESUME, SITE } from "@/data/portfolio";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import styles from "@/components/EditorialPages.module.css";

export const metadata: Metadata = {
  title: "About",
  description:
    "Background, education, engineering philosophy, résumé, and contact details for Mehul Pundir Negi — CS undergraduate in Bangalore, India.",
  alternates: { canonical: "/about" },
};

const INTEREST_LINKS = [
  {
    topic: "Running real Python & Java inside browser Web Workers",
    label: "AlgoLab",
    href: "/projects/algolab",
  },
  {
    topic: "Concurrency-safe reservations & event-driven inventory sync",
    label: "Shelf-Sync",
    href: "/projects/shelf-sync",
  },
  {
    topic: "Local-first AI CLIs & AST mutation testing",
    label: "Ghost-PR",
    href: "/projects/ghost-pr",
  },
  {
    topic: "Inspecting raw LLM SSE streams & 3D vector similarity",
    label: "AI labs",
    href: "/projects/llm-pipeline-explorer",
  },
  {
    topic: "Verified upstream fixes in public repositories",
    label: "Open Source",
    href: "/open-source",
  },
];

const JOURNEY_TIMELINE = [
  {
    period: EDUCATION_ENTRIES[2].period,
    title: `${EDUCATION_ENTRIES[2].institution} — Class X (ICSE)`,
    detail: "Secondary Education · Grade: 92%",
    current: false,
  },
  {
    period: EDUCATION_ENTRIES[1].period,
    title: `${EDUCATION_ENTRIES[1].institution} — Class XII (ISC)`,
    detail: "Higher Secondary Education · Grade: 92%",
    current: false,
  },
  {
    period: EDUCATION_ENTRIES[0].period,
    title: EDUCATION_ENTRIES[0].institution,
    detail: `${EDUCATION_ENTRIES[0].degree}. ${EDUCATION_ENTRIES[0].note ?? ""}`,
    current: true,
  },
  {
    period: "Aug – Oct 2026",
    title: "Open source contributions",
    detail:
      "14 merged pull requests across Cotal-AI/Cotal, Hebbian-Robotics/hflow, stdlib-js/stdlib, freeCodeCamp, and developer tooling repositories.",
    current: false,
  },
  {
    period: "2026",
    title: "Shipped builds & hackathons",
    detail:
      "Built AlgoLab, Ghost-PR (Top 10 — Hacktoberfest Hackathon), AniView, LLM Playground, and LLM Pipeline Explorer, and collaborated on Kyrenis (1st Place — NST Vanguard Hackathon), Shelf-Sync (Build Bengaluru 2.0), and Next-Bench.",
    current: false,
  },
];

const OUTSIDE_CODE = [
  {
    num: "01",
    title: "Anime & visual storytelling",
    body: "Tracking shows and typography-heavy print aesthetics inspired both the Paper/Ink design system and AniView.",
    linkLabel: "See AniView (Centaurus27)",
    href: "/projects/aniview",
  },
  {
    num: "02",
    title: "Video games",
    body: "Drawn to responsive game feel, tight feedback loops, and crisp UI states — habits that carry straight into interactive web tools.",
  },
  {
    num: "03",
    title: "Personal software craft",
    body: "Tinkering with zero-dependency browser tools, local LLM workflows, and keyboard-first native macOS experiments.",
    linkLabel: "Explore LLM Playground",
    href: "/projects/llm-playground",
  },
];

export default function AboutPage() {
  return (
    <>
      <SiteHeader />

      <main id="main-content" className={styles.main}>
        <div className={styles.topRow}>
          <Link href="/" className={styles.backLink}>
            <ArrowLeft size={14} aria-hidden="true" />
            Back home
          </Link>
          <div className={styles.chapterRail}>
            <span className={styles.chapterNum}>02</span>
            <span className={styles.chapterLine} aria-hidden="true" />
            <span className={styles.chapterLabel}>ABOUT &amp; PROFILE · ED.2026</span>
          </div>
        </div>

        {/* Expressive Editorial Intro + Identity Specimen Plate */}
        <header className={styles.heroHeader}>
          <div className={styles.aboutHeroGrid}>
            <div>
              <h1 className={styles.pageTitle}>{SITE.fullName}</h1>
              <p className={styles.pageLead}>
                Computer science undergraduate at Newton School of Technology ×
                S-VYASA University in Bangalore, India. I build practical
                software across browser execution runtimes, backend systems,
                local-first AI tools, and native macOS interfaces.
              </p>
            </div>

            <aside className={styles.idPlate} aria-label="Profile summary">
              <div className={styles.idPlateHeader}>
                <span>PROFILE · RECORD</span>
                <span className={styles.idStamp} aria-hidden="true">
                  銘
                </span>
              </div>
              <div className={styles.idRow}>
                <span className={styles.idKey}>Name</span>
                <span className={styles.idVal}>{SITE.fullName}</span>
              </div>
              <div className={styles.idRow}>
                <span className={styles.idKey}>Location</span>
                <span className={styles.idVal}>{SITE.location}</span>
              </div>
              <div className={styles.idRow}>
                <span className={styles.idKey}>Program</span>
                <span className={styles.idVal}>
                  B.Tech CS (AI/ML) · CGPA: Awaited
                </span>
              </div>
              <div className={styles.idRow}>
                <span className={styles.idKey}>Period</span>
                <span className={styles.idVal}>2026 – 2030 (Expected)</span>
              </div>
              <div className={styles.idRow}>
                <span className={styles.idKey}>Club</span>
                <span className={styles.idVal}>
                  <span className={styles.orgToken}>@NST-DEVFORGE</span>{" "}
                  (member &amp; contributor)
                </span>
              </div>
              <div className={styles.idRow}>
                <span className={styles.idKey}>OSS / Collab</span>
                <span className={styles.idVal}>
                  <span className={styles.orgToken}>@sonamii</span> (collab) ·{" "}
                  <span className={styles.orgToken}>@Cotal-AI</span> (external PRs)
                </span>
              </div>
              <div className={styles.idRow}>
                <span className={styles.idKey}>Résumé</span>
                <div className={styles.idResume}>
                  <span className={styles.idResumeMeta}>
                    {RESUME.fileType} · {RESUME.pages} page · {RESUME.sizeLabel}
                  </span>
                  <div className={styles.idResumeActions}>
                    <a
                      href={RESUME.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.idResumeLink}
                    >
                      View résumé
                      <ArrowUpRight size={13} aria-hidden="true" />
                      <span className="srOnly"> (opens PDF in new tab)</span>
                    </a>
                    <a
                      href={RESUME.url}
                      download={RESUME.downloadFilename}
                      className={styles.idResumeLink}
                    >
                      Download PDF
                      <Download size={12} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </header>

        {/* Engineering Philosophy Statement */}
        <section className={styles.section} aria-label="Engineering philosophy">
          <blockquote className={styles.philosophyQuote}>
            Understand what happens beneath the interface — run real code inside
            workers, keep writes consistent at the database boundary, and
            document trade-offs honestly.
          </blockquote>
        </section>

        {/* Narrative + Connected Interests */}
        <section className={styles.section} aria-labelledby="background-heading">
          <div className={styles.aboutTwoCol}>
            <div>
              <div className={styles.subHeader}>
                <h2 id="background-heading" className={styles.subHeading}>
                  How I build
                </h2>
              </div>
              <p className={styles.prose}>
                I got drawn into engineering by wanting to see how tools work
                underneath the UI — running real Python and Java implementations
                inside Web Workers instead of faking animations, separating
                database reservation safety from asynchronous event propagation,
                and inspecting raw LLM SSE streams without frameworks.
              </p>
              <p className={styles.prose}>
                I collaborate on student projects with{" "}
                <strong>@sonamii</strong>, contribute as a member of{" "}
                <strong>@NST-DEVFORGE</strong>, and submit external pull
                requests to active repositories such as{" "}
                <strong>Cotal-AI/Cotal</strong> and{" "}
                <strong>Hebbian-Robotics/hflow</strong>.
              </p>

              {/* Accurate technical distinction: reservations vs transactional outbox */}
              <div className={styles.distinctionGrid}>
                <div className={styles.distinctionCard}>
                  <span className={styles.distinctionTag}>Correctness</span>
                  <h3 className={styles.distinctionTitle}>
                    Concurrency-safe reservations
                  </h3>
                  <p className={styles.distinctionBody}>
                    Database-layer 30-second holds prevent concurrent shoppers
                    from claiming the same unit and stop overselling.
                  </p>
                </div>
                <div className={styles.distinctionCard}>
                  <span className={styles.distinctionTag}>Consistency</span>
                  <h3 className={styles.distinctionTitle}>
                    Transactional outbox
                  </h3>
                  <p className={styles.distinctionBody}>
                    Commits inventory changes and outgoing event records in one
                    PostgreSQL transaction so Kafka and OpenSearch stay reliably
                    synced without dual-write drift.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <div className={styles.subHeader}>
                <h2 className={styles.subHeading}>Current interests</h2>
              </div>
              <div className={styles.interestGrid}>
                {INTEREST_LINKS.map((item) => (
                  <Link
                    key={item.topic}
                    href={item.href}
                    className={styles.interestLinkRow}
                  >
                    <span className={styles.interestTitle}>{item.topic}</span>
                    <span className={styles.interestProject}>
                      {item.label}
                      <ArrowRight size={12} aria-hidden="true" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Education & Journey Timeline */}
        <section className={styles.section} aria-labelledby="journey-heading">
          <div className={styles.subHeader}>
            <h2 id="journey-heading" className={styles.subHeading}>
              Education &amp; path so far
            </h2>
            <span className={styles.subMeta}>VERIFIED MILESTONES</span>
          </div>

          <div className={styles.timeline}>
            {JOURNEY_TIMELINE.map((item) => (
              <div key={item.title} className={styles.timelineItem}>
                <span
                  className={`${styles.timelineDot} ${
                    item.current ? styles.timelineDotAccent : ""
                  }`}
                  aria-hidden="true"
                />
                <div className={styles.timelinePeriod}>
                  <span>{item.period}</span>
                  {item.current && (
                    <span className={styles.timelineBadge}>CURRENT</span>
                  )}
                </div>
                <h3 className={styles.timelineTitle}>{item.title}</h3>
                <p className={styles.timelineSub}>{item.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Achievements & Leadership */}
        <section className={styles.section} aria-labelledby="achievements-heading">
          <div className={styles.subHeader}>
            <h2 id="achievements-heading" className={styles.subHeading}>
              Achievements &amp; leadership
            </h2>
            <span className={styles.subMeta}>HACKATHONS &amp; ROLES</span>
          </div>

          <div className={styles.achLedger}>
            {ACHIEVEMENTS.map((item) => (
              <div key={item.id} className={styles.achRow}>
                <div className={styles.achMain}>
                  <span className={styles.achTitle}>{item.title}</span>
                  <span className={styles.achContext}>{item.context}</span>
                </div>
                <div className={styles.achEnd}>
                  {item.projectSlug && item.projectLabel ? (
                    <Link
                      href={`/projects/${item.projectSlug}`}
                      className={styles.achLink}
                    >
                      {item.projectLabel}
                      <ArrowRight size={12} aria-hidden="true" />
                    </Link>
                  ) : (
                    <span className={styles.achYear}>{item.year}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Expressive Outside Code Shelf */}
        <section className={styles.sectionNoBorder} aria-labelledby="outside-heading">
          <div className={styles.subHeader}>
            <h2 id="outside-heading" className={styles.subHeading}>
              Outside code
            </h2>
            <span className={styles.subMeta}>OFF-SCREEN</span>
          </div>

          <div className={styles.outsideGrid}>
            {OUTSIDE_CODE.map((card) => (
              <div key={card.num} className={styles.outsideCard}>
                <span className={styles.outsideNum}>{card.num}</span>
                <h3 className={styles.outsideTitle}>{card.title}</h3>
                <p className={styles.outsideBody}>{card.body}</p>
                {card.href && card.linkLabel && (
                  <Link href={card.href} className={styles.outsideLink}>
                    {card.linkLabel}
                    <ArrowRight size={12} aria-hidden="true" />
                  </Link>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Closing Contact Band */}
        <section
          id="contact"
          className={styles.closingBand}
          aria-labelledby="about-contact-heading"
        >
          <div className={styles.closingRow}>
            <div>
              <h2 id="about-contact-heading" className={styles.closingTitle}>
                Let&apos;s build something worth shipping.
              </h2>
              <p className={styles.closingText}>
                Reach out for collaborations, open-source contributions,
                hackathons, or software engineering conversations.
              </p>
              <div className={styles.closingLinks}>
                <a
                  href={SITE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.closingInlineLink}
                >
                  GitHub
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                <a
                  href={SITE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.closingInlineLink}
                >
                  LinkedIn
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                <a
                  href={SITE.xUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.closingInlineLink}
                >
                  X
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className={styles.closingActions}>
              <a
                href={`mailto:${SITE.email}`}
                className={styles.closingPrimaryBtn}
              >
                Email Mehul
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <CopyEmailButton
                email={SITE.email}
                className={styles.closingSecondaryBtn}
                label={SITE.email}
              />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
