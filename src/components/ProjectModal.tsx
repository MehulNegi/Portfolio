"use client";

import { useEffect } from "react";
import { ArrowUpRight, X } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";
import { ProjectPlate } from "./ProjectPlate";
import styles from "./ProjectModal.module.css";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

const LANG_COLORS = ["#d93829", "#141413", "#5c5a56", "#a8a49c"];

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className={styles.backdrop} onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={`sheet-title-${project.id}`}
        className={styles.sheet}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={styles.header}>
          <div>
            <div className={styles.eyebrow}>
              {project.repoSlug} — {project.yearLabel}
            </div>
            <h3 id={`sheet-title-${project.id}`} className={styles.title}>
              {project.name}
            </h3>
            <p className={styles.tagline}>{project.tagline}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className={styles.closeBtn}
          >
            <X size={18} />
          </button>
        </div>

        <div className={styles.plateFrame}>
          <ProjectPlate type={project.previewType} />
        </div>

        <div className={styles.metaRow}>
          <span className={styles.metaItem}>
            STATUS: <strong>[{project.status}]</strong>
          </span>
          <span className={styles.metaItem}>
            STARS: <strong>{project.stars}</strong>
          </span>
          <span className={styles.metaItem}>
            FORKS: <strong>{project.forks}</strong>
          </span>
          {project.metrics.map((m) => (
            <span key={m.label} className={styles.metaItem}>
              {m.label}: <strong>{m.value}</strong>
            </span>
          ))}
        </div>

        <p className={styles.description}>{project.description}</p>

        <h4 className={styles.subHeading}>Architecture Notes // 設計概要</h4>
        <ul className={styles.list}>
          {project.architectureHighlights.map((item, idx) => (
            <li key={item} className={styles.listItem}>
              <span className={styles.listNum}>0{idx + 1}.</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <h4 className={styles.subHeading}>Codebase Composition</h4>
        <div className={styles.langBar}>
          {project.languages.map((lang, idx) => (
            <div
              key={lang.name}
              style={{
                width: `${Math.max(lang.pct, 2)}%`,
                backgroundColor: LANG_COLORS[idx % LANG_COLORS.length],
              }}
              title={`${lang.name}: ${lang.pct}%`}
            />
          ))}
        </div>
        <div className={styles.langLegend}>
          {project.languages.map((lang) => (
            <span key={lang.name}>
              {lang.name} <strong>{lang.pct}%</strong>
            </span>
          ))}
        </div>

        <div className={styles.actions}>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.actionBtn}
          >
            View Source <ArrowUpRight size={14} />
          </a>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.actionBtn} ${styles.actionPrimary}`}
            >
              Live Deployment <ArrowUpRight size={14} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
