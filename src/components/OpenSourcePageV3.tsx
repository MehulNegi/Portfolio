"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { OPEN_SOURCE_PRS, type PullRequestItem } from "@/data/portfolio";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import styles from "./InnerPage.module.css";

const FILTERS: { id: "all" | PullRequestItem["category"]; label: string }[] = [
  { id: "all", label: "All" },
  { id: "AI & Robotics", label: "AI & Robotics" },
  { id: "Major OSS", label: "Major OSS" },
  { id: "Community", label: "Community" },
];

export function OpenSourcePageV3() {
  const [filter, setFilter] = useState<"all" | PullRequestItem["category"]>(
    "all"
  );

  const visible =
    filter === "all"
      ? OPEN_SOURCE_PRS
      : OPEN_SOURCE_PRS.filter((pr) => pr.category === filter);

  return (
    <>
      <SiteHeader />

      <main id="main-content" className={styles.main}>
        <Link href="/" className={styles.backLink}>
          <ArrowLeft size={14} aria-hidden="true" />
          Back home
        </Link>

        <header className={styles.pageHeader}>
          <h1 className={styles.pageTitle}>Open source contributions</h1>
          <p className={styles.pageLead}>
            14 verified merged pull requests across robotics, AI CLIs,
            JavaScript standard libraries, developer portals, and learning
            platforms — accurately described without inflating scope.
          </p>

          <div className={styles.btnRow}>
            <a
              href="https://github.com/search?q=is%3Apr+author%3AMehulNegi+is%3Amerged&type=pullrequests"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.secondaryBtn}
            >
              Verify on GitHub
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>

          <div className={styles.filterRow} role="group" aria-label="Filter pull requests">
            {FILTERS.map((f) => {
              const count =
                f.id === "all"
                  ? OPEN_SOURCE_PRS.length
                  : OPEN_SOURCE_PRS.filter((pr) => pr.category === f.id).length;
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

        <section className={styles.ossTable} aria-label="Merged pull requests">
          {visible.map((pr) => (
            <a
              key={pr.id}
              href={pr.url}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.ossRow}
            >
              <div className={styles.ossRepoBlock}>
                <div className={styles.ossRepo}>{pr.repo}</div>
                <div className={styles.ossNum}>
                  #{pr.prNumber} · {pr.status}
                </div>
              </div>

              <div>
                <div className={styles.ossTitle}>{pr.title}</div>
                <div className={styles.ossDetail}>{pr.outcome}</div>
              </div>

              <div className={styles.ossMeta}>
                <span>{pr.impactTag}</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </div>
            </a>
          ))}
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
