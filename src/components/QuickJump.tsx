"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./QuickJump.module.css";

interface JumpItem {
  code: string;
  label: string;
  meta: string;
  href: string;
}

const JUMP_ITEMS: JumpItem[] = [
  { code: "HOME", label: "Issue 01 — Cover", meta: "/", href: "/" },
  { code: "CH.01", label: "About & Dossier", meta: "/about", href: "/about" },
  { code: "CH.02", label: "Featured Works", meta: "/#projects", href: "/#projects" },
  { code: "INDEX", label: "All 08 Projects", meta: "/projects", href: "/projects" },
  { code: "CH.03", label: "Open Source Highlights", meta: "/#opensource", href: "/#opensource" },
  { code: "LEDGER", label: "All 14 Merged PRs", meta: "/open-source", href: "/open-source" },
  { code: "CH.04", label: "Tech Stack Matrix", meta: "/#stack", href: "/#stack" },
  { code: "CH.05", label: "Contact Directory", meta: "/about#contact", href: "/about#contact" },
];

export function QuickJumpTrigger() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return JUMP_ITEMS;
    return JUMP_ITEMS.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.code.toLowerCase().includes(q) ||
        item.meta.toLowerCase().includes(q)
    );
  }, [query]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable);

      if (e.key === "/" && !isTyping && !open) {
        e.preventDefault();
        setOpen(true);
        setQuery("");
        setActiveIdx(0);
      } else if (e.key === "Escape" && open) {
        e.preventDefault();
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      const id = setTimeout(() => inputRef.current?.focus(), 20);
      return () => {
        clearTimeout(id);
        document.body.style.overflow = "";
      };
    }
  }, [open]);

  const navigate = (href: string) => {
    setOpen(false);
    setQuery("");
    router.push(href);
  };

  const handleInputKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIdx((i) => Math.min(filtered.length - 1, i + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIdx((i) => Math.max(0, i - 1));
    } else if (e.key === "Enter" && filtered[activeIdx]) {
      e.preventDefault();
      navigate(filtered[activeIdx].href);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setOpen(true);
          setQuery("");
          setActiveIdx(0);
        }}
        className={styles.trigger}
        aria-label="Open quick section navigation"
      >
        <span>PRESS</span>
        <kbd className={styles.kbd}>/</kbd>
        <span>TO JUMP</span>
      </button>

      {open && (
        <div
          className={styles.backdrop}
          onClick={() => setOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Quick section navigation"
            className={styles.dialog}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles.searchBar}>
              <span className={styles.prompt}>/</span>
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIdx(0);
                }}
                onKeyDown={handleInputKey}
                placeholder="Jump to chapter or page..."
                className={styles.input}
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                className={styles.escBtn}
              >
                ESC
              </button>
            </div>

            <div className={styles.list}>
              {filtered.length === 0 ? (
                <div className={styles.empty}>No matching sections.</div>
              ) : (
                filtered.map((item, idx) => (
                  <button
                    key={item.href}
                    type="button"
                    onMouseEnter={() => setActiveIdx(idx)}
                    onClick={() => navigate(item.href)}
                    className={`${styles.item} ${
                      idx === activeIdx ? styles.itemActive : ""
                    }`}
                  >
                    <span className={styles.itemLeft}>
                      <span className={styles.itemCode}>{item.code}</span>
                      <span>{item.label}</span>
                    </span>
                    <span className={styles.itemMeta}>{item.meta}</span>
                  </button>
                ))
              )}
            </div>

            <div className={styles.hintBar}>
              <span>↑↓ Navigate · Enter Open</span>
              <span>ESC Close</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
