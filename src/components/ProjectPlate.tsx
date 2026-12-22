import type { ProjectItem } from "@/data/portfolio";
import styles from "./ProjectPlate.module.css";

interface ProjectPlateProps {
  type: ProjectItem["previewType"];
  compact?: boolean;
}

export function ProjectPlate({ type, compact = false }: ProjectPlateProps) {
  const sizeClass = compact ? `${styles.plate} ${styles.plateCompact}` : styles.plate;

  switch (type) {
    case "next-bench":
      return (
        <div className={`${sizeClass} ${styles.tintBlue}`}>
          <div className={styles.plateHeader}>
            <span>FIG.01 — STUDENT INDEX</span>
            <span className={styles.plateAccentBlue}>/EDU/[SLUG]</span>
          </div>
          <div className={styles.gridThree}>
            {[
              { label: "TRACK 01", title: "CS Core", width: "86%" },
              { label: "TRACK 02", title: "AI Lab", width: "74%" },
              { label: "TRACK 03", title: "Systems", width: "92%" },
            ].map((item) => (
              <div key={item.label} className={styles.miniBox}>
                <span className={styles.miniLabel}>{item.label}</span>
                <span className={styles.miniTitle}>{item.title}</span>
                <div className={styles.meter}>
                  <div
                    className={styles.meterFillBlue}
                    style={{ width: item.width }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className={styles.plateFooter}>
            <span>NEXT.JS 16 · SUPABASE</span>
            <span>DRIZZLE ORM</span>
          </div>
        </div>
      );

    case "aniview":
      return (
        <div className={`${sizeClass} ${styles.tintViolet}`}>
          <div className={styles.plateHeader}>
            <span>FIG.02 — ANILIST GRAPHQL VIEWER</span>
            <span className={styles.plateAccentViolet}>200 OK</span>
          </div>
          <div className={styles.gridFour}>
            {[
              { bg: "#6d28d9", label: "PAL.A" },
              { bg: "#1d4ed8", label: "PAL.B" },
              { bg: "#d93829", label: "PAL.C" },
              { bg: "#141413", label: "PAL.D" },
            ].map((s) => (
              <div
                key={s.label}
                className={styles.swatch}
                style={{ backgroundColor: s.bg }}
              >
                {s.label}
              </div>
            ))}
          </div>
          <div className={styles.plateFooter}>
            <span>DYNAMIC THEME EXTRACTION</span>
            <span>GRAPHQL API</span>
          </div>
        </div>
      );

    case "algolab":
      return (
        <div className={`${sizeClass} ${styles.tintGreen}`}>
          <div className={styles.plateHeader}>
            <span>FIG.03 — EXECUTION TRACE FRAMES</span>
            <span className={styles.plateAccentGreen}>TS / PY / JAVA</span>
          </div>
          <div className={styles.bars}>
            {[28, 62, 40, 88, 52, 74, 34, 96, 48, 82].map((h, i) => (
              <div
                key={i}
                className={`${styles.bar} ${
                  i === 3 || i === 7
                    ? styles.barHighlight
                    : i === 5
                    ? styles.barAccent
                    : ""
                }`}
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
          <div className={styles.plateFooter}>
            <span>PYODIDE &amp; TEAVM WORKERS</span>
            <span>32 TOPICS</span>
          </div>
        </div>
      );

    case "ghost-pr":
      return (
        <div className={`${sizeClass} ${styles.tintAmber}`}>
          <div className={styles.plateHeader}>
            <span>FIG.04 — LOCAL MUTATION CLI</span>
            <span className={styles.plateAccentAmber}>100% LOCAL</span>
          </div>
          <div className={styles.cliBlock}>
            <div>$ ghost scan --staged → 0 secrets</div>
            <div>$ ghost haunt --ollama → mutant #4 survived</div>
            <div>✓ generated test_boundary() kills mutant</div>
          </div>
          <div className={styles.plateFooter}>
            <span>PYTHON 3.11+ · AST</span>
            <span>OLLAMA READY</span>
          </div>
        </div>
      );

    case "shelf-sync":
      return (
        <div className={`${sizeClass} ${styles.tintBlue}`}>
          <div className={styles.plateHeader}>
            <span>FIG.05 — TRANSACTIONAL OUTBOX</span>
            <span className={styles.plateAccentBlue}>KAFKA SYNC</span>
          </div>
          <div className={styles.pipeline}>
            <div className={styles.pipeNode}>PG</div>
            <span className={styles.pipeArrow}>→</span>
            <div className={`${styles.pipeNode} ${styles.pipeNodeAccent}`}>
              OUTBOX
            </div>
            <span className={styles.pipeArrow}>→</span>
            <div className={styles.pipeNode}>KAFKA</div>
            <span className={styles.pipeArrow}>→</span>
            <div className={styles.pipeNode}>SEARCH</div>
          </div>
          <div className={styles.plateFooter}>
            <span>30S CART RESERVATION</span>
            <span>OPENSEARCH</span>
          </div>
        </div>
      );

    case "kyrenis":
      return (
        <div className={`${sizeClass} ${styles.tintRed}`}>
          <div className={styles.plateHeader}>
            <span>FIG.06 — PHARMACY OS &amp; BATCH VERIFY</span>
            <span className={styles.plateAccent}>OPENFDA</span>
          </div>
          <div className={styles.splitRow}>
            <div className={styles.statTile}>
              <div className={styles.miniLabel}>BATCH STATUS</div>
              <div className={styles.statTileBig}>VERIFIED</div>
            </div>
            <div className={styles.statTile}>
              <div className={styles.miniLabel}>DRUG LOOKUP</div>
              <div className={styles.statTileBig}>ACTIVE</div>
            </div>
          </div>
          <div className={styles.plateFooter}>
            <span>FASTAPI · MONGODB ATLAS</span>
            <span>TEAM OF 5</span>
          </div>
        </div>
      );

    case "llm-playground":
      return (
        <div className={`${sizeClass} ${styles.tintAmber}`}>
          <div className={styles.plateHeader}>
            <span>FIG.07 — GROQ SSE STREAM MONITOR</span>
            <span className={styles.plateAccentAmber}>ZERO DEPS</span>
          </div>
          <div className={styles.cliBlock}>
            <div>MODE: SSE STREAM · COT + FEW-SHOT</div>
            <div>TTFT: 118ms · THROUGHPUT: 312 tok/s</div>
          </div>
          <div className={styles.plateFooter}>
            <span>VANILLA HTML / CSS / JS</span>
            <span>LIVE TELEMETRY</span>
          </div>
        </div>
      );

    case "llm-pipeline":
      return (
        <div className={`${sizeClass} ${styles.tintViolet}`}>
          <div className={styles.plateHeader}>
            <span>FIG.08 — 384D → 3D VECTOR SPACE</span>
            <span className={styles.plateAccentViolet}>MINILM-L6</span>
          </div>
          <svg viewBox="0 0 260 80" className={styles.vectorSvg}>
            <line x1="16" y1="68" x2="246" y2="68" stroke="#141413" strokeWidth="1" />
            <line x1="16" y1="68" x2="16" y2="10" stroke="#141413" strokeWidth="1" />
            <line x1="58" y1="24" x2="96" y2="18" stroke="#d93829" strokeWidth="1.2" />
            <line x1="172" y1="44" x2="210" y2="30" stroke="#6d28d9" strokeWidth="1.2" />
            <circle cx="58" cy="24" r="4" fill="#d93829" stroke="#141413" strokeWidth="1" />
            <circle cx="96" cy="18" r="4" fill="#d93829" stroke="#141413" strokeWidth="1" />
            <circle cx="172" cy="44" r="4" fill="#6d28d9" stroke="#141413" strokeWidth="1" />
            <circle cx="210" cy="30" r="4" fill="#6d28d9" stroke="#141413" strokeWidth="1" />
            <circle cx="132" cy="52" r="4" fill="#141413" />
            <text x="64" y="21" fontSize="8" fontFamily="monospace" fill="#141413">code</text>
            <text x="103" y="18" fontSize="8" fontFamily="monospace" fill="#141413">algo</text>
            <text x="178" y="47" fontSize="8" fontFamily="monospace" fill="#141413">anime</text>
            <text x="216" y="32" fontSize="8" fontFamily="monospace" fill="#141413">manga</text>
          </svg>
          <div className={styles.plateFooter}>
            <span>TRANSFORMERS.JS · PLOTLY</span>
            <span>COSINE SIM</span>
          </div>
        </div>
      );
  }
}
