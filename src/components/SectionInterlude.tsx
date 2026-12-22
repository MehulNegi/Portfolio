import styles from "./SectionInterlude.module.css";

interface SectionInterludeProps {
  leftLabel: string;
  jpLabel: string;
  rightLabel: string;
  note?: string;
}

export function SectionInterlude({
  leftLabel,
  jpLabel,
  rightLabel,
  note,
}: SectionInterludeProps) {
  return (
    <div className={styles.wrap} aria-hidden="true">
      {note && (
        <div className={styles.marginNote}>
          <span className={styles.noteLeft}>{note}</span>
          <span className={styles.noteRight}>PROOF // 980PX RAIL</span>
        </div>
      )}
      <div className={styles.band} />
      <div className={styles.metaRow}>
        <span>{leftLabel}</span>
        <span className={styles.line} />
        <span className={styles.centerTag}>
          <span className={styles.diamond}>◆</span>
          <span className={styles.jp}>{jpLabel}</span>
          <span className={styles.diamond}>◆</span>
        </span>
        <span className={styles.line} />
        <span className={styles.sideRight}>{rightLabel}</span>
      </div>
    </div>
  );
}
