"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Copy } from "lucide-react";
import {
  EDUCATION_ENTRIES,
  FEATURED_PROJECTS,
  OPEN_SOURCE_PRS,
  PROFILE,
  type ProjectItem,
  type ProjectStatus,
} from "@/data/portfolio";
import { Navbar } from "./Navbar";
import { ProjectPlate } from "./ProjectPlate";
import { ProjectModal } from "./ProjectModal";
import { SectionInterlude } from "./SectionInterlude";
import { Colophon } from "./Colophon";
import { QuickJumpTrigger } from "./QuickJump";
import { ActivityStrip } from "./ActivityStrip";
import styles from "./MangaEditorial.module.css";

const isWipStatus = (status: ProjectStatus) =>
  status === "IN DEVELOPMENT" || status === "EXPERIMENTAL";

// Show only 4 flagship PRs on the home page; full 14 live on /open-source
const HIGHLIGHT_PR_IDS = new Set([
  "fcc-70318",
  "stdlib-14926",
  "cotal-2490",
  "hflow-492",
]);

const HIGHLIGHT_PRS = OPEN_SOURCE_PRS.filter((pr) =>
  HIGHLIGHT_PR_IDS.has(pr.id)
);

const CORE_STACK = new Set([
  "TypeScript",
  "Next.js 16",
  "React 19",
  "Python",
  "GraphQL",
]);

const FEATURED_ARCH_NOTES: Record<string, string> = {
  "next-bench":
    "Next.js 16 App Router → /edu/[slug] MDX engine backed by Supabase & Drizzle ORM.",
  aniview:
    "AniList GraphQL API → dynamic color palette extraction with live status filtering.",
  algolab:
    "Dual Web Workers (Pyodide + TeaVM Java 17) → immutable trace frame playback.",
};

const NOW_BUILDING = [
  "Keyboard-first native macOS apps focused on low latency.",
  "Expanding AlgoLab multi-language execution traces & lessons.",
  "Shipping upstream PRs across Cotal-AI & open-source repos.",
];

const FIELD_NOTES = [
  "Isolating untrusted code via Pyodide & TeaVM Web Workers.",
  "Transactional outbox → Kafka → OpenSearch inventory sync.",
  "Deriving accessible runtime themes straight from GraphQL.",
];

const STACK_CATALOG = [
  {
    category: "Languages",
    items: [
      "HTML / CSS",
      "TypeScript",
      "JavaScript",
      "Python",
      "Java 17",
    ],
  },
  {
    category: "Frontend & UI",
    items: [
      "Next.js 16",
      "React 19",
      "Vite",
      "Modular CSS"
    ],
  },
  {
    category: "Backend & Data",
    items: [
      "Node.js",
      "Fastify",
      "FastAPI",
      "PostgreSQL",
      "Supabase"
    ],
  },
  {
    category: "AI, Runtimes & Tools",
    items: [
      "GraphQL",
      "Git",
      "Linux & macOS",
    ],
  },
];

export function MangaEditorial() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [localTime, setLocalTime] = useState("--:--:-- IST");
  const [emailCopied, setEmailCopied] = useState(false);

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(new Date());
        setLocalTime(`${formatted} IST`);
      } catch {
        setLocalTime("BLR / IN");
      }
    };
    updateClock();
    const id = setInterval(updateClock, 1000);
    return () => clearInterval(id);
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 1800);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  return (
    <div id="top" className={styles.page}>
      <Navbar />

      <main className={styles.container}>
        {/* ================= COVER HERO PANEL (LEFT-ALIGNED) ================= */}
        <section className={styles.heroSection}>
          <div className={styles.spreadRow}>
            <div
              className={`${styles.panel} ${styles.panelHero} ${styles.panelHalftone} ${styles.alignLeft}`}
            >
              <span className={styles.regMarkTL} aria-hidden="true" />
              <span className={styles.regMarkTR} aria-hidden="true" />
              <span className={styles.regMarkBL} aria-hidden="true" />
              <span className={styles.regMarkBR} aria-hidden="true" />

              <div className={styles.coverMetaBar}>
                <span className={styles.issueStamp}>VOL. 2026 // ISSUE 01</span>
                <span>BANGALORE, INDIA</span>
                <span>@MEHULNEGI</span>
              </div>

              <div className={styles.heroTitleRow}>
                <h1 className={styles.heroTitle}>Mehul Negi</h1>
                <span className={styles.heroJp}>ポートフォリオ</span>
              </div>

              <p className={styles.heroSubtitle}>
                CS Student · Software Developer · Open Source Contributor
              </p>

              <p className={styles.heroBio}>
                Building native macOS apps, local-first AI developer tools,
                interactive algorithm sandboxes, and full-stack web platforms —
                documented like a printed engineering anthology.
              </p>

              <div className={styles.heroActions}>
                <Link href="/projects" className={styles.btnPrimary}>
                  View All Projects <ArrowRight size={14} />
                </Link>
                {/* TODO: add actual resume.pdf in /public */}
                <a
                  href="/resume.pdf"
                  download
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.btnSecondary}
                >
                  RESUME ↓
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.btnSecondary}
                >
                  GitHub <ArrowUpRight size={14} />
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.btnSecondary}
                >
                  LinkedIn <ArrowUpRight size={14} />
                </a>
              </div>

              <div className={styles.statsRow}>
                {PROFILE.stats.map((st) => (
                  <div key={st.label} className={styles.statCell}>
                    <div className={styles.statValue}>{st.value}</div>
                    <div className={styles.statLabel}>{st.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <aside className={styles.heroSideStack} aria-label="Issue contents and status">
              <div className={styles.tocPanel}>
                <span className={styles.regMarkTL} aria-hidden="true" />
                <span className={styles.regMarkTR} aria-hidden="true" />
                <span className={styles.regMarkBL} aria-hidden="true" />
                <span className={styles.regMarkBR} aria-hidden="true" />

                <div className={styles.tocHeader}>
                  <span>Contents</span>
                  <span className={styles.tocJp}>目次</span>
                </div>

                <nav className={styles.tocList} aria-label="Issue chapters">
                  {[
                    { num: "01", label: "About", href: "#about" },
                    { num: "02", label: "Featured Works", href: "#projects" },
                    { num: "03", label: "Open Source", href: "#opensource" },
                    { num: "04", label: "Tech Stack", href: "#stack" },
                    { num: "05", label: "Contact", href: "#contact" },
                  ].map((item) => (
                    <a key={item.num} href={item.href} className={styles.tocItem}>
                      <span className={styles.tocItemLeft}>
                        <span className={styles.tocNum}>CH.{item.num}</span>
                        <span>{item.label}</span>
                      </span>
                      <ArrowRight size={12} aria-hidden="true" />
                    </a>
                  ))}
                </nav>
              </div>

              <div className={styles.statusPanel}>
                <div className={styles.statusTop}>
                  <span className={styles.statusDot}>Status</span>
                  <span className={styles.tocJp}>近況</span>
                </div>

                <div className={styles.statusRows}>
                  <div className={styles.statusRow}>
                    <span className={styles.statusKey}>Base</span>
                    <span className={styles.statusVal}>Bangalore, IN</span>
                  </div>
                  <div className={styles.statusRow}>
                    <span className={styles.statusKey}>Time</span>
                    <span className={styles.statusVal}>{localTime}</span>
                  </div>
                  <div className={styles.statusRow}>
                    <span className={styles.statusKey}>Coords</span>
                    <span className={styles.statusVal}>12.97° N · 77.59° E</span>
                  </div>
                </div>

                <div className={styles.statusBadges}>
                  <span className={styles.monoTag}>[PULL SHARK]</span>
                  <span className={styles.monoTag}>[PRO]</span>
                </div>
              </div>
            </aside>
          </div>
        </section>

        <SectionInterlude
          leftLabel="SEC.00 → 01"
          jpLabel="次章・概要"
          rightLabel="P.02"
          note="PROFILE // DOSSIER"
        />

        {/* ================= 01 / ABOUT (RIGHT-ALIGNED) ================= */}
        <section id="about" className={styles.section}>
          <div className={`${styles.sectionRule} ${styles.sectionRuleRight}`}>
            <div className={styles.sectionHeadingGroup}>
              <span className={styles.chapterTag}>CH.01</span>
              <h2 className={styles.sectionTitle}>About</h2>
              <span className={styles.jpLabel}>概要</span>
            </div>
            <span className={styles.sectionCount}>Profile</span>
          </div>

          <div className={styles.railLayout}>
            <div className={styles.gutterStamp} aria-hidden="true">
              <span>NOTE // 01</span>
              <span className={styles.gutterJp}>自己紹介</span>
            </div>

            <div className={styles.railContent}>
              <div className={styles.panel}>
                <div className={styles.aboutLead}>
                  <div>
                    <p className={styles.aboutText}>
                      I&apos;m <strong>Mehul Negi</strong>, a computer science
                      student and developer based in{" "}
                      <strong>Bangalore, India</strong>. I enjoy shipping fast,
                      readable systems across full-stack TypeScript, Python CLI
                      tooling, browser-side WebAssembly runtimes, and native macOS
                      applications.
                    </p>
                    <p className={styles.aboutText} style={{ marginTop: 14 }}>
                      Active contributor across <strong>@sonamii</strong>,{" "}
                      <strong>@NST-DEVFORGE</strong>, and{" "}
                      <strong>@Cotal-AI</strong> — holding GitHub&apos;s{" "}
                      <strong>Pull Shark</strong>,{" "}
                      <strong>Pair Extraordinaire</strong>, and{" "}
                      <strong>Pro</strong> badges.
                    </p>
                  </div>

                  <div className={styles.hankoBox} aria-hidden="true">
                    <span className={styles.hankoGlyph}>銘</span>
                    <span className={styles.hankoSub}>MEHUL</span>
                  </div>
                </div>
              </div>

              <Link href="/about" className={styles.moreBar}>
                <div>
                  <div className={styles.moreBarTitle}>Read Full About Page</div>
                  <div className={styles.moreBarSub}>
                    Engineering focus, GitHub achievements &amp; beyond code
                  </div>
                </div>
                <span className={styles.moreBarCta}>
                  Full Profile <ArrowRight size={13} />
                </span>
              </Link>
            </div>
          </div>

          {/* Now Building & Field Notes 2-Column Strip */}
          <div className={styles.notesStrip}>
            <div className={styles.notesCol}>
              <div className={styles.notesHeading}>
                <span>[Now Building]</span>
                <span>進行中</span>
              </div>
              <ul className={styles.notesList}>
                {NOW_BUILDING.map((item, i) => (
                  <li key={item} className={styles.notesItem}>
                    <span className={styles.notesBullet}>0{i + 1}</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.notesCol}>
              <div className={styles.notesHeading}>
                <span>[Field Notes / TIL]</span>
                <span>記録</span>
              </div>
              <ul className={styles.notesList}>
                {FIELD_NOTES.map((item) => (
                  <li key={item} className={styles.notesItem}>
                    <span className={styles.notesBullet}>→</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          {/* Education Ledger (EDU // 学歴) */}
          <div className={`${styles.railLayout} ${styles.eduWrap}`}>
            <div className={styles.gutterStamp} aria-hidden="true">
              <span>EDU // 学歴</span>
              <span className={styles.gutterJp}>学業記録</span>
            </div>

            <div className={styles.eduTable}>
              {EDUCATION_ENTRIES.map((edu) => (
                <div key={edu.id} className={styles.eduRow}>
                  <div>
                    <div className={styles.eduSchool}>{edu.institution}</div>
                    <div className={styles.eduMeta}>
                      {edu.period} | {edu.program}
                    </div>
                  </div>
                  <span
                    className={
                      edu.status === "CURRENT"
                        ? styles.eduStatusCurrent
                        : styles.eduStatusCompleted
                    }
                  >
                    [{edu.status}]
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <SectionInterlude
          leftLabel="SEC.01 → 02"
          jpLabel="代表作へ"
          rightLabel="P.03"
          note="PANEL 01–03 // SCHEMATICS"
        />

        {/* ================= 02 / FEATURED PROJECTS (ONLY 3) ================= */}
        <section id="projects" className={styles.section}>
          <div className={styles.sectionRule}>
            <div className={styles.sectionHeadingGroup}>
              <span className={styles.chapterTag}>CH.02</span>
              <h2 className={styles.sectionTitle}>Featured Works</h2>
              <span className={styles.jpLabel}>代表作</span>
            </div>
            <span className={styles.sectionCount}>03 of 08</span>
          </div>

          <div className={styles.projectStack}>
            {FEATURED_PROJECTS.map((project, i) => (
              <article
                key={project.id}
                className={`${styles.projectCard} ${
                  i % 2 === 1 ? styles.alignRight : styles.alignLeft
                }`}
                onClick={() => setSelectedProject(project)}
              >
                <div className={styles.projectCardTopBar}>
                  <span className={styles.projectIssue}>
                    NO. 0{i + 1}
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
                    <ProjectPlate type={project.previewType} />
                  </div>

                  <div className={styles.projectBody}>
                    <div>
                      <div className={styles.projectTitleRow}>
                        <h3 className={styles.projectTitle}>{project.name}</h3>
                        <ArrowUpRight size={18} aria-hidden="true" />
                      </div>
                      <p className={styles.projectTagline}>{project.tagline}</p>

                      {FEATURED_ARCH_NOTES[project.id] && (
                        <div className={styles.archNote}>
                          <span className={styles.archKey}>ARCH</span>
                          <span>{FEATURED_ARCH_NOTES[project.id]}</span>
                        </div>
                      )}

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
                      </div>

                      <div className={styles.cardLinks}>
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className={styles.caseStudyBtn}
                        >
                          Case Study <ArrowUpRight size={11} />
                        </button>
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
            ))}
          </div>

          <Link href="/projects" className={styles.moreBar}>
            <div>
              <div className={styles.moreBarTitle}>
                Explore Full Projects Archive
              </div>
              <div className={styles.moreBarSub}>
                Includes Hackathon Builds (Ghost-PR, Shelf-Sync, Kyrenis) &amp;
                AI / LLM Lab
              </div>
            </div>
            <span className={styles.moreBarCta}>
              All 08 Works <ArrowRight size={13} />
            </span>
          </Link>
        </section>

        <SectionInterlude
          leftLabel="SEC.02 → 03"
          jpLabel="貢献記録"
          rightLabel="P.04"
          note="LEDGER // MERGED PRS"
        />

        {/* ================= 03 / OPEN SOURCE (ONLY 4 HIGHLIGHTS) ================= */}
        <section id="opensource" className={styles.section}>
          <div className={`${styles.sectionRule} ${styles.sectionRuleRight}`}>
            <div className={styles.sectionHeadingGroup}>
              <span className={styles.chapterTag}>CH.03</span>
              <h2 className={styles.sectionTitle}>Open Source</h2>
              <span className={styles.jpLabel}>貢献記録</span>
            </div>
            <span className={styles.sectionCount}>04 of 14</span>
          </div>

          <div className={styles.railLayout}>
            <div className={styles.gutterStamp} aria-hidden="true">
              <span>LOG // OSS</span>
              <span className={styles.gutterJp}>開発協力</span>
            </div>

            <div className={styles.railContent}>
              <ActivityStrip />

              <div className={styles.ossTable}>
                {HIGHLIGHT_PRS.map((pr) => (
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

              <Link href="/open-source" className={styles.moreBar}>
                <div>
                  <div className={styles.moreBarTitle}>
                    Open Full PR Ledger
                  </div>
                  <div className={styles.moreBarSub}>
                    Browse all 14 merged pull requests with category filters
                  </div>
                </div>
                <span className={styles.moreBarCta}>
                  All 14 PRs <ArrowRight size={13} />
                </span>
              </Link>
            </div>
          </div>
        </section>

        <SectionInterlude
          leftLabel="SEC.03 → 04"
          jpLabel="使用技術"
          rightLabel="P.05"
          note="TOOLING // RUNTIME MATRIX"
        />

        {/* ================= 04 / STACK (160px LEFT RAIL + CARD) ================= */}
        <section id="stack" className={styles.section}>
          <div className={styles.sectionRule}>
            <div className={styles.sectionHeadingGroup}>
              <span className={styles.chapterTag}>CH.04</span>
              <h2 className={styles.sectionTitle}>Stack</h2>
              <span className={styles.jpLabel}>技術一覧</span>
            </div>
            <span className={styles.sectionCount}>Index</span>
          </div>

          <div className={styles.railLayout}>
            <div className={styles.gutterStamp} aria-hidden="true">
              <span>INDEX // 04</span>
              <span className={styles.gutterJp}>使用技術</span>
            </div>

            <div
              className={`${styles.panel} ${styles.railContent} ${styles.panelHalftone}`}
            >
              {STACK_CATALOG.map((group) => (
                <div key={group.category} className={styles.stackGroup}>
                  <div className={styles.stackLabel}>[{group.category}]</div>
                  <div className={styles.stackChips}>
                    {group.items.map((item) => {
                      const isCore = CORE_STACK.has(item);
                      return (
                        <span
                          key={item}
                          className={`${styles.stackChip} ${
                            isCore ? styles.stackChipCore : ""
                          }`}
                        >
                          {item}
                          {isCore && (
                            <span className={styles.coreMarker}>CORE</span>
                          )}
                        </span>
                      );
                    })}
                  </div>
                </div>
              ))}

              <div className={styles.envFootnote}>
                <strong>ENV //</strong> LINUX &amp; MACOS · GIT · GRAPHQL ·
                LOCAL OLLAMA &amp; PYODIDE/TEAVM SANDBOXES
              </div>
            </div>
          </div>
        </section>

        <SectionInterlude
          leftLabel="SEC.04 → 05"
          jpLabel="連絡先へ"
          rightLabel="P.06"
          note="CHANNEL // DIRECT"
        />

        {/* ================= 05 / CONTACT (COMPACT STRIP) ================= */}
        <section id="contact" className={styles.section}>
          <div className={styles.compactContact}>
            <div className={styles.compactContactLeft}>
              <span className={styles.compactContactLabel}>CH.05 // 連絡先</span>
              <span className={styles.compactContactTitle}>
                Want to collaborate?
              </span>
            </div>

            <div className={styles.compactContactLinks}>
              {/* TODO: add actual resume.pdf in /public */}
              <a
                href="/resume.pdf"
                download
                target="_blank"
                rel="noopener noreferrer"
                className={styles.resumeStripBtn}
              >
                RESUME ↓
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className={styles.copyEmailBtn}
                aria-label={`Copy email address ${PROFILE.email}`}
              >
                {emailCopied ? <Check size={13} /> : <Copy size={12} />}
                <span>{emailCopied ? "Copied!" : "Copy Email"}</span>
              </button>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.textLink}
              >
                GitHub <ArrowUpRight size={13} />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.textLink}
              >
                LinkedIn <ArrowUpRight size={13} />
              </a>
              <Link href="/about#contact" className={styles.moreBarCta}>
                Contact <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Colophon />

      <footer className={styles.footer}>
        <span>© {new Date().getFullYear()} Mehul Negi — Printed on Web</span>
        <QuickJumpTrigger />
        <span className={styles.footerJp}>完 · END OF ISSUE 01</span>
      </footer>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
