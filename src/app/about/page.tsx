import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import {
  EDUCATION_ENTRIES,
  EXPLORING_TOPICS,
  SITE,
} from "@/data/portfolio";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import styles from "@/components/InnerPage.module.css";

export const metadata: Metadata = {
  title: "About",
  description:
    "Background, education, engineering approach, and contact details for Mehul Negi — CS undergraduate in Bangalore, India.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <SiteHeader />

      <main id="main-content" className={styles.main}>
        <Link href="/" className={styles.backLink}>
          <ArrowLeft size={14} aria-hidden="true" />
          Back home
        </Link>

        <header className={styles.pageHeader}>
          <h1 className={styles.pageTitle}>Mehul Negi</h1>
          <p className={styles.pageLead}>
            Computer science undergraduate at Newton School of Technology in
            Bangalore, India. I build practical software across browser
            execution runtimes, backend systems, local-first AI tools, and
            native macOS apps.
          </p>
        </header>

        <article className={styles.csBody}>
          <section className={styles.csRow}>
            <h2 className={styles.csHeading}>Background</h2>
            <div>
              <p className={styles.csProse}>
                I got drawn into engineering by wanting to understand how tools
                actually work beneath the interface — running real Python and
                Java code inside Web Workers instead of faking animations, using
                a PostgreSQL transactional outbox instead of hoping dual writes
                stay in sync, and inspecting raw LLM SSE streams with zero
                frameworks.
              </p>
              <p className={styles.csProse} style={{ marginTop: 14 }}>
                I collaborate in public through GitHub across @sonamii,
                @NST-DEVFORGE, and @Cotal-AI, and I value clean, accurate
                upstream fixes as much as greenfield projects.
              </p>
            </div>
          </section>

          <section className={styles.csRow}>
            <h2 className={styles.csHeading}>Education</h2>
            <ul className={styles.csList}>
              {EDUCATION_ENTRIES.map((edu) => (
                <li key={edu.id} className={styles.csListItem}>
                  <strong style={{ color: "var(--text)" }}>
                    {edu.institution}
                  </strong>{" "}
                  — {edu.degree} ({edu.period})
                  {edu.note ? ` · ${edu.note}` : ""}
                </li>
              ))}
            </ul>
          </section>

          <section className={styles.csRow}>
            <h2 className={styles.csHeading}>Currently exploring</h2>
            <ul className={styles.csList}>
              {EXPLORING_TOPICS.map((topic) => (
                <li key={topic} className={styles.csListItem}>
                  {topic}
                </li>
              ))}
            </ul>
          </section>

          <section className={styles.csRow}>
            <h2 className={styles.csHeading}>Outside code</h2>
            <p className={styles.csProse}>
              When I&apos;m away from the editor, I spend time watching anime,
              playing video games, and refining personal tools around them.
            </p>
          </section>

          <section id="contact" className={styles.csRow}>
            <h2 className={styles.csHeading}>Contact</h2>
            <div>
              <p className={styles.csProse}>
                Feel free to reach out for collaborations, open-source work,
                hackathons, or software engineering conversations.
              </p>
              <div className={styles.btnRow}>
                <a href={`mailto:${SITE.email}`} className={styles.primaryBtn}>
                  Email Mehul
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
                <CopyEmailButton
                  email={SITE.email}
                  className={styles.secondaryBtn}
                  label={SITE.email}
                />
                <a
                  href={SITE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.secondaryBtn}
                >
                  GitHub
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                <a
                  href={SITE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.secondaryBtn}
                >
                  LinkedIn
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            </div>
          </section>
        </article>
      </main>

      <SiteFooter />
    </>
  );
}
