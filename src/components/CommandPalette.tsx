"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Download, FileText } from "lucide-react";
import { PROJECTS, RESUME } from "@/data/portfolio";
import styles from "./CommandPalette.module.css";

interface PaletteItem {
  id: string;
  label: string;
  group: string;
  keywords?: string[];
  icon?: "view-resume" | "download-resume";
  action: () => void;
}

export function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const items = useMemo<PaletteItem[]>(() => {
    const pages: PaletteItem[] = [
      { id: "home", label: "Home", group: "Page", action: () => router.push("/") },
      { id: "work", label: "All Projects", group: "Page", action: () => router.push("/projects") },
      { id: "about", label: "About", group: "Page", action: () => router.push("/about") },
      { id: "oss", label: "Open Source", group: "Page", action: () => router.push("/open-source") },
      { id: "contact", label: "Contact", group: "Section", action: () => router.push("/#contact") },
      {
        id: "resume-view",
        label: "View résumé",
        group: "Document",
        keywords: ["resume", "résumé", "cv", "curriculum vitae", "pdf", "view"],
        icon: "view-resume",
        action: () => {
          window.open(RESUME.url, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "resume-download",
        label: "Download résumé",
        group: "Document",
        keywords: ["resume", "résumé", "cv", "curriculum vitae", "pdf", "download"],
        icon: "download-resume",
        action: () => {
          const link = document.createElement("a");
          link.href = RESUME.url;
          link.download = RESUME.downloadFilename;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        },
      },
      {
        id: "theme",
        label: "Toggle Paper / Ink theme",
        group: "Action",
        action: () => {
          const current = document.documentElement.getAttribute("data-theme");
          const next = current === "ink" ? "paper" : "ink";
          document.documentElement.setAttribute("data-theme", next);
          try {
            localStorage.setItem("portfolio-theme", next);
          } catch {
            // ignore
          }
          window.location.reload();
        },
      },
    ];

    const caseStudies: PaletteItem[] = PROJECTS.map((p) => ({
      id: `project-${p.slug}`,
      label: p.name,
      group: "Case Study",
      action: () => router.push(`/projects/${p.slug}`),
    }));

    return [...pages, ...caseStudies];
  }, [router]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    const norm = (s: string) =>
      s
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
    const nq = norm(q);
    return items.filter(
      (item) =>
        norm(item.label).includes(nq) ||
        norm(item.group).includes(nq) ||
        (item.keywords?.some((kw) => norm(kw).includes(nq)) ?? false)
    );
  }, [items, query]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const typing =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable);

      if (e.key === "/" && !typing && !open) {
        e.preventDefault();
        setOpen(true);
        setQuery("");
        setActiveIndex(0);
      } else if (e.key === "Escape" && open) {
        e.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    inputRef.current?.focus();
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const runItem = (item: PaletteItem) => {
    setOpen(false);
    setQuery("");
    item.action();
  };

  const handleKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(filtered.length - 1, i + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(0, i - 1));
    } else if (e.key === "Enter" && filtered[activeIndex]) {
      e.preventDefault();
      runItem(filtered[activeIndex]);
    }
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => {
          setOpen(true);
          setQuery("");
          setActiveIndex(0);
        }}
        className={styles.trigger}
        aria-label="Jump — open command palette"
      >
        <span>Jump</span>
        <kbd className={styles.kbd} aria-hidden="true">/</kbd>
      </button>

      {open && (
        <div
          className={styles.backdrop}
          onClick={() => setOpen(false)}
          role="presentation"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Jump to page or case study"
            className={styles.dialog}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles.inputRow}>
              <span className={styles.slash} aria-hidden="true">
                /
              </span>
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={handleKey}
                placeholder="Search pages, case studies, or actions..."
                className={styles.input}
                aria-label="Search navigation targets"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                className={styles.escButton}
              >
                ESC
              </button>
            </div>

            <div className={styles.list} role="listbox">
              {filtered.length === 0 ? (
                <div className={styles.empty}>No matches found.</div>
              ) : (
                filtered.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    role="option"
                    aria-selected={idx === activeIndex}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => runItem(item)}
                    className={`${styles.item} ${
                      idx === activeIndex ? styles.itemActive : ""
                    }`}
                  >
                    <span className={styles.itemLabel}>
                      {item.icon === "view-resume" && (
                        <FileText size={14} className={styles.itemIcon} aria-hidden="true" />
                      )}
                      {item.icon === "download-resume" && (
                        <Download size={14} className={styles.itemIcon} aria-hidden="true" />
                      )}
                      <span>{item.label}</span>
                    </span>
                    <span className={styles.itemGroup}>{item.group}</span>
                  </button>
                ))
              )}
            </div>

            <div className={styles.footerBar}>
              <span>↑↓ Navigate · Enter Open</span>
              <span>ESC Close</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
