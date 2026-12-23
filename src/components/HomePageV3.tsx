import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Cpu,
  Download,
  GitMerge,
  Globe,
  Server,
  Terminal,
} from "lucide-react";
import {
  CURRENT_WORK,
  EDUCATION_ENTRIES,
  EXPERTISE_GROUPS,
  FEATURED_PRS,
  FLAGSHIP_PROJECTS,
  OPEN_SOURCE_PRS,
  PROJECTS,
  RESUME,
  SITE,
} from "@/data/portfolio";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { ProjectVisual } from "./ProjectVisual";
import { CopyEmailButton } from "./CopyEmailButton";
import { EngineeringInLayers } from "./EngineeringInLayers";
import styles from "./HomePageV3.module.css";

const EXPERTISE_ICONS = [Code2, Globe, Server, Cpu, Terminal];

const INTERESTS = [
  "Browser execution runtimes",
  "Event-driven backends",
  "Local-first AI tooling",
  "Native macOS software",
];

const WORK_STATUS = ["ACTIVE", "EXPLORING", "ACTIVE"];

export function HomePageV3() {
  const [primaryProject, secondProject, thirdProject, fourthProject] =
    FLAGSHIP_PROJECTS;
  const [spotlightPr, ...otherFeaturedPrs] = FEATURED_PRS;
  const documentedCount = String(PROJECTS.length).padStart(2, "0");
  const mergedPrCount = String(OPEN_SOURCE_PRS.length).padStart(2, "0");
  const liveDeployCount = String(
    PROJECTS.filter((p) => Boolean(p.liveUrl)).length
  ).padStart(2, "0");

  return (
    <>
      <SiteHeader />

      <main id="main-content" className={styles.main}>
        {/* ================= 00 / HERO ================= */}
        <section
          className={`${styles.hero} reveal`}
          aria-labelledby="hero-title"
        >
          <div className={styles.heroLeft}>
            <div className={styles.eyebrow}>
              <span className={styles.eyebrowDot} aria-hidden="true" />
              <span>
                Bangalore, India · Building AlgoLab &amp; open-source tooling
              </span>
            </div>

            <div className={styles.identityLine}>
              <span className={styles.heroName}>{SITE.fullName}</span>
              <span className={styles.identityRule} aria-hidden="true" />
              <span className={styles.identityRole}>CS · AI &amp; ML</span>
            </div>

            <h1 id="hero-title" className={styles.headline}>
              Software that makes complex systems clear.
            </h1>

            <p className={styles.lead}>
              Computer science student and software developer building browser
              execution runtimes, event-driven backends, local-first AI tools,
              and native macOS software.
            </p>

            <div className={styles.actions}>
              <div className={styles.primaryActions}>
                <a href="#work" className={styles.primaryBtn}>
                  View selected work
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
                <a
                  href={RESUME.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.secondaryBtn}
                >
                  View résumé
                  <ArrowUpRight size={15} aria-hidden="true" />
                  <span className="srOnly"> (opens PDF in new tab)</span>
                </a>
              </div>

              <div className={styles.inlineLinks}>
                <a
                  href={SITE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.inlineLink}
                >
                  GitHub
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                <a
                  href={SITE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.inlineLink}
                >
                  LinkedIn
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                <a href={`mailto:${SITE.email}`} className={styles.inlineLink}>
                  Email
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                <a
                  href={RESUME.url}
                  download={RESUME.downloadFilename}
                  className={styles.inlineLink}
                >
                  Download résumé
                  <Download size={13} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className={styles.heroRight}>
            <EngineeringInLayers />
          </div>
        </section>

        {/* Editorial Evidence Strip — derived directly from canonical data */}
        <div className={styles.evidenceStrip} aria-label="Portfolio summary">
          <Link href="/projects" className={styles.evidenceItem}>
            <span className={styles.evidenceNum}>{documentedCount}</span>
            <span className={styles.evidenceSep} aria-hidden="true">
              —
            </span>
            <span className={styles.evidenceLabel}>Documented builds</span>
          </Link>
          <Link href="/open-source" className={styles.evidenceItem}>
            <span className={`${styles.evidenceNum} ${styles.evidenceNumAccent}`}>
              {mergedPrCount}
            </span>
            <span className={styles.evidenceSep} aria-hidden="true">
              —
            </span>
            <span className={styles.evidenceLabel}>Merged pull requests</span>
          </Link>
          <Link href="/projects" className={styles.evidenceItem}>
            <span className={styles.evidenceNum}>{liveDeployCount}</span>
            <span className={styles.evidenceSep} aria-hidden="true">
              —
            </span>
            <span className={styles.evidenceLabel}>Live deployments</span>
          </Link>
        </div>

        {/* ================= 01 / SELECTED WORK ================= */}
        <section
          id="work"
          className={styles.section}
          aria-labelledby="work-heading"
        >
          <div className={styles.chapterBar}>
            <span className={styles.chapterNum}>01</span>
            <span className={styles.chapterRule} aria-hidden="true" />
            <span className={styles.chapterTag}>SELECTED WORK</span>
          </div>

          <div className={styles.sectionHeader}>
            <div>
              <h2 id="work-heading" className={styles.sectionHeading}>
                Selected work
              </h2>
              <p className={styles.sectionSub}>
                Projects chosen for real engineering depth — browser runtimes,
                transactional systems, and GraphQL apps.
              </p>
            </div>
            <Link href="/projects" className={styles.sectionLink}>
              All 8 projects
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          {/* NO. 01 — Primary Flagship Showcase (AlgoLab) */}
          {primaryProject && (
            <article className={styles.flagship}>
              <div className={styles.flagshipMat}>
                <div className={styles.matTop}>
                  <span className={styles.matIndex}>NO. 01</span>
                  <span className={styles.matSlug}>
                    {primaryProject.repoSlug}
                  </span>
                  <span className={styles.matTag}>3 LIVE RUNTIMES</span>
                </div>
                <Link
                  href={`/projects/${primaryProject.slug}`}
                  className={styles.projectLinkWrap}
                >
                  <ProjectVisual
                    project={primaryProject}
                    size="large"
                    priority
                  />
                </Link>
              </div>

              <div className={styles.flagshipBody}>
                <div className={styles.metaRow}>
                  <span className={styles.statusPill}>
                    {primaryProject.status}
                  </span>
                  <span className={styles.metaPlain}>
                    {primaryProject.categoryLabel}
                  </span>
                  <span className={styles.metaPlain}>{primaryProject.year}</span>
                </div>

                <Link
                  href={`/projects/${primaryProject.slug}`}
                  className={styles.projectLinkWrap}
                >
                  <h3 className={styles.flagshipTitle}>
                    {primaryProject.name}
                  </h3>
                </Link>

                <p className={styles.projectTagline}>
                  {primaryProject.tagline}
                </p>

                <p className={styles.projectChallenge}>
                  {primaryProject.challenge}
                </p>

                <div className={styles.techRow}>
                  {primaryProject.stack.slice(0, 6).map((tech) => (
                    <span key={tech} className={styles.techChip}>
                      {tech}
                    </span>
                  ))}
                </div>

                <div className={styles.projectActions}>
                  <Link
                    href={`/projects/${primaryProject.slug}`}
                    className={styles.actionPrimary}
                  >
                    Read case study
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                  {primaryProject.liveUrl && (
                    <a
                      href={primaryProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.actionSecondary}
                    >
                      Live demo
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  )}
                  <a
                    href={primaryProject.githubUrl}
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

          {/* NO. 02 & NO. 03 — Project-specific tonal surfaces */}
          <div className={styles.workGrid}>
            {[secondProject, thirdProject].filter(Boolean).map((project, idx) => {
              const isDarkMat = project.slug === "aniview";
              const matClass =
                project.slug === "aniview"
                  ? styles.cardMatAniView
                  : project.slug === "shelf-sync"
                    ? styles.cardMatShelfSync
                    : styles.cardMatNextBench;
              return (
                <article key={project.slug} className={styles.workCard}>
                  <div className={`${styles.cardMat} ${matClass}`}>
                    <div
                      className={
                        isDarkMat ? styles.matTop : styles.matTopLight
                      }
                    >
                      <span
                        className={
                          isDarkMat ? styles.matIndex : styles.matIndexLight
                        }
                      >
                        NO. 0{idx + 2}
                      </span>
                      <span
                        className={
                          isDarkMat ? styles.matSlug : styles.matSlugLight
                        }
                      >
                        {project.repoSlug}
                      </span>
                    </div>

                    <Link
                      href={`/projects/${project.slug}`}
                      className={styles.projectLinkWrap}
                    >
                      <ProjectVisual project={project} size="card" />
                    </Link>
                  </div>

                  <div className={styles.workCardBody}>
                    <div className={styles.metaRow}>
                      <span className={styles.statusText}>
                        {project.status}
                      </span>
                      <span className={styles.metaSep}>·</span>
                      <span className={styles.metaPlain}>{project.role}</span>
                      <span className={styles.metaSep}>·</span>
                      <span className={styles.metaPlain}>{project.year}</span>
                    </div>

                    <Link
                      href={`/projects/${project.slug}`}
                      className={styles.projectLinkWrap}
                    >
                      <h3 className={styles.workCardTitle}>{project.name}</h3>
                    </Link>

                    <p className={styles.workCardDesc}>{project.tagline}</p>

                    <div className={styles.techRow}>
                      {project.stack.slice(0, 5).map((tech) => (
                        <span key={tech} className={styles.techChip}>
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className={styles.projectActions}>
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

          {/* NO. 04 — Wide showcase (Shelf-Sync) */}
          {fourthProject && (
            <article className={styles.compactFeature}>
              <Link
                href={`/projects/${fourthProject.slug}`}
                className={`${styles.compactMat} ${
                  fourthProject.slug === "shelf-sync"
                    ? styles.cardMatShelfSync
                    : ""
                }`}
              >
                <ProjectVisual project={fourthProject} size="card" />
              </Link>

              <div className={styles.compactBody}>
                <div className={styles.metaRow}>
                  <span className={styles.matIndexInline}>NO. 04</span>
                  <span className={styles.statusPill}>
                    {fourthProject.status}
                  </span>
                  <span className={styles.metaPlain}>
                    {fourthProject.categoryLabel}
                  </span>
                  {fourthProject.recognition && (
                    <>
                      <span className={styles.metaSep}>·</span>
                      <span className={styles.metaPlain}>
                        {fourthProject.recognition}
                      </span>
                    </>
                  )}
                  <span className={styles.metaSep}>·</span>
                  <span className={styles.metaPlain}>{fourthProject.year}</span>
                </div>

                <Link
                  href={`/projects/${fourthProject.slug}`}
                  className={styles.projectLinkWrap}
                >
                  <h3 className={styles.compactTitle}>{fourthProject.name}</h3>
                </Link>

                <p className={styles.workCardDesc}>{fourthProject.tagline}</p>

                {fourthProject.slug === "shelf-sync" && (
                  <div
                    className={styles.archStrip}
                    aria-label="Shelf-Sync event-driven inventory pipeline"
                  >
                    {fourthProject.architectureFlow.map((step, sIdx) => (
                      <span key={step.label} className={styles.archPill}>
                        {sIdx > 0 && (
                          <span
                            className={styles.archArrow}
                            aria-hidden="true"
                          >
                            →
                          </span>
                        )}
                        <span>{step.label}</span>
                      </span>
                    ))}
                  </div>
                )}

                <div className={styles.compactFooter}>
                  <div className={styles.techRow}>
                    {fourthProject.stack.slice(0, 4).map((tech) => (
                      <span key={tech} className={styles.techChip}>
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className={styles.projectActions}>
                    <Link
                      href={`/projects/${fourthProject.slug}`}
                      className={styles.actionPrimary}
                    >
                      Case study
                      <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                    {fourthProject.liveUrl && (
                      <a
                        href={fourthProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.actionSecondary}
                      >
                        Live
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </a>
                    )}
                    <a
                      href={fourthProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.actionSecondary}
                    >
                      Source
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </article>
          )}
        </section>

        {/* ================= 02 / ABOUT ================= */}
        <section
          id="about"
          className={styles.section}
          aria-labelledby="about-heading"
        >
          <div className={styles.chapterBar}>
            <span className={styles.chapterNum}>02</span>
            <span className={styles.chapterRule} aria-hidden="true" />
            <span className={styles.chapterTag}>ABOUT &amp; PROFILE</span>
          </div>

          <div className={styles.sectionHeader}>
            <h2 id="about-heading" className={styles.sectionHeading}>
              About
            </h2>
            <Link href="/about" className={styles.sectionLink}>
              Full profile
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className={styles.aboutGrid}>
            <div className={styles.aboutLeadCol}>
              <p className={styles.aboutPull}>
                I enjoy software where the engineering underneath is as
                considered as the interface in front of you.
              </p>
              <p className={styles.aboutCopy}>
                I&apos;m a computer science undergraduate at{" "}
                <strong>Newton School of Technology × S-VYASA University</strong>{" "}
                in Bangalore, focused on running real language runtimes inside
                browser workers, designing local-first CLI tools, and
                contributing precise fixes to public open-source repositories.
              </p>
              <p className={styles.aboutCopy}>
                I learn fastest by shipping complete systems, reading upstream
                source code, and documenting trade-offs honestly.
              </p>

              <div className={styles.interestBlock}>
                <span className={styles.interestLabel}>
                  Engineering interests
                </span>
                <div className={styles.interestRow}>
                  {INTERESTS.map((topic) => (
                    <span key={topic} className={styles.interestTag}>
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className={styles.eduPanel}>
              <div className={styles.eduPanelHeader}>
                <span>Education &amp; affiliation</span>
                <span className={styles.eduMeta}>{SITE.location}</span>
              </div>

              {EDUCATION_ENTRIES.map((entry) => (
                <div key={entry.id} className={styles.eduRow}>
                  <div className={styles.eduTop}>
                    <span className={styles.eduSchool}>
                      {entry.institution}
                    </span>
                    <span
                      className={
                        entry.status === "Current"
                          ? styles.eduBadgeCurrent
                          : styles.eduBadgeDone
                      }
                    >
                      {entry.status}
                    </span>
                  </div>
                  <div className={styles.eduDegree}>{entry.degree}</div>
                  <div className={styles.eduPeriod}>{entry.period}</div>
                </div>
              ))}

              <div className={styles.eduRow}>
                <div className={styles.eduTop}>
                  <span className={styles.eduSchool}>Collaborations</span>
                </div>
                <div className={styles.eduDegree}>
                  {SITE.orgs.map((o) => `@${o}`).join(" · ")}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= 03 / OPEN SOURCE ================= */}
        <section
          id="open-source"
          className={styles.section}
          aria-labelledby="oss-heading"
        >
          <div className={styles.chapterBar}>
            <span className={styles.chapterNum}>03</span>
            <span className={styles.chapterRule} aria-hidden="true" />
            <span className={styles.chapterTag}>OPEN SOURCE</span>
          </div>

          <div className={styles.sectionHeader}>
            <div>
              <h2 id="oss-heading" className={styles.sectionHeading}>
                Open source
              </h2>
              <p className={styles.sectionSub}>
                Verified merged pull requests focused on CLI correctness,
                validation, linting, and developer documentation.
              </p>
            </div>
            <Link href="/open-source" className={styles.sectionLink}>
              All 14 merged PRs
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          {/* Highlighted verified contribution */}
          {spotlightPr && (
            <a
              href={spotlightPr.url}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.prSpotlight}
            >
              <div className={styles.prSpotlightTop}>
                <div className={styles.prSpotlightMeta}>
                  <span className={styles.prMergedBadge}>
                    <GitMerge size={12} aria-hidden="true" />
                    Merged
                  </span>
                  <span className={styles.prRepoHighlight}>
                    {spotlightPr.repo}
                  </span>
                  <span className={styles.prNumber}>
                    #{spotlightPr.prNumber}
                  </span>
                  <span className={styles.metaPlain}>
                    · Featured contribution
                  </span>
                </div>
                <ArrowUpRight
                  size={17}
                  className={styles.prArrow}
                  aria-hidden="true"
                />
              </div>

              <div className={styles.prSpotlightTitle}>{spotlightPr.title}</div>

              <div className={styles.prSpotlightGrid}>
                <div>
                  <div className={styles.prSubLabel}>Issue</div>
                  <p className={styles.prSubText}>{spotlightPr.problem}</p>
                </div>
                <div>
                  <div className={styles.prSubLabel}>Outcome</div>
                  <p className={styles.prSubText}>{spotlightPr.outcome}</p>
                </div>
              </div>
            </a>
          )}

          {/* Remaining high-signal PR ledger */}
          <div className={styles.prList}>
            {otherFeaturedPrs.map((pr) => (
              <a
                key={pr.id}
                href={pr.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.prRow}
              >
                <div className={styles.prRepoBlock}>
                  <div className={styles.prRepo}>{pr.repo}</div>
                  <div className={styles.prMetaLine}>
                    <span className={styles.prMergedSmall}>
                      <GitMerge size={11} aria-hidden="true" />
                      Merged
                    </span>
                    <span className={styles.prNumber}>#{pr.prNumber}</span>
                  </div>
                </div>

                <div>
                  <div className={styles.prTitle}>{pr.title}</div>
                  <div className={styles.prOutcome}>{pr.outcome}</div>
                </div>

                <div className={styles.prRight}>
                  <span className={styles.prTag}>{pr.impactTag}</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* ================= 04 / TECHNICAL FOCUS ================= */}
        <section
          id="expertise"
          className={styles.section}
          aria-labelledby="expertise-heading"
        >
          <div className={styles.chapterBar}>
            <span className={styles.chapterNum}>04</span>
            <span className={styles.chapterRule} aria-hidden="true" />
            <span className={styles.chapterTag}>TECHNICAL FOCUS</span>
          </div>

          <div className={styles.sectionHeader}>
            <div>
              <h2 id="expertise-heading" className={styles.sectionHeading}>
                Technical focus
              </h2>
              <p className={styles.sectionSub}>
                Tools and runtimes paired directly with shipped projects and
                public repositories.
              </p>
            </div>
          </div>

          <div className={styles.expertiseGrid}>
            {EXPERTISE_GROUPS.map((group, idx) => {
              const Icon = EXPERTISE_ICONS[idx % EXPERTISE_ICONS.length];
              return (
                <div key={group.title} className={styles.expertiseCard}>
                  <div className={styles.expertiseTop}>
                    <span className={styles.expertiseIcon} aria-hidden="true">
                      <Icon size={16} />
                    </span>
                    <span className={styles.expertiseIdx}>0{idx + 1}</span>
                  </div>

                  <h3 className={styles.expertiseTitle}>{group.title}</h3>
                  <p className={styles.expertiseSummary}>{group.summary}</p>

                  <div className={styles.expertiseChips}>
                    {group.items.map((item) => (
                      <span key={item} className={styles.expertiseChip}>
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className={styles.expertiseEvidence}>
                    <span className={styles.evidenceLabel}>Verified in</span>
                    <div className={styles.evidenceLinks}>
                      {group.evidence.map((ref) => (
                        <Link
                          key={ref.slug}
                          href={`/projects/${ref.slug}`}
                          className={styles.evidenceLink}
                        >
                          {ref.label} →
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ================= 05 / CURRENT WORK (DEV LOG) ================= */}
        <section
          className={styles.section}
          aria-labelledby="current-heading"
        >
          <div className={styles.chapterBar}>
            <span className={styles.chapterNum}>05</span>
            <span className={styles.chapterRule} aria-hidden="true" />
            <span className={styles.chapterTag}>ACTIVE TRACKS · UPDATED DEC 2026</span>
          </div>

          <div className={styles.sectionHeader}>
            <div>
              <h2 id="current-heading" className={styles.sectionHeading}>
                Current work
              </h2>
              <p className={styles.sectionSub}>
                Ongoing engineering tracks without fabricated timelines or
                placeholder percentages.
              </p>
            </div>
          </div>

          <div className={styles.devLog}>
            {CURRENT_WORK.map((item, idx) => {
              const status = WORK_STATUS[idx] ?? "ACTIVE";
              return (
                <div key={item.title} className={styles.devLogRow}>
                  <div className={styles.devLogStatusCol}>
                    <span className={styles.devLogNum}>0{idx + 1}</span>
                    <span
                      className={
                        status === "ACTIVE"
                          ? styles.devLogBadgeActive
                          : styles.devLogBadgeExplore
                      }
                    >
                      <span className={styles.statusDotSmall} aria-hidden="true" />
                      {status}
                    </span>
                  </div>

                  <div className={styles.devLogBody}>
                    <h3 className={styles.devLogTitle}>{item.title}</h3>
                    <p className={styles.devLogNote}>{item.note}</p>
                  </div>

                  <div className={styles.devLogAction}>
                    {item.href && item.linkLabel ? (
                      <Link href={item.href} className={styles.currentLink}>
                        {item.linkLabel}
                        <ArrowRight size={14} aria-hidden="true" />
                      </Link>
                    ) : (
                      <span className={styles.devLogTag}>R&amp;D note</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ================= 06 / CONTACT (INVERTED INK BAND) ================= */}
        <section
          id="contact"
          className={styles.contactSection}
          aria-labelledby="contact-heading"
        >
          <div className={styles.contactCard}>
            <div className={styles.contactTopBar}>
              <span className={styles.contactChapter}>06 · CONTACT</span>
              <span className={styles.contactLoc}>{SITE.location}</span>
            </div>

            <div className={styles.contactGrid}>
              <div>
                <h2 id="contact-heading" className={styles.contactHeadline}>
                  Let&apos;s build something worth shipping.
                </h2>
                <p className={styles.contactLead}>
                  Open to collaborating on ambitious software projects,
                  open-source contributions, hackathons, and engineering
                  conversations.
                </p>

                <div className={styles.contactActions}>
                  <a
                    href={`mailto:${SITE.email}`}
                    className={styles.contactPrimaryBtn}
                  >
                    Email Mehul
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                  <CopyEmailButton
                    email={SITE.email}
                    className={styles.contactCopyBtn}
                    label={SITE.email}
                  />
                </div>

                <div className={styles.contactLinks}>
                  <a
                    href={SITE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.contactInlineLink}
                  >
                    GitHub
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                  <a
                    href={SITE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.contactInlineLink}
                  >
                    LinkedIn
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                  <a
                    href={SITE.xUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.contactInlineLink}
                  >
                    X
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className={styles.contactSealWrap} aria-hidden="true">
                <div className={styles.contactSeal}>銘</div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
