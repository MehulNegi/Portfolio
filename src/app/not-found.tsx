import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import styles from "@/components/InnerPage.module.css";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className={styles.main}>
        <header className={styles.pageHeader}>
          <p
            style={{
              fontFamily: "var(--font-mono), monospace",
              fontSize: "0.78rem",
              color: "var(--accent)",
              marginBottom: 12,
            }}
          >
            404
          </p>
          <h1 className={styles.pageTitle}>Page not found</h1>
          <p className={styles.pageLead}>
            That route doesn&apos;t exist in this portfolio. Head back to the
            homepage or browse all eight projects.
          </p>
          <div className={styles.btnRow}>
            <Link href="/" className={styles.primaryBtn}>
              <ArrowLeft size={14} aria-hidden="true" />
              Back home
            </Link>
            <Link href="/projects" className={styles.secondaryBtn}>
              Browse projects
            </Link>
          </div>
        </header>
      </main>
      <SiteFooter />
    </>
  );
}
