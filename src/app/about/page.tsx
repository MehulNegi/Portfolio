import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Download } from "lucide-react";
import {
  ACHIEVEMENTS,
  BEYOND_CODING,
  EDUCATION_ENTRIES,
  RESUME,
  SITE,
} from "@/data/portfolio";
import { SiteHeader } from "@/components/SiteHeader";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import styles from "@/components/EditorialPages.module.css";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Mehul Pundir Negi — computer science undergraduate at Newton School of Technology × S-VYASA University in Bangalore, India.",
  alternates: { canonical: "/about" },
};

const INTERESTS_LEARNING = [
  {
    title: "Full-stack Development",
    description:
      "Learning how frontend and backend technologies work together to create complete web applications.",
  },
  {
    title: "Artificial Intelligence",
    description:
      "Exploring AI models, developer tools, and practical applications of artificial intelligence.",
  },
  {
    title: "Data Structures & Algorithms",
    description:
      "Strengthening programming fundamentals, problem-solving skills, and algorithmic thinking.",
  },
  {
    title: "Open-source Software",
    description:
      "Learning from existing projects and contributing to public repositories where possible.",
  },
  {
    title: "Native macOS Development",
    description: "Experimenting with applications and tools for macOS.",
  },
  {
    title: "UI/UX Design",
    description:
      "Exploring intuitive interfaces, visual design, and better user experiences.",
  },
];

export default function AboutPage() {
  const visibleBeyond = BEYOND_CODING.filter((item) => item.enabled);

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
            <span className={styles.chapterNum}>02</span>
            <span className={styles.chapterLine} aria-hidden="true" />
            <span className={styles.chapterLabel}>ABOUT</span>
          </div>
        </div>

        {/* 1. Introduction + Simplified Profile Record */}
        <header className={styles.heroHeader} aria-labelledby="about-name">
          <div className={styles.aboutHeroGrid}>
            <div>
              <h1 id="about-name" className={styles.pageTitle}>
                {SITE.fullName}
              </h1>
              <p className={styles.pageLead}>
                Hi, I&apos;m Mehul Pundir Negi, a computer science undergraduate
                pursuing a B.Tech in Computer Science (AI/ML) at Newton School
                of Technology × S-VYASA University in Bangalore, India.
              </p>
              <p className={styles.prose} style={{ marginTop: 14 }}>
                I&apos;m passionate about technology, software development, and
                exploring how ideas can be turned into useful applications.
              </p>
            </div>

            <aside className={styles.idPlate} aria-label="Profile summary">
              <div className={styles.idPlateHeader}>
                <span>PROFILE</span>
                <span className={styles.idStamp} aria-hidden="true">
                  銘
                </span>
              </div>
              <div className={styles.idRow}>
                <span className={styles.idKey}>Name</span>
                <span className={styles.idVal}>{SITE.fullName}</span>
              </div>
              <div className={styles.idRow}>
                <span className={styles.idKey}>Location</span>
                <span className={styles.idVal}>{SITE.location}</span>
              </div>
              <div className={styles.idRow}>
                <span className={styles.idKey}>Education</span>
                <span className={styles.idVal}>
                  B.Tech in Computer Science (AI/ML)
                </span>
              </div>
              <div className={styles.idRow}>
                <span className={styles.idKey}>Period</span>
                <span className={styles.idVal}>2026 – 2030 (Expected)</span>
              </div>
              <div className={styles.idRow}>
                <span className={styles.idKey}>Club</span>
                <span className={styles.idVal}>NST-DEVFORGE</span>
              </div>
              <div className={styles.idRow}>
                <span className={styles.idKey}>Résumé</span>
                <div className={styles.idResume}>
                  <span className={styles.idResumeMeta}>
                    {RESUME.fileType} · {RESUME.pages} page · {RESUME.sizeLabel}
                  </span>
                  <div className={styles.idResumeActions}>
                    <a
                      href={RESUME.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.idResumeLink}
                    >
                      View résumé
                      <ArrowUpRight size={13} aria-hidden="true" />
                      <span className="srOnly"> (opens PDF in new tab)</span>
                    </a>
                    <a
                      href={RESUME.url}
                      download={RESUME.downloadFilename}
                      className={styles.idResumeLink}
                    >
                      Download PDF
                      <Download size={12} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </header>

        {/* 2. My Journey */}
        <section className={styles.section} aria-labelledby="journey-heading">
          <div className={styles.subHeader}>
            <h2 id="journey-heading" className={styles.subHeading}>
              My Journey
            </h2>
          </div>
          <p className={styles.prose}>
            I&apos;m currently in the early stages of my journey as a developer.
            I enjoy learning through hands-on projects, experimenting with new
            technologies, and understanding how software works.
          </p>
          <p className={styles.prose}>
            I&apos;ve worked on web applications, educational tools, AI
            experiments, and hackathon projects, both independently and as part
            of a team.
          </p>
          <p className={styles.prose}>
            I use documentation, open-source resources, and AI-assisted
            development tools to explore ideas, build prototypes, and improve my
            understanding of programming.
          </p>
        </section>

        {/* 3. Interests & Learning */}
        <section className={styles.section} aria-labelledby="interests-heading">
          <div className={styles.subHeader}>
            <h2 id="interests-heading" className={styles.subHeading}>
              Interests &amp; Learning
            </h2>
          </div>
          <div className={styles.outsideGrid}>
            {INTERESTS_LEARNING.map((item) => (
              <div key={item.title} className={styles.outsideCard}>
                <h3 className={styles.outsideTitle} style={{ marginTop: 0 }}>
                  {item.title}
                </h3>
                <p className={styles.outsideBody}>{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Education & Journey (Reverse chronological) */}
        <section className={styles.section} aria-labelledby="education-heading">
          <div className={styles.subHeader}>
            <h2 id="education-heading" className={styles.subHeading}>
              Education &amp; Journey
            </h2>
          </div>

          <div className={styles.timeline}>
            {EDUCATION_ENTRIES.map((entry) => {
              const isCurrent = entry.status === "Current";
              return (
                <div key={entry.id} className={styles.timelineItem}>
                  <span
                    className={`${styles.timelineDot} ${
                      isCurrent ? styles.timelineDotAccent : ""
                    }`}
                    aria-hidden="true"
                  />
                  <div className={styles.timelinePeriod}>
                    <span>{entry.period}</span>
                    {isCurrent && (
                      <span className={styles.timelineBadge}>CURRENT</span>
                    )}
                  </div>
                  <h3 className={styles.timelineTitle}>{entry.institution}</h3>
                  <p className={styles.timelineSub}>
                    {entry.degree}
                    {entry.note ? ` · ${entry.note}` : ""}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* 5. Achievements & Leadership */}
        <section
          className={styles.section}
          aria-labelledby="achievements-heading"
        >
          <div className={styles.subHeader}>
            <h2 id="achievements-heading" className={styles.subHeading}>
              Achievements &amp; Leadership
            </h2>
          </div>

          <div className={styles.achLedger}>
            {ACHIEVEMENTS.map((item) => (
              <div key={item.id} className={styles.achRow}>
                <div className={styles.achMain}>
                  <span className={styles.achTitle}>{item.title}</span>
                  <span className={styles.achContext}>
                    {item.context}
                    {item.year ? ` · ${item.year}` : ""}
                  </span>
                </div>
                <div className={styles.achEnd}>
                  {item.projectSlug && item.projectLabel ? (
                    <Link
                      href={`/projects/${item.projectSlug}`}
                      className={styles.achLink}
                    >
                      {item.projectLabel}
                      <ArrowRight size={12} aria-hidden="true" />
                    </Link>
                  ) : (
                    <span className={styles.achYear}>{item.year}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 6. Beyond Coding */}
        <section className={styles.sectionNoBorder} aria-labelledby="beyond-heading">
          <div className={styles.subHeader}>
            <h2 id="beyond-heading" className={styles.subHeading}>
              Beyond Coding
            </h2>
          </div>

          <div className={styles.distinctionGrid}>
            {visibleBeyond.map((item) => (
              <div key={item.id} className={styles.outsideCard}>
                <h3 className={styles.outsideTitle} style={{ marginTop: 0 }}>
                  {item.title}
                </h3>
                <p className={styles.outsideBody}>{item.description}</p>
                {item.href && item.linkLabel && (
                  <Link href={item.href} className={styles.outsideLink}>
                    {item.linkLabel}
                    <ArrowRight size={12} aria-hidden="true" />
                  </Link>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* 7. Contact */}
        <section
          id="contact"
          className={styles.closingBand}
          aria-labelledby="about-contact-heading"
        >
          <div className={styles.closingRow}>
            <div>
              <h2 id="about-contact-heading" className={styles.closingTitle}>
                Let&apos;s connect.
              </h2>
              <p className={styles.closingText}>
                I&apos;m open to learning opportunities, internships, student
                collaborations, hackathons, open-source contributions, and
                conversations about technology.
              </p>
              <div className={styles.closingLinks}>
                <a
                  href={SITE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.closingInlineLink}
                >
                  GitHub
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                <a
                  href={SITE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.closingInlineLink}
                >
                  LinkedIn
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                <a
                  href={SITE.xUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.closingInlineLink}
                >
                  X
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className={styles.closingActions}>
              <a
                href={`mailto:${SITE.email}`}
                className={styles.closingPrimaryBtn}
              >
                Email Mehul
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <CopyEmailButton
                email={SITE.email}
                className={styles.closingSecondaryBtn}
                label={SITE.email}
              />
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
