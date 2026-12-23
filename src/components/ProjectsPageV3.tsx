"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { PROJECTS, SITE, type ProjectCategory, type ProjectItem } from "@/data/portfolio";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { ProjectVisual } from "./ProjectVisual";
import styles from "./EditorialPages.module.css";

const FILTERS: { id: "all" | ProjectCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "featured", label: "Featured" },
  { id: "systems", label: "Systems & hackathons" },
  { id: "ai-lab", label: "AI & labs" },
];

function matClassFor(project: ProjectItem): string {
  switch (project.slug) {
    case "algolab":
      return styles.matDark;
    case "shelf-sync":
      return styles.matShelfSync;
    case "next-bench":
      return styles.matNextBench;
    case "aniview":
      return styles.matAniView;
    default:
      return styles.matNeutral;
  }
}

export function ProjectsPageV3() {
  const [filter, setFilter] = useState<"all" | ProjectCategory>("all");

  const visible =
    filter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

  const liveCount = PROJECTS.filter((p) => Boolean(p.liveUrl)).length;
  const captureCount = PROJECTS.filter((p) => Boolean(p.screenshotPath)).length;

  const isAll = filter === "all";
  const flagshipOne = isAll ? PROJECTS.find((p) => p.slug === "algolab") : null;
  const flagshipPair = isAll
    ? PROJECTS.filter((p) => p.slug === "shelf-sync" || p.slug === "next-bench")
    : [];
  const aniviewProject = isAll ? PROJECTS.find((p) => p.slug === "aniview") : null;
  const experiments = isAll
    ? PROJECTS.filter(
        (p) =>
          p.slug !== "algolab" &&
          p.slug !== "shelf-sync" &&
          p.slug !== "next-bench" &&
          p.slug !== "aniview"
      )
    : visible;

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
            <span className={styles.chapterNum}>01</span>
            <span className={styles.chapterLine} aria-hidden="true" />
            <span className={styles.chapterLabel}>PROJECTS ARCHIVE · ED.2026</span>
          </div>
        </div>

        <header className={styles.heroHeader}>
          <div className={styles.heroGrid}>
            <div>
              <h1 className={styles.pageTitle}>Selected &amp; archived work</h1>
              <p className={styles.pageLead}>
                Eight verified builds spanning multi-language browser runtimes,
                event-driven systems, GraphQL interfaces, local CLI tools, and
                client-side AI labs.
              </p>
            </div>

            <div className={styles.headerSideAction}>
              <a
                href={`${SITE.githubUrl}?tab=repositories`}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.secondaryBtn}
              >
                GitHub repositories
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className={`${styles.statsStrip} ${styles.statsStripThree}`}>
            <div className={styles.statItem}>
              <span className={styles.statVal}>
                {String(PROJECTS.length).padStart(2, "0")}
              </span>
              <span className={styles.statLabel}>Public documented builds</span>
            </div>
            <div className={styles.statItem}>
              <span className={`${styles.statVal} ${styles.statValAccent}`}>
                {String(liveCount).padStart(2, "0")}
              </span>
              <span className={styles.statLabel}>Live deployments</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statVal}>
                {String(captureCount).padStart(2, "0")}
              </span>
              <span className={styles.statLabel}>Authentic product captures</span>
            </div>
          </div>

          <div className={styles.controlsBar}>
            <div
              className={styles.filterRow}
              role="group"
              aria-label="Filter projects"
            >
              {FILTERS.map((f) => {
                const count =
                  f.id === "all"
                    ? PROJECTS.length
                    : PROJECTS.filter((p) => p.category === f.id).length;
                const active = filter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setFilter(f.id)}
                    aria-pressed={active}
                    className={`${styles.filterBtn} ${
                      active ? styles.filterBtnActive : ""
                    }`}
                  >
                    {f.label} ({count})
                  </button>
                );
              })}
            </div>
          </div>
        </header>

        {/* Flagship Tier (All view) */}
        {isAll && flagshipOne && (
          <section className={styles.section} aria-label="Flagship builds">
            <div className={styles.subHeader}>
              <h2 className={styles.subHeading}>Flagship &amp; featured builds</h2>
              <span className={styles.subMeta}>NO. 01 PRIMARY FLAGSHIP · NO. 02–04 FEATURED</span>
            </div>

            <article className={styles.flagshipShowcase}>
              <div className={`${styles.matBase} ${styles.matDark}`}>
                <div className={styles.matTopDark}>
                  <span className={styles.matIdxDark}>NO. 01</span>
                  <span>{flagshipOne.repoSlug}</span>
                  <span>3 RUNTIMES</span>
                </div>
                <Link
                  href={`/projects/${flagshipOne.slug}`}
                  className={styles.projectLinkWrap}
                >
                  <ProjectVisual project={flagshipOne} size="large" priority />
                </Link>
              </div>

              <div>
                <div className={styles.metaRow}>
                  <span
                    className={`${styles.statusBadge} ${styles.statusBadgeWip}`}
                  >
                    {flagshipOne.status}
                  </span>
                  <span>{flagshipOne.categoryLabel}</span>
                  <span>{flagshipOne.year}</span>
                </div>

                <Link
                  href={`/projects/${flagshipOne.slug}`}
                  className={styles.projectLinkWrap}
                >
                  <h3 className={styles.cardTitleLg}>{flagshipOne.name}</h3>
                </Link>

                <p className={styles.cardDesc}>{flagshipOne.tagline}</p>
                <p className={styles.challengeNote}>{flagshipOne.challenge}</p>

                <div className={styles.chipRow}>
                  {flagshipOne.stack.slice(0, 6).map((tech) => (
                    <span key={tech} className={styles.chip}>
                      {tech}
                    </span>
                  ))}
                </div>

                <div className={styles.cardActions}>
                  <Link
                    href={`/projects/${flagshipOne.slug}`}
                    className={styles.actionPrimary}
                  >
                    Read case study
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                  {flagshipOne.liveUrl && (
                    <a
                      href={flagshipOne.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.actionSecondary}
                    >
                      Live demo
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  )}
                  <a
                    href={flagshipOne.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.actionSecondary}
                  >
                    Source
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>

            <div className={styles.projectsGrid} style={{ marginTop: 36 }}>
              {flagshipPair.map((project, idx) => {
                const isShelf = project.slug === "shelf-sync";
                return (
                  <article key={project.slug} className={styles.projectCard}>
                    <div
                      className={`${styles.matBase} ${matClassFor(project)}`}
                    >
                      <div className={styles.matTopLight}>
                        <span className={styles.matIdxLight}>
                          NO. 0{idx + 2}
                        </span>
                        <span>{project.repoSlug}</span>
                      </div>
                      <Link
                        href={`/projects/${project.slug}`}
                        className={styles.projectLinkWrap}
                      >
                        <ProjectVisual project={project} size="card" />
                      </Link>
                    </div>

                    <div className={styles.projectCardBody}>
                      <div className={styles.metaRow}>
                        <span
                          className={`${styles.statusBadge} ${
                            project.status === "Deployment Limited"
                              ? styles.statusBadgeWip
                              : ""
                          }`}
                        >
                          {project.status}
                        </span>
                        <span>{project.role}</span>
                      </div>

                      {project.recognition && (
                        <div className={styles.recognitionNote}>
                          {project.recognition}
                        </div>
                      )}

                      <Link
                        href={`/projects/${project.slug}`}
                        className={styles.projectLinkWrap}
                      >
                        <h3 className={styles.cardTitle}>{project.name}</h3>
                      </Link>
                      <p className={styles.cardDesc}>{project.tagline}</p>

                      {isShelf && (
                        <div
                          className={styles.archStrip}
                          aria-label="Shelf-Sync architecture flow"
                        >
                          {project.architectureFlow.map((step, sIdx) => (
                            <span key={step.label}>
                              {sIdx > 0 && (
                                <span
                                  className={styles.archArrow}
                                  aria-hidden="true"
                                >
                                  →
                                </span>
                              )}
                              {step.label}
                            </span>
                          ))}
                        </div>
                      )}

                      <div className={styles.chipRow}>
                        {project.stack.slice(0, 5).map((tech) => (
                          <span key={tech} className={styles.chip}>
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className={styles.cardActions}>
                        <Link
                          href={`/projects/${project.slug}`}
                          className={styles.actionPrimary}
                        >
                          Case study
                          <ArrowRight size={14} aria-hidden="true" />
                        </Link>
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.actionSecondary}
                          >
                            Live
                            <ArrowUpRight size={13} aria-hidden="true" />
                          </a>
                        )}
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.actionSecondary}
                        >
                          Source
                          <ArrowUpRight size={13} aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {aniviewProject && (
              <article className={styles.compactRow}>
                <Link
                  href={`/projects/${aniviewProject.slug}`}
                  className={styles.compactMat}
                >
                  <ProjectVisual project={aniviewProject} size="card" />
                </Link>

                <div>
                  <div className={styles.metaRow}>
                    <span className={styles.matIdxLight}>NO. 04</span>
                    <span className={styles.statusBadge}>
                      {aniviewProject.status}
                    </span>
                    <span>{aniviewProject.categoryLabel}</span>
                    <span>{aniviewProject.year}</span>
                  </div>

                  <Link
                    href={`/projects/${aniviewProject.slug}`}
                    className={styles.projectLinkWrap}
                  >
                    <h3 className={styles.cardTitle}>{aniviewProject.name}</h3>
                  </Link>
                  <p className={styles.cardDesc}>{aniviewProject.tagline}</p>

                  <div className={styles.chipRow}>
                    {aniviewProject.stack.map((tech) => (
                      <span key={tech} className={styles.chip}>
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className={styles.cardActions}>
                    <Link
                      href={`/projects/${aniviewProject.slug}`}
                      className={styles.actionPrimary}
                    >
                      Case study
                      <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                    {aniviewProject.liveUrl && (
                      <a
                        href={aniviewProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.actionSecondary}
                      >
                        Live
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </a>
                    )}
                    <a
                      href={aniviewProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.actionSecondary}
                    >
                      Source
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            )}
          </section>
        )}

        {/* Secondary Builds / Experiments OR Filtered Grid */}
        <section
          className={styles.sectionNoBorder}
          aria-label={isAll ? "Tools and experiments" : "Filtered projects"}
        >
          <div className={styles.subHeader}>
            <h2 className={styles.subHeading}>
              {isAll ? "Tools, hackathons & AI labs" : `${FILTERS.find((f) => f.id === filter)?.label} builds`}
            </h2>
            <span className={styles.subMeta}>
              {isAll ? "NO. 05 — NO. 08" : `${experiments.length} MATCHING`}
            </span>
          </div>

          <div className={styles.projectsGrid}>
            {experiments.map((project, idx) => {
              const isDarkMat =
                project.slug === "algolab" ||
                project.slug === "aniview" ||
                project.slug === "llm-playground";
              const isWip =
                project.status === "In Development" ||
                project.status === "Experimental" ||
                project.status === "Deployment Limited";
              const numLabel = isAll
                ? `NO. 0${idx + 5}`
                : `NO. 0${PROJECTS.findIndex((p) => p.slug === project.slug) + 1}`;
              return (
                <article key={project.slug} className={styles.projectCard}>
                  <div
                    className={`${styles.matBase} ${
                      project.slug === "llm-playground"
                        ? styles.matAniView
                        : matClassFor(project)
                    }`}
                  >
                    <div
                      className={
                        isDarkMat ? styles.matTopDark : styles.matTopLight
                      }
                    >
                      <span
                        className={
                          isDarkMat ? styles.matIdxDark : styles.matIdxLight
                        }
                      >
                        {numLabel}
                      </span>
                      <span>{project.repoSlug}</span>
                    </div>
                    <Link
                      href={`/projects/${project.slug}`}
                      className={styles.projectLinkWrap}
                    >
                      <ProjectVisual project={project} size="card" />
                    </Link>
                  </div>

                  <div className={styles.projectCardBody}>
                    <div className={styles.metaRow}>
                      <span
                        className={`${styles.statusBadge} ${
                          isWip ? styles.statusBadgeWip : ""
                        }`}
                      >
                        {project.status}
                      </span>
                      <span>{project.categoryLabel}</span>
                      <span>{project.year}</span>
                    </div>

                    <Link
                      href={`/projects/${project.slug}`}
                      className={styles.projectLinkWrap}
                    >
                      <h3 className={styles.cardTitle}>{project.name}</h3>
                    </Link>
                    {project.recognition && (
                      <div className={styles.recognitionNote}>
                        {project.recognition}
                      </div>
                    )}
                    <p className={styles.cardDesc}>{project.tagline}</p>

                    <div className={styles.chipRow}>
                      {project.stack.slice(0, 5).map((tech) => (
                        <span key={tech} className={styles.chip}>
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className={styles.cardActions}>
                      <Link
                        href={`/projects/${project.slug}`}
                        className={styles.actionPrimary}
                      >
                        Case study
                        <ArrowRight size={14} aria-hidden="true" />
                      </Link>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.actionSecondary}
                        >
                          Live
                          <ArrowUpRight size={13} aria-hidden="true" />
                        </a>
                      )}
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.actionSecondary}
                      >
                        Source
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Restrained Closing GitHub CTA */}
        <section className={styles.closingBand} aria-label="More repositories">
          <div className={styles.closingRow}>
            <div>
              <h2 className={styles.closingTitle}>
                More experiments live on GitHub.
              </h2>
              <p className={styles.closingText}>
                These eight builds represent the best-documented work. Browse
                earlier coursework, experiments, and active upstream forks on
                GitHub.
              </p>
            </div>
            <div className={styles.closingActions}>
              <a
                href={`${SITE.githubUrl}?tab=repositories`}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.closingPrimaryBtn}
              >
                Explore GitHub
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
