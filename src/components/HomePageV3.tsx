import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  CURRENT_WORK,
  EDUCATION_ENTRIES,
  EXPERTISE_GROUPS,
  FEATURED_PRS,
  FLAGSHIP_PROJECTS,
  SITE,
} from "@/data/portfolio";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { ProjectVisual } from "./ProjectVisual";
import { CopyEmailButton } from "./CopyEmailButton";
import styles from "./HomePageV3.module.css";

export function HomePageV3() {
  const [primaryProject, secondProject, thirdProject, fourthProject] =
    FLAGSHIP_PROJECTS;

  return (
    <>
      <SiteHeader />

      <main id="main-content" className={styles.main}>
        {/* ================= HERO ================= */}
        <section className={`${styles.hero} reveal`} aria-labelledby="hero-title">
          <div className={styles.eyebrow}>
            <span className={styles.eyebrowDot} aria-hidden="true" />
            <span>
              Bangalore, India · Currently building AlgoLab &amp; open-source
              tools
            </span>
          </div>

          <p className={styles.heroName}>{SITE.name}</p>

          <h1 id="hero-title" className={styles.headline}>
            Software that makes complex systems clear.
          </h1>

          <p className={styles.lead}>
            Computer science student and software developer building browser
            execution runtimes, event-driven backends, local-first AI tools, and
            native macOS software.
          </p>

          <div className={styles.actions}>
            <a href="#work" className={styles.primaryBtn}>
              View selected work
              <ArrowRight size={16} aria-hidden="true" />
            </a>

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
            </div>
          </div>
        </section>

        {/* ================= SELECTED WORK ================= */}
        <section
          id="work"
          className={styles.section}
          aria-labelledby="work-heading"
        >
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

          {/* Primary Flagship Project */}
          {primaryProject && (
            <article className={styles.flagship}>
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

              <div>
                <div className={styles.flagshipMeta}>
                  <span className={styles.statusText}>
                    {primaryProject.status}
                  </span>
                  <span>·</span>
                  <span>{primaryProject.categoryLabel}</span>
                  <span>·</span>
                  <span>{primaryProject.year}</span>
                </div>

                <Link
                  href={`/projects/${primaryProject.slug}`}
                  className={styles.projectLinkWrap}
                >
                  <h3 className={styles.projectTitle}>{primaryProject.name}</h3>
                </Link>

                <p className={styles.projectTagline}>
                  {primaryProject.tagline}
                </p>

                <p className={styles.projectChallenge}>
                  {primaryProject.challenge}
                </p>

                <div className={styles.projectStack}>
                  {primaryProject.stack.slice(0, 6).join(" · ")}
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

          {/* Secondary Asymmetric Showcase */}
          <div className={styles.workGrid}>
            {[secondProject, thirdProject].filter(Boolean).map((project) => (
              <article key={project.slug} className={styles.workCard}>
                <Link
                  href={`/projects/${project.slug}`}
                  className={styles.projectLinkWrap}
                >
                  <ProjectVisual project={project} size="card" />
                </Link>

                <div className={styles.workCardBody}>
                  <div className={styles.flagshipMeta}>
                    <span className={styles.statusText}>{project.status}</span>
                    <span>·</span>
                    <span>{project.year}</span>
                  </div>

                  <Link
                    href={`/projects/${project.slug}`}
                    className={styles.projectLinkWrap}
                  >
                    <h3 className={styles.workCardTitle}>{project.name}</h3>
                  </Link>

                  <p className={styles.workCardDesc}>{project.tagline}</p>

                  <div className={styles.projectStack}>
                    {project.stack.slice(0, 5).join(" · ")}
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
            ))}
          </div>

          {/* Fourth Featured Project Row */}
          {fourthProject && (
            <Link
              href={`/projects/${fourthProject.slug}`}
              className={styles.moreWorkRow}
            >
              <span className={styles.moreWorkName}>{fourthProject.name}</span>
              <span className={styles.moreWorkSummary}>
                {fourthProject.tagline}
              </span>
              <span className={styles.moreWorkMeta}>
                {fourthProject.stack.slice(0, 3).join(" · ")} →
              </span>
            </Link>
          )}
        </section>

        {/* ================= ABOUT ================= */}
        <section
          id="about"
          className={styles.section}
          aria-labelledby="about-heading"
        >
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
            <div>
              <p className={styles.aboutCopy}>
                I&apos;m a computer science undergraduate at{" "}
                <strong>Newton School of Technology</strong> in Bangalore. I
                enjoy building software where the engineering underneath is as
                thoughtful as the interface in front of you — from running real
                Python and Java inside browser workers to designing local-first
                CLI tools.
              </p>
              <p className={styles.aboutCopy}>
                I learn best by shipping real code and reading open-source
                repositories. Most of my time goes toward developer tooling,
                backend consistency patterns, interactive learning environments,
                and native macOS craft.
              </p>
            </div>

            <div className={styles.aboutFacts}>
              <div className={styles.factRow}>
                <span className={styles.factLabel}>Education</span>
                <span className={styles.factValue}>
                  {EDUCATION_ENTRIES[0].institution}
                </span>
                <span className={styles.factLabel}>
                  {EDUCATION_ENTRIES[0].degree} · {EDUCATION_ENTRIES[0].period}
                </span>
              </div>
              <div className={styles.factRow}>
                <span className={styles.factLabel}>Location</span>
                <span className={styles.factValue}>{SITE.location}</span>
              </div>
              <div className={styles.factRow}>
                <span className={styles.factLabel}>Collaborations</span>
                <span className={styles.factValue}>
                  {SITE.orgs.map((o) => `@${o}`).join(" · ")}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ================= OPEN SOURCE ================= */}
        <section
          id="open-source"
          className={styles.section}
          aria-labelledby="oss-heading"
        >
          <div className={styles.sectionHeader}>
            <div>
              <h2 id="oss-heading" className={styles.sectionHeading}>
                Open source
              </h2>
              <p className={styles.sectionSub}>
                Selected merged pull requests focused on CLI correctness,
                validation, linting, and developer documentation.
              </p>
            </div>
            <Link href="/open-source" className={styles.sectionLink}>
              All 14 merged PRs
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className={styles.prList}>
            {FEATURED_PRS.map((pr) => (
              <a
                key={pr.id}
                href={pr.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.prRow}
              >
                <div className={styles.prRepoBlock}>
                  <div className={styles.prRepo}>{pr.repo}</div>
                  <div className={styles.prNumber}>
                    #{pr.prNumber} · {pr.status}
                  </div>
                </div>

                <div>
                  <div className={styles.prTitle}>{pr.title}</div>
                  <div className={styles.prOutcome}>{pr.outcome}</div>
                </div>

                <div className={styles.prRight}>
                  <span>{pr.impactTag}</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* ================= TECHNICAL EXPERTISE ================= */}
        <section
          id="expertise"
          className={styles.section}
          aria-labelledby="expertise-heading"
        >
          <div className={styles.sectionHeader}>
            <div>
              <h2 id="expertise-heading" className={styles.sectionHeading}>
                Technical focus
              </h2>
              <p className={styles.sectionSub}>
                Tools and runtimes backed by shipped projects and repositories.
              </p>
            </div>
          </div>

          <div className={styles.expertiseGrid}>
            {EXPERTISE_GROUPS.map((group) => (
              <div key={group.title} className={styles.expertiseCol}>
                <h3 className={styles.expertiseTitle}>{group.title}</h3>
                <p className={styles.expertiseSummary}>{group.summary}</p>
                <div className={styles.expertiseItems}>
                  {group.items.join(" · ")}
                </div>
                <div className={styles.expertiseEvidence}>
                  <span>Used in:</span>
                  {group.evidence.map((ref) => (
                    <Link
                      key={ref.slug}
                      href={`/projects/${ref.slug}`}
                      className={styles.evidenceLink}
                    >
                      {ref.label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ================= CURRENT WORK ================= */}
        <section
          className={styles.section}
          aria-labelledby="current-heading"
        >
          <div className={styles.sectionHeader}>
            <h2 id="current-heading" className={styles.sectionHeading}>
              Current work
            </h2>
          </div>

          <div className={styles.currentGrid}>
            {CURRENT_WORK.map((item) => (
              <div key={item.title} className={styles.currentItem}>
                <h3 className={styles.currentTitle}>{item.title}</h3>
                <p className={styles.currentNote}>{item.note}</p>
                {item.href && item.linkLabel && (
                  <Link href={item.href} className={styles.currentLink}>
                    {item.linkLabel}
                    <ArrowRight size={13} aria-hidden="true" />
                  </Link>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* ================= CONTACT ================= */}
        <section
          id="contact"
          className={`${styles.section} ${styles.sectionLast}`}
          aria-labelledby="contact-heading"
        >
          <h2 id="contact-heading" className={styles.contactHeadline}>
            Let&apos;s build something worth shipping.
          </h2>
          <p className={styles.contactLead}>
            Open to collaborating on ambitious software projects, open-source
            contributions, hackathons, and engineering conversations.
          </p>

          <div className={styles.contactActions}>
            <a href={`mailto:${SITE.email}`} className={styles.primaryBtn}>
              Email Mehul
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <CopyEmailButton
              email={SITE.email}
              className={styles.copyBtn}
              label={SITE.email}
            />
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
              <a
                href={SITE.xUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.inlineLink}
              >
                X
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
