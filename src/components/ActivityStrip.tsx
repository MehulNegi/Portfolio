import { GITHUB_ACTIVITY_30D } from "@/data/portfolio";
import styles from "./ActivityStrip.module.css";

const LEVEL_CLASS = [styles.lvl0, styles.lvl1, styles.lvl2, styles.lvl3] as const;

export function ActivityStrip() {
  const totalCommits = GITHUB_ACTIVITY_30D.reduce(
    (sum, day) => sum + day.commits,
    0
  );

  return (
    <div className={styles.strip} aria-label="GitHub activity over the last 30 days">
      <div className={styles.header}>
        <span>ACTIVITY // LAST 30 DAYS</span>
        <span className={styles.total}>{totalCommits} COMMITS</span>
      </div>

      <div className={styles.grid} role="list">
        {GITHUB_ACTIVITY_30D.map((entry) => (
          <div
            key={entry.day}
            role="listitem"
            title={`${entry.label} · ${entry.commits} commit${entry.commits === 1 ? "" : "s"}`}
            aria-label={`${entry.label}: ${entry.commits} commits`}
            className={`${styles.cell} ${LEVEL_CLASS[entry.level]}`}
          />
        ))}
      </div>

      <div className={styles.footer}>
        <span>THERMAL LEDGER // 30-DAY WINDOW (MOCK DATA)</span>
        <span className={styles.legend} aria-hidden="true">
          <span>0</span>
          <span className={`${styles.legendBox} ${styles.lvl0}`} />
          <span className={`${styles.legendBox} ${styles.lvl1}`} />
          <span className={`${styles.legendBox} ${styles.lvl2}`} />
          <span className={`${styles.legendBox} ${styles.lvl3}`} />
          <span>PEAK</span>
        </span>
      </div>
    </div>
  );
}
