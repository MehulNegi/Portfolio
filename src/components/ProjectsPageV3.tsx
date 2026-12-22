"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { PROJECTS, type ProjectCategory } from "@/data/portfolio";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { ProjectVisual } from "./ProjectVisual";
import styles from "./InnerPage.module.css";

const FILTERS: { id: "all" | ProjectCategory; label: string }[] = [
  { id: "all", label: "All projects" },
  { id: "featured", label: "Featured" },
  { id: "systems", label: "Systems & hackathons" },
  { id: "ai-lab", label: "AI & labs" },
];

export function ProjectsPageV3() {
  const [filter, setFilter] = useState<"all" | ProjectCategory>("all");

  const visible =
    filter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

  return (
    <>
      <SiteHeader />

      <main id="main-content" className={styles.main}>
        <Link href="/" className={styles.backLink}>
          <ArrowLeft size={14} aria-hidden="true" />
          Back home
        </Link>

        <header className={styles.pageHeader}>
          <h1 className={styles.pageTitle}>Selected &amp; archived work</h1>
          <p className={styles.pageLead}>
            Eight verified builds spanning browser language runtimes,
            event-driven backends, GraphQL interfaces, local CLI tools, and
            client-side AI labs.
          </p>

          <div className={styles.filterRow} role="group" aria-label="Filter projects">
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
        </header>

        <section className={styles.projectsGrid} aria-label="Projects">
          {visible.map((project) => (
            <article key={project.slug} className={styles.projectCard}>
              <Link
                href={`/projects/${project.slug}`}
                className={styles.cardLink}
              >
                <ProjectVisual project={project} size="card" />
              </Link>

              <div className={styles.projectMeta}>
                <span className={styles.accentText}>{project.status}</span>
                <span>·</span>
                <span>{project.categoryLabel}</span>
                <span>·</span>
                <span>{project.year}</span>
              </div>

              <Link
                href={`/projects/${project.slug}`}
                className={styles.cardLink}
              >
                <h2 className={styles.projectTitle}>{project.name}</h2>
              </Link>

              <p className={styles.projectDesc}>{project.tagline}</p>

              <div className={styles.projectStack}>
                {project.stack.slice(0, 5).join(" · ")}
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
                    className={styles.actionLink}
                  >
                    Live
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                )}
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.actionLink}
                >
                  Source
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
