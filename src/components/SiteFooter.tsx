import Link from "next/link";
import { CommandPalette } from "./CommandPalette";
import { SITE } from "@/data/portfolio";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.left}>
        <span className={styles.copyright}>© 2026 {SITE.name}</span>
        <nav className={styles.navLinks} aria-label="Footer">
          <Link href="/projects" className={styles.link}>
            Work
          </Link>
          <Link href="/about" className={styles.link}>
            About
          </Link>
          <Link href="/open-source" className={styles.link}>
            Open Source
          </Link>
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
      </div>

      <div className={styles.right}>
        <CommandPalette />
        <span className={styles.colophonMark} aria-hidden="true">
          完
        </span>
      </div>
    </footer>
  );
}
