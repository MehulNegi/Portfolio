"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { OPEN_SOURCE_PRS } from "@/data/portfolio";
import { Navbar } from "./Navbar";
import { SectionInterlude } from "./SectionInterlude";
import { Colophon } from "./Colophon";
import { QuickJumpTrigger } from "./QuickJump";
import styles from "./MangaEditorial.module.css";

const PR_FILTERS = ["All", "Major OSS", "AI & DevTools", "Community"] as const;

export function OpenSourceArchive() {
  const [prFilter, setPrFilter] =
    useState<(typeof PR_FILTERS)[number]>("All");

  const filteredPRs =
    prFilter === "All"
      ? OPEN_SOURCE_PRS
      : OPEN_SOURCE_PRS.filter((pr) => pr.category === prFilter);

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
                <span className={styles.issueStamp}>LEDGER</span>
                <span>CH.03 — UPSTREAM RECORD</span>
                <span>14 MERGED PRs</span>
              </div>

              <div className={styles.heroTitleRow}>
                <h1 className={styles.heroTitle}>Open Source</h1>
                <span className={styles.heroJp}>貢献記録</span>
              </div>

              <p className={styles.heroBio}>
                Complete ledger of merged pull requests across{" "}
                <strong>freeCodeCamp</strong>, <strong>stdlib-js</strong>,{" "}
                <strong>Cotal-AI</strong>, <strong>Hebbian-Robotics</strong>,{" "}
                <strong>amponce/archive-movie-browser</strong>, and community
                repositories.
              </p>

              <div className={styles.archiveFilterRow}>
                <a
                  href="https://github.com/search?q=is%3Apr+author%3AMehulNegi+is%3Amerged&type=pullrequests"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.btnPrimary}
                >
                  Verify on GitHub <ArrowUpRight size={14} />
                </a>
              </div>
            </div>

            <aside className={styles.heroSideNote} aria-hidden="true">
              <div className={styles.verticalCaption}>公開開発貢献記録</div>
              <div className={styles.sideMeta}>
                <div>MAJOR OSS · 04</div>
                <div>AI / TOOLS · 04</div>
                <div>COMMUNITY · 06</div>
              </div>
            </aside>
          </div>
        </section>

        <SectionInterlude
          leftLabel="LEDGER → PR LIST"
          jpLabel="貢献記録"
          rightLabel="14 MERGED"
        />

        <section className={styles.section}>
          <div className={styles.railLayout}>
            <div className={styles.gutterStamp} aria-hidden="true">
              <span>LOG // 14 PRs</span>
              <span className={styles.gutterJp}>開発協力</span>
            </div>

            <div className={`${styles.ossBlock} ${styles.railContent}`}>
              <div className={styles.filterBar}>
                <div className={styles.filterTabs}>
                  {PR_FILTERS.map((cat) => {
                    const count =
                      cat === "All"
                        ? OPEN_SOURCE_PRS.length
                        : OPEN_SOURCE_PRS.filter((p) => p.category === cat)
                            .length;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setPrFilter(cat)}
                        className={`${styles.filterBtn} ${
                          prFilter === cat ? styles.filterBtnActive : ""
                        }`}
                      >
                        {cat} ({count})
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className={styles.ossTable}>
                {filteredPRs.map((pr) => (
                  <a
                    key={pr.id}
                    href={pr.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.ossRow}
                  >
                    <span className={styles.ossNumber}>#{pr.prNumber}</span>
                    <div className={styles.ossContent}>
                      <div className={styles.ossRepo}>{pr.repo}</div>
                      <div className={styles.ossTitle}>{pr.title}</div>
                    </div>
                    <div className={styles.ossRight}>
                      <span className={styles.mergedBadge}>{pr.impactTag}</span>
                      <ArrowUpRight size={15} />
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Colophon />

      <footer className={styles.footer}>
        <Link href="/" className={styles.textLink}>
          ← Return to Home
        </Link>
        <QuickJumpTrigger />
        <span className={styles.footerJp}>貢献記録 · 14 MERGED</span>
      </footer>
    </div>
  );
}
