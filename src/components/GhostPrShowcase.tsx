import styles from "./GhostPrShowcase.module.css";

export function GhostPrShowcase() {
  return (
    <figure className={styles.frame} aria-label="Ghost-PR documented CLI workflow">
      <div className={styles.topBar}>
        <div className={styles.dots} aria-hidden="true">
          <span className={styles.dotAccent} />
          <span className={styles.dot} />
          <span className={styles.dot} />
        </div>
        <span className={styles.barTitle}>ghost-pr · zsh · README workflow</span>
        <span className={styles.barBadge}>DOCUMENTED EXAMPLE</span>
      </div>

      <div className={styles.body}>
        <div className={styles.block}>
          <div className={styles.comment}>
            # 1. Inspect staged diff (no code execution)
          </div>
          <div className={styles.cmd}>
            <span className={styles.prompt}>$</span> ghost scan --repo{" "}
            <span className={styles.arg}>&quot;$GHOST_DEMO_DIR&quot;</span>
          </div>
          <div className={styles.out}>
            checks: staged scope · trailing whitespace · suspected credentials
          </div>
        </div>

        <div className={styles.block}>
          <div className={styles.comment}>
            # 2. Mutate staged Python in a disposable copy (amount &lt;= balance → amount &lt; balance)
          </div>
          <div className={styles.cmd}>
            <span className={styles.prompt}>$</span> ghost haunt --repo{" "}
            <span className={styles.arg}>&quot;$GHOST_DEMO_DIR&quot;</span>{" "}
            --test test_bank.py --max-mutants 1
          </div>
          <div className={styles.diff}>
            <span className={styles.diffLine}>
              <span className={styles.diffTag}>EXISTING</span> assert withdraw(100, 40) == 60
              <span className={styles.diffStatusWarn}>
                passes on mutant → survivor <span style={{ whiteSpace: "nowrap" }}>(exit 1)</span>
              </span>
            </span>
            <span className={styles.diffLine}>
              <span className={styles.diffTagOk}>BOUNDARY</span> assert withdraw(100, 100) == 0
              <span className={styles.diffStatusOk}>
                fails on mutant → killed <span style={{ whiteSpace: "nowrap" }}>(exit 0)</span>
              </span>
            </span>
          </div>
        </div>

        <div className={styles.block}>
          <div className={styles.comment}>
            # 3. Optional local AI proposal (Ollama · OLLAMA_NO_CLOUD=1)
          </div>
          <div className={styles.cmd}>
            <span className={styles.prompt}>$</span> ghost haunt --test tests{" "}
            <span className={styles.flag}>--ai</span>
          </div>
          <div className={styles.out}>
            default model: gemma4:e2b-it-q4_K_M · verifies proposed test before export
          </div>
        </div>
      </div>

      <figcaption className={styles.footer}>
        <span>
          Commands and mutation example sourced directly from{" "}
          <code>MehulNegi/Ghost-PR/README.md</code> — not a live terminal screenshot.
        </span>
        <span>Python 3.11+ · macOS validated</span>
      </figcaption>
    </figure>
  );
}
