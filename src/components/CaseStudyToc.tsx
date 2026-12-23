"use client";

import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import styles from "./CaseStudyToc.module.css";

export interface TocItem {
  id: string;
  label: string;
  num: string;
}

interface CaseStudyTocProps {
  items: TocItem[];
  projectName: string;
}

export function CaseStudyToc({ items, projectName }: CaseStudyTocProps) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? "");

  useEffect(() => {
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
      return;
    }
    const elements = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-88px 0px -65% 0px",
        threshold: 0.05,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items]);

  return (
    <>
      {/* Desktop Sticky TOC Rail */}
      <nav
        className={styles.desktopToc}
        aria-label={`${projectName} case study contents`}
      >
        <div className={styles.tocHeader}>Contents</div>
        <ol className={styles.tocList}>
          {items.map((item) => {
            const isActive = item.id === activeId;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={isActive ? "location" : undefined}
                  className={`${styles.tocLink} ${
                    isActive ? styles.tocLinkActive : ""
                  }`}
                >
                  <span className={styles.tocNum} aria-hidden="true">
                    {item.num}
                  </span>
                  <span>{item.label}</span>
                </a>
              </li>
            );
          })}
        </ol>
      </nav>

      {/* Mobile / Tablet Collapsible TOC */}
      <details className={styles.mobileToc}>
        <summary className={styles.mobileSummary}>
          <span>On this page</span>
          <ChevronDown size={15} className={styles.chevron} aria-hidden="true" />
        </summary>
        <ol className={styles.mobileList}>
          {items.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={styles.mobileLink}
              >
                <span className={styles.tocNum} aria-hidden="true">
                  {item.num}
                </span>
                <span>{item.label}</span>
              </a>
            </li>
          ))}
        </ol>
      </details>
    </>
  );
}
