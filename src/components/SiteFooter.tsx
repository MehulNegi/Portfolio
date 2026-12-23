import Link from "next/link";
import { CommandPalette } from "./CommandPalette";
import { RESUME, SITE } from "@/data/portfolio";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.colophon}>
        <div className={styles.identity}>
          <span className={styles.stamp} aria-hidden="true">
            銘
          </span>
          <div>
            <div className={styles.name}>{SITE.name}</div>
            <div className={styles.edition}>
              Editorial Engineering · Paper &amp; Ink · Bangalore, India
            </div>
          </div>
        </div>

        <nav className={styles.navLinks} aria-label="Footer">
          <Link href="/projects" className={styles.link}>
            01 Work
          </Link>
          <Link href="/about" className={styles.link}>
            02 About
          </Link>
          <Link href="/open-source" className={styles.link}>
            03 Open Source
          </Link>
          <a
            href={RESUME.url}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
          >
            {RESUME.label}
            <span className="srOnly"> (opens PDF in new tab)</span>
          </a>
          <a
            href={SITE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
          >
            GitHub
          </a>
          <a
            href={SITE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
          >
            LinkedIn
          </a>
        </nav>

        <div className={styles.right}>
          <CommandPalette />
        </div>
      </div>

      <div className={styles.bottomBar}>
        <span>© 2026 {SITE.fullName}. Verified builds &amp; public source.</span>
        <span className={styles.metaEnd}>
          <span>V3.5</span>
          <span aria-hidden="true">·</span>
          <span className={styles.colophonMark} aria-hidden="true">
            完
          </span>
        </span>
      </div>
    </footer>
  );
}
