import styles from "./Colophon.module.css";

export function Colophon() {
  return (
    <section className={styles.colophon} aria-label="Colophon">
      <div className={styles.box}>
        <div className={styles.header}>
          <span>Colophon // Edition Notes</span>
          <span className={styles.jp}>奥付</span>
        </div>

        <div className={styles.grid}>
          <div>
            <div className={styles.cellLabel}>[Stack]</div>
            <div className={styles.cellValue}>
              Next.js 16 (App Router) · React 19 · TypeScript · Modular CSS
              (Zero Tailwind)
            </div>
          </div>

          <div>
            <div className={styles.cellLabel}>[Build Status]</div>
            <div className={styles.cellValue}>
              <span className={styles.statusLine}>
                <span className={styles.statusDot} aria-hidden="true" />
                <span>ONLINE · Static Prerendered</span>
              </span>
              <br />
              VOL. 2026 // ISSUE 01
            </div>
          </div>

          <div>
            <div className={styles.cellLabel}>[Credits &amp; Type]</div>
            <div className={styles.cellValue}>
              Space Grotesk · Inter · JetBrains Mono · Noto Sans JP
              <br />
              Designed &amp; built by Mehul Negi
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
