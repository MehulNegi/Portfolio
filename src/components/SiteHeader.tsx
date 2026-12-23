"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { RESUME } from "@/data/portfolio";
import { CommandPalette } from "./CommandPalette";
import styles from "./SiteHeader.module.css";

const NAV_LINKS = [
  { num: "01", label: "Work", href: "/projects", matchPrefix: "/projects" },
  { num: "02", label: "About", href: "/about", matchPrefix: "/about" },
  { num: "03", label: "Open Source", href: "/open-source", matchPrefix: "/open-source" },
  { num: "04", label: "Contact", href: "/#contact", matchPrefix: "" },
];

type Theme = "paper" | "ink";

export function SiteHeader() {
  const pathname = usePathname();
  const [theme, setTheme] = useState<Theme>("paper");
  const [menuOpen, setMenuOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const attr = document.documentElement.getAttribute("data-theme");
    if (attr === "ink" || attr === "paper") {
      setTheme(attr);
    }
  }, []);

  useEffect(() => {
    let raf = 0;
    const handleScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        const max =
          document.documentElement.scrollHeight - window.innerHeight;
        setProgress(max > 0 ? Math.min(1, Math.max(0, y / max)) : 0);
      });
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const setExactTheme = (next: Theme) => {
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("portfolio-theme", next);
    } catch {
      // Storage may be blocked in strict environments
    }
  };

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="/" className={styles.brand}>
          <span className={styles.stamp} aria-hidden="true">
            銘
          </span>
          <span className={styles.brandText}>
            <span className={styles.brandName}>Mehul Negi</span>
            <span className="srOnly"> — Home</span>
            <span className={styles.brandMeta} aria-hidden="true">
              ED.2026
            </span>
          </span>
        </Link>

        <div className={styles.controls}>
          <nav className={styles.nav} aria-label="Primary">
            {NAV_LINKS.map((item) => {
              const isActive =
                item.matchPrefix.length > 0 &&
                pathname.startsWith(item.matchPrefix);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`${styles.navLink} ${
                    isActive ? styles.navLinkActive : ""
                  }`}
                  aria-current={isActive ? "page" : undefined}
                >
                  <span className={styles.navNum} aria-hidden="true">
                    {item.num}
                  </span>
                  <span>{item.label}</span>
                </Link>
              );
            })}
            <a
              href={RESUME.url}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.navLink}
            >
              <span className={styles.navNum} aria-hidden="true">
                05
              </span>
              <span>{RESUME.label}</span>
              <ArrowUpRight
                size={13}
                className={styles.navExtIcon}
                aria-hidden="true"
              />
              <span className="srOnly"> (opens PDF in new tab)</span>
            </a>
          </nav>

          <div className={styles.paletteWrap}>
            <CommandPalette />
          </div>

          <div
            className={styles.themeSwitch}
            role="group"
            aria-label="Color theme"
          >
            <button
              type="button"
              onClick={() => setExactTheme("paper")}
              aria-pressed={theme === "paper"}
              className={`${styles.themeOption} ${
                theme === "paper" ? styles.themeOptionActive : ""
              }`}
            >
              Paper
            </button>
            <button
              type="button"
              onClick={() => setExactTheme("ink")}
              aria-pressed={theme === "ink"}
              className={`${styles.themeOption} ${
                theme === "ink" ? styles.themeOptionActive : ""
              }`}
            >
              Ink
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className={styles.menuButton}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          className={styles.mobileDrawer}
          aria-label="Mobile"
        >
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className={`${styles.mobileLink} ${
              pathname === "/" ? styles.mobileLinkActive : ""
            }`}
          >
            <span className={styles.mobileLeft}>
              <span className={styles.mobileNum} aria-hidden="true">
                00
              </span>
              <span>Home</span>
            </span>
            <span aria-hidden="true">→</span>
          </Link>
          {NAV_LINKS.map((item) => {
            const isActive =
              item.matchPrefix.length > 0 &&
              pathname.startsWith(item.matchPrefix);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={`${styles.mobileLink} ${
                  isActive ? styles.mobileLinkActive : ""
                }`}
              >
                <span className={styles.mobileLeft}>
                  <span className={styles.mobileNum} aria-hidden="true">
                    {item.num}
                  </span>
                  <span>{item.label}</span>
                </span>
                <span aria-hidden="true">→</span>
              </Link>
            );
          })}
          <a
            href={RESUME.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className={styles.mobileLink}
          >
            <span className={styles.mobileLeft}>
              <span className={styles.mobileNum} aria-hidden="true">
                05
              </span>
              <span>
                {RESUME.label}
                <span className="srOnly"> (opens PDF in new tab)</span>
              </span>
            </span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </nav>
      )}

      <div className={styles.progressTrack} aria-hidden="true">
        <div
          className={styles.progressBar}
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>
    </header>
  );
}
