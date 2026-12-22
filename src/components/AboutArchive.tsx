import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { FOCUS_PILLARS, PROFILE } from "@/data/portfolio";
import { Navbar } from "./Navbar";
import { SectionInterlude } from "./SectionInterlude";
import { ContactPanel } from "./ContactPanel";
import { Colophon } from "./Colophon";
import { QuickJumpTrigger } from "./QuickJump";
import styles from "./MangaEditorial.module.css";

const BEYOND_CODE = [
  {
    code: "01",
    label: "Native Craft",
    detail:
      "Designing and building lightweight native macOS apps focused on keyboard-first speed and clean ergonomics.",
  },
  {
    code: "02",
    label: "Currently Exploring",
    detail:
      "Deepening GraphQL API design, local-first AI tooling (Ollama, Transformers.js), and in-browser WebAssembly runtimes.",
  },
  {
    code: "03",
    label: "Off-Screen",
    detail:
      "Watching anime, playing video games, and curating an Anime Character Database project in spare time.",
  },
];

export function AboutArchive() {
  return (
    <div className={styles.page}>
      <Navbar />

      <main className={styles.container}>
        {/* ================= ABOUT COVER SPREAD ================= */}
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
                <span className={styles.issueStamp}>PROFILE</span>
                <span>CH.01 — DEVELOPER DOSSIER</span>
                <span>@MEHULNEGI</span>
              </div>

              <div className={styles.aboutLead}>
                <div>
                  <div className={styles.heroTitleRow}>
                    <h1 className={styles.heroTitle}>About</h1>
                    <span className={styles.heroJp}>概要</span>
                  </div>
                  <p className={styles.heroSubtitle}>
                    {PROFILE.name} — CS Student &amp; Software Developer
                  </p>
                </div>

                <div className={styles.hankoBox} aria-hidden="true">
                  <span className={styles.hankoGlyph}>銘</span>
                  <span className={styles.hankoSub}>MEHUL</span>
                </div>
              </div>

              <p className={styles.heroBio}>{PROFILE.summary}</p>

              <div className={styles.heroActions}>
                <Link href="/projects" className={styles.btnPrimary}>
                  View Projects <ArrowRight size={14} />
                </Link>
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
            </div>

            <aside className={styles.heroSideStack} aria-label="Quick profile facts">
              <div className={styles.statusPanel} style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                <div>
                  <div className={styles.statusTop}>
                    <span className={styles.statusDot}>Snapshot</span>
                    <span className={styles.tocJp}>基本情報</span>
                  </div>

                  <div className={styles.statusRows} style={{ gap: 12 }}>
                    <div className={styles.statusRow}>
                      <span className={styles.statusKey}>Base</span>
                      <span className={styles.statusVal}>Bangalore, IN</span>
                    </div>
                    <div className={styles.statusRow}>
                      <span className={styles.statusKey}>Repos</span>
                      <span className={styles.statusVal}>117+ Public</span>
                    </div>
                    <div className={styles.statusRow}>
                      <span className={styles.statusKey}>Merged PRs</span>
                      <span className={styles.statusVal}>14 Upstream</span>
                    </div>
                    <div className={styles.statusRow}>
                      <span className={styles.statusKey}>Activity</span>
                      <span className={styles.statusVal}>202 / 12m</span>
                    </div>
                    <div className={styles.statusRow}>
                      <span className={styles.statusKey}>Focus</span>
                      <span className={styles.statusVal}>AI · Web · macOS</span>
                    </div>
                  </div>
                </div>

                <div className={styles.statusBadges}>
                  {PROFILE.orgs.map((org) => (
                    <span key={org} className={styles.monoTag}>
                      [@{org}]
                    </span>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </section>

        <SectionInterlude
          leftLabel="PROFILE → 01.A"
          jpLabel="専門分野"
          rightLabel="FOCUS"
        />

        {/* ================= FOCUS PILLARS (RIGHT-ALIGNED) ================= */}
        <section className={styles.section}>
          <div className={`${styles.sectionRule} ${styles.sectionRuleRight}`}>
            <div className={styles.sectionHeadingGroup}>
              <span className={styles.chapterTag}>01.A</span>
              <h2 className={styles.sectionTitle}>Engineering Focus</h2>
              <span className={styles.jpLabel}>専門分野</span>
            </div>
            <span className={styles.sectionCount}>04 Pillars</span>
          </div>

          <div className={styles.railLayout}>
            <div className={styles.gutterStamp} aria-hidden="true">
              <span>NOTE // FOCUS</span>
              <span className={styles.gutterJp}>技術領域</span>
            </div>

            <div className={`${styles.panel} ${styles.railContent}`}>
              <div className={styles.pillarList} style={{ marginTop: 0, borderTop: "none" }}>
                {FOCUS_PILLARS.map((pillar) => (
                  <div key={pillar.index} className={styles.pillarItem}>
                    <span className={styles.pillarNum}>[{pillar.index}]</span>
                    <div>
                      <h3 className={styles.pillarTitle}>{pillar.title}</h3>
                      <p className={styles.pillarDesc}>{pillar.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <SectionInterlude
          leftLabel="01.A → 01.B"
          jpLabel="獲得実績"
          rightLabel="BADGES"
        />

        {/* ================= ACHIEVEMENTS & RECOGNITION (LEFT-ALIGNED) ================= */}
        <section className={styles.section}>
          <div className={styles.sectionRule}>
            <div className={styles.sectionHeadingGroup}>
              <span className={styles.chapterTag}>01.B</span>
              <h2 className={styles.sectionTitle}>Achievements</h2>
              <span className={styles.jpLabel}>実績</span>
            </div>
            <span className={styles.sectionCount}>GitHub</span>
          </div>

          <div className={styles.railLayout}>
            <div className={styles.gutterStamp} aria-hidden="true">
              <span>BADGES // GH</span>
              <span className={styles.gutterJp}>獲得称号</span>
            </div>

            <div
              className={`${styles.panel} ${styles.railContent} ${styles.panelHalftone}`}
            >
              <div className={styles.pillarList} style={{ marginTop: 0, borderTop: "none" }}>
                {PROFILE.achievements.map((ach, i) => (
                  <div key={ach.title} className={styles.pillarItem}>
                    <span className={styles.pillarNum}>[0{i + 1}]</span>
                    <div>
                      <h3 className={styles.pillarTitle}>{ach.title}</h3>
                      <p className={styles.pillarDesc}>{ach.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <SectionInterlude
          leftLabel="01.B → 01.C"
          jpLabel="幕間・余談"
          rightLabel="NOTES"
        />

        {/* ================= BEYOND CODE (RIGHT-ALIGNED) ================= */}
        <section className={styles.section}>
          <div className={`${styles.sectionRule} ${styles.sectionRuleRight}`}>
            <div className={styles.sectionHeadingGroup}>
              <span className={styles.chapterTag}>01.C</span>
              <h2 className={styles.sectionTitle}>Beyond Code</h2>
              <span className={styles.jpLabel}>余談</span>
            </div>
            <span className={styles.sectionCount}>Notes</span>
          </div>

          <div className={styles.railLayout}>
            <div className={styles.gutterStamp} aria-hidden="true">
              <span>SIDE // B</span>
              <span className={styles.gutterJp}>個人趣味</span>
            </div>

            <div className={styles.railContent}>
              <div className={styles.panel}>
                <div className={styles.pillarList} style={{ marginTop: 0, borderTop: "none" }}>
                  {BEYOND_CODE.map((item) => (
                    <div key={item.code} className={styles.pillarItem}>
                      <span className={styles.pillarNum}>[{item.code}]</span>
                      <div>
                        <h3 className={styles.pillarTitle}>{item.label}</h3>
                        <p className={styles.pillarDesc}>{item.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <Link href="/open-source" className={styles.moreBar}>
                <div>
                  <div className={styles.moreBarTitle}>
                    See Open Source Contributions
                  </div>
                  <div className={styles.moreBarSub}>
                    14 merged pull requests across freeCodeCamp, stdlib-js, Cotal-AI
                    &amp; more
                  </div>
                </div>
                <span className={styles.moreBarCta}>
                  PR Ledger <ArrowRight size={13} />
                </span>
              </Link>
            </div>
          </div>
        </section>

        <SectionInterlude
          leftLabel="01.C → 01.D"
          jpLabel="連絡先へ"
          rightLabel="CONTACT"
        />

        {/* ================= CONTACT DIRECTORY (LEFT-ALIGNED) ================= */}
        <section id="contact" className={styles.section}>
          <div className={styles.sectionRule}>
            <div className={styles.sectionHeadingGroup}>
              <span className={styles.chapterTag}>01.D</span>
              <h2 className={styles.sectionTitle}>Contact</h2>
              <span className={styles.jpLabel}>連絡先</span>
            </div>
            <span className={styles.sectionCount}>Directory</span>
          </div>

          <div className={styles.railLayout}>
            <div className={styles.gutterStamp} aria-hidden="true">
              <span>DIR // 05</span>
              <span className={styles.gutterJp}>お問合</span>
            </div>

            <div className={styles.railContent}>
              <ContactPanel />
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
        <span className={styles.footerJp}>概要 · PROFILE DOSSIER</span>
      </footer>
    </div>
  );
}
