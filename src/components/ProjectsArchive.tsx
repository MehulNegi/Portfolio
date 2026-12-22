"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import {
  ALL_PROJECTS,
  FEATURED_PROJECTS,
  HACKATHON_PROJECTS,
  LAB_PROJECTS,
  type ProjectItem,
  type ProjectStatus,
} from "@/data/portfolio";

const isWipStatus = (status: ProjectStatus) =>
  status === "IN DEVELOPMENT" || status === "EXPERIMENTAL";
import { Navbar } from "./Navbar";
import { ProjectPlate } from "./ProjectPlate";
import { ProjectModal } from "./ProjectModal";
import { SectionInterlude } from "./SectionInterlude";
import { Colophon } from "./Colophon";
import { QuickJumpTrigger } from "./QuickJump";
import styles from "./MangaEditorial.module.css";

const FILTERS = [
  { id: "all", label: "All", count: ALL_PROJECTS.length },
  { id: "featured", label: "Featured", count: FEATURED_PROJECTS.length },
  { id: "hackathon", label: "Hackathons", count: HACKATHON_PROJECTS.length },
  { id: "lab", label: "AI & LLM Lab", count: LAB_PROJECTS.length },
] as const;

type FilterId = (typeof FILTERS)[number]["id"];

export function ProjectsArchive() {
  const [filter, setFilter] = useState<FilterId>("all");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const visibleProjects =
    filter === "all"
      ? ALL_PROJECTS
      : ALL_PROJECTS.filter((p) => p.category === filter);

  return (
    <div className={styles.page}>
      <Navbar />

      <main className={styles.container}>
        <section className={styles.heroSection}>
          <Link href="/" className={styles.backLink}>
            <ArrowLeft size={14} /> Back to Issue 01
          </Link>

          <div className={styles.spreadRow}>
            <div
              className={`${styles.panel} ${styles.panelHero} ${styles.panelHalftone} ${styles.alignLeft}`}
            >
              <span className={styles.regMarkTL} aria-hidden="true" />
              <span className={styles.regMarkTR} aria-hidden="true" />
              <span className={styles.regMarkBL} aria-hidden="true" />
              <span className={styles.regMarkBR} aria-hidden="true" />

              <div className={styles.coverMetaBar}>
                <span className={styles.issueStamp}>ARCHIVE</span>
                <span>CH.02 — COMPLETE WORKS</span>
                <span>08 PROJECTS</span>
              </div>

              <div className={styles.heroTitleRow}>
                <h1 className={styles.heroTitle}>Projects</h1>
                <span className={styles.heroJp}>制作物一覧</span>
              </div>

              <p className={styles.heroBio}>
                Full catalog of featured builds, hackathon sprints, and
                browser-native AI experiments. Select any panel to open its
                architecture dossier and repository composition.
              </p>

              <div className={styles.archiveFilterRow}>
                {FILTERS.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setFilter(f.id)}
                    className={`${styles.filterBtn} ${
                      filter === f.id ? styles.filterBtnActive : ""
                    }`}
                  >
                    {f.label} ({f.count})
                  </button>
                ))}
              </div>
            </div>

            <aside className={styles.heroSideNote} aria-hidden="true">
              <div className={styles.verticalCaption}>全制作記録・八作品</div>
              <div className={styles.sideMeta}>
                <div>FEATURED · 03</div>
                <div>HACKATHON · 03</div>
                <div>AI LAB · 02</div>
              </div>
            </aside>
          </div>
        </section>

        <SectionInterlude
          leftLabel="INDEX → WORKS"
          jpLabel="制作物一覧"
          rightLabel="08 ENTRIES"
        />

        <section className={styles.section}>
          <div className={styles.projectStack}>
            {visibleProjects.map((project, i) => {
              const side = i % 2 === 0 ? "left" : "right";
              const isCompact = project.category !== "featured";
              return (
                <article
                  key={project.id}
                  className={`${styles.projectCard} ${
                    isCompact ? styles.projectCardCompact : ""
                  } ${side === "right" ? styles.alignRight : styles.alignLeft}`}
                  onClick={() => setSelectedProject(project)}
                >
                  <div className={styles.projectCardTopBar}>
                    <span className={styles.projectIssue}>
                      NO. {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className={styles.projectTopTags}>
                      {project.techStack.slice(0, 3).join(" · ")}
                    </span>
                    <span className={styles.projectTopRight}>
                      <span
                        className={`${styles.statusBadge} ${
                          isWipStatus(project.status)
                            ? styles.statusDashed
                            : styles.statusSolid
                        }`}
                      >
                        [{project.status}]
                      </span>
                      <span className={styles.projectSlug}>2026</span>
                    </span>
                  </div>

                  <div className={styles.projectMainRow}>
                    <div className={styles.plateWrap}>
                      <ProjectPlate
                        type={project.previewType}
                        compact={isCompact}
                      />
                    </div>

                    <div className={styles.projectBody}>
                      <div>
                        <div className={styles.projectTitleRow}>
                          <h2 className={styles.projectTitle}>{project.name}</h2>
                          <ArrowUpRight size={18} aria-hidden="true" />
                        </div>
                        <p className={styles.projectTagline}>{project.tagline}</p>
                        <p className={styles.projectDesc}>{project.description}</p>

                        <div className={styles.tagRow}>
                          {project.techStack.slice(0, 4).map((tag) => (
                            <span key={tag} className={styles.monoTag}>
                              [{tag}]
                            </span>
                          ))}
                        </div>
                      </div>

                      <div
                        className={styles.cardFooter}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <div className={styles.cardMeta}>
                          <span>★ {project.stars}</span>
                          <span>FORKS {project.forks}</span>
                          <span>{project.metrics[0]?.value}</span>
                        </div>

                        <div className={styles.cardLinks}>
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.textLink}
                          >
                            Source <ArrowUpRight size={13} />
                          </a>
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={`${styles.textLink} ${styles.textLinkAccent}`}
                            >
                              Live <ArrowUpRight size={13} />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </main>

      <Colophon />

      <footer className={styles.footer}>
        <Link href="/" className={styles.textLink}>
          ← Return to Home
        </Link>
        <QuickJumpTrigger />
        <span className={styles.footerJp}>制作物一覧 · 08 WORKS</span>
      </footer>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
