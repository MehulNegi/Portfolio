"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, GitMerge } from "lucide-react";
import {
  HIGHLIGHTED_PRS,
  OPEN_SOURCE_PRS,
  OSS_VERIFIED_DATE,
  type PullRequestPurpose,
} from "@/data/portfolio";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import styles from "./EditorialPages.module.css";

const PURPOSE_FILTERS: { id: "all" | PullRequestPurpose; label: string }[] = [
  { id: "all", label: "All" },
  { id: "Bug fix", label: "Bug fixes" },
  { id: "Feature", label: "Features" },
  { id: "Testing & tooling", label: "Testing & tooling" },
  { id: "Documentation", label: "Documentation" },
  { id: "Community", label: "Community" },
];

type SortMode = "signal" | "newest";

function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-");
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  const monthLabel = months[Math.max(0, Number(m) - 1)] ?? m;
  return `${monthLabel} ${Number(d)}, ${y}`;
}

export function OpenSourcePageV3() {
  const [purpose, setPurpose] = useState<"all" | PullRequestPurpose>("all");
  const [sortBy, setSortBy] = useState<SortMode>("signal");

  const repoCount = useMemo(
    () => new Set(OPEN_SOURCE_PRS.map((pr) => pr.repo)).size,
    []
  );
  const engineeringCount = OPEN_SOURCE_PRS.filter(
    (pr) => pr.purpose !== "Community"
  ).length;
  const communityCount = OPEN_SOURCE_PRS.length - engineeringCount;

  const visible = useMemo(() => {
    const filtered =
      purpose === "all"
        ? [...OPEN_SOURCE_PRS]
        : OPEN_SOURCE_PRS.filter((pr) => pr.purpose === purpose);

    if (sortBy === "newest") {
      return filtered.sort((a, b) => b.mergedAt.localeCompare(a.mergedAt));
    }

    // Signal sort: highlighted first, engineering categories before community milestones
    const rankPurpose = (p: PullRequestPurpose) => {
      if (p === "Bug fix") return 0;
      if (p === "Feature") return 1;
      if (p === "Testing & tooling") return 2;
      if (p === "Documentation") return 3;
      return 4;
    };
    return filtered.sort((a, b) => {
      const ha = a.highlight ? 0 : 1;
      const hb = b.highlight ? 0 : 1;
      if (ha !== hb) return ha - hb;
      const pa = rankPurpose(a.purpose);
      const pb = rankPurpose(b.purpose);
      if (pa !== pb) return pa - pb;
      return b.mergedAt.localeCompare(a.mergedAt);
    });
  }, [purpose, sortBy]);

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
            <span className={styles.chapterNum}>03</span>
            <span className={styles.chapterLine} aria-hidden="true" />
            <span className={styles.chapterLabel}>
              OPEN SOURCE LEDGER · VERIFIED {OSS_VERIFIED_DATE.toUpperCase()}
            </span>
          </div>
        </div>

        <header className={styles.heroHeader}>
          <div className={styles.heroGrid}>
            <div>
              <h1 className={styles.pageTitle}>Open source contributions</h1>
              <p className={styles.pageLead}>
                A verified record of merged pull requests across robotics, AI
                CLIs, JavaScript standard libraries, developer tooling, and
                learning platforms. Last verified: {OSS_VERIFIED_DATE}.
              </p>
            </div>

            <div className={styles.headerSideAction}>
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
          </div>

          <div className={styles.statsStrip}>
            <div className={styles.statItem}>
              <span className={`${styles.statVal} ${styles.statValAccent}`}>
                {String(OPEN_SOURCE_PRS.length).padStart(2, "0")}
              </span>
              <span className={styles.statLabel}>Merged pull requests</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statVal}>
                {String(engineeringCount).padStart(2, "0")}
              </span>
              <span className={styles.statLabel}>Engineering &amp; docs PRs</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statVal}>
                {String(repoCount).padStart(2, "0")}
              </span>
              <span className={styles.statLabel}>Unique repositories</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statVal}>
                {String(communityCount).padStart(2, "0")}
              </span>
              <span className={styles.statLabel}>Community milestones</span>
            </div>
          </div>
        </header>

        {/* Highlighted Substantive Contributions */}
        <section className={styles.section} aria-labelledby="highlight-heading">
          <div className={styles.subHeader}>
            <h2 id="highlight-heading" className={styles.subHeading}>
              Selected engineering fixes
            </h2>
            <span className={styles.subMeta}>HIGH-SIGNAL PRs</span>
          </div>

          <div className={styles.highlightGrid}>
            {HIGHLIGHTED_PRS.map((pr) => (
              <a
                key={pr.id}
                href={pr.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.highlightCard}
              >
                <div className={styles.highlightTop}>
                  <span className={styles.mergedPillSolid}>
                    <GitMerge size={11} aria-hidden="true" />
                    Merged
                  </span>
                  <span className={styles.highlightDate}>
                    {formatDate(pr.mergedAt)}
                  </span>
                </div>

                <div className={styles.highlightRepo}>
                  {pr.repo} #{pr.prNumber}
                </div>
                <h3 className={styles.highlightTitle}>{pr.title}</h3>

                <div className={styles.highlightBlock}>
                  <strong>Problem</strong>
                  {pr.problem}
                </div>

                <div className={styles.highlightBlock}>
                  <strong>Outcome</strong>
                  {pr.outcome}
                </div>

                <div className={styles.highlightFooter}>
                  <span>
                    {pr.filesChanged}{" "}
                    {pr.filesChanged === 1 ? "file" : "files"} · +{pr.additions}
                    /-{pr.deletions}
                  </span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Complete Filterable & Sortable Ledger */}
        <section className={styles.sectionNoBorder} aria-labelledby="ledger-heading">
          <div className={styles.subHeader}>
            <h2 id="ledger-heading" className={styles.subHeading}>
              Full contribution ledger
            </h2>
            <span className={styles.subMeta}>
              {visible.length} OF {OPEN_SOURCE_PRS.length} SHOWN
            </span>
          </div>

          <div className={styles.controlsBar} style={{ marginTop: 0, marginBottom: 22 }}>
            <div
              className={styles.filterRow}
              role="group"
              aria-label="Filter pull requests by purpose"
            >
              {PURPOSE_FILTERS.map((f) => {
                const count =
                  f.id === "all"
                    ? OPEN_SOURCE_PRS.length
                    : OPEN_SOURCE_PRS.filter((pr) => pr.purpose === f.id).length;
                const active = purpose === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setPurpose(f.id)}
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

            <div className={styles.sortGroup} role="group" aria-label="Sort pull requests">
              <span>Sort:</span>
              <button
                type="button"
                onClick={() => setSortBy("signal")}
                aria-pressed={sortBy === "signal"}
                className={`${styles.sortBtn} ${
                  sortBy === "signal" ? styles.sortBtnActive : ""
                }`}
              >
                Curated
              </button>
              <button
                type="button"
                onClick={() => setSortBy("newest")}
                aria-pressed={sortBy === "newest"}
                className={`${styles.sortBtn} ${
                  sortBy === "newest" ? styles.sortBtnActive : ""
                }`}
              >
                Newest
              </button>
            </div>
          </div>

          <div className={styles.ossTable}>
            {visible.length === 0 && (
              <div className={styles.emptyState}>
                No merged pull requests match this filter yet.
              </div>
            )}
            {visible.map((pr) => {
              const isMilestone = pr.purpose === "Community";
              return (
                <a
                  key={pr.id}
                  href={pr.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${styles.ossRow} ${
                    isMilestone ? styles.ossRowMilestone : ""
                  }`}
                >
                  <div className={styles.ossRepoCol}>
                    <div className={styles.ossRepo}>{pr.repo}</div>
                    <div className={styles.ossSubMeta}>
                      <span
                        className={
                          isMilestone
                            ? styles.mergedPillMuted
                            : styles.mergedPillSoft
                        }
                      >
                        <GitMerge size={10} aria-hidden="true" />
                        Merged
                      </span>
                      <span>#{pr.prNumber}</span>
                      <span>{formatDate(pr.mergedAt)}</span>
                    </div>
                  </div>

                  <div>
                    <div
                      className={
                        isMilestone ? styles.ossTitleMuted : styles.ossTitle
                      }
                    >
                      {pr.title}
                    </div>
                    {!isMilestone && (
                      <div className={styles.ossDetail}>{pr.outcome}</div>
                    )}
                  </div>

                  <div className={styles.ossRight}>
                    <span className={styles.ossPurpose}>
                      <span>{pr.purpose}</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </span>
                    <span className={styles.diffStat}>
                      {pr.filesChanged}{" "}
                      {pr.filesChanged === 1 ? "file" : "files"} · +
                      {pr.additions}/-{pr.deletions}
                    </span>
                  </div>
                </a>
              );
            })}
          </div>
        </section>

        {/* Restrained Closing GitHub PR CTA */}
        <section className={styles.closingBand} aria-label="Full GitHub pull request history">
          <div className={styles.closingRow}>
            <div>
              <h2 className={styles.closingTitle}>
                Inspect every merged pull request on GitHub.
              </h2>
              <p className={styles.closingText}>
                Dataset verified against the GitHub REST API in December 2026 —
                view live status, diffs, and maintainer reviews directly
                upstream.
              </p>
            </div>
            <div className={styles.closingActions}>
              <a
                href="https://github.com/search?q=is%3Apr+author%3AMehulNegi+is%3Amerged&type=pullrequests"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.closingPrimaryBtn}
              >
                Search merged PRs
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
