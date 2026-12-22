"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import styles from "./Navbar.module.css";

const NAV_ITEMS = [
  { id: "about", index: "01", label: "About", href: "/about", route: "/about" },
  { id: "projects", index: "02", label: "Projects", href: "/projects", route: "/projects" },
  { id: "opensource", index: "03", label: "OSS", href: "/open-source", route: "/open-source" },
  { id: "stack", index: "04", label: "Stack", href: "/#stack", route: null },
  { id: "contact", index: "05", label: "Contact", href: "/about#contact", route: null },
];

type ThemeMode = "paper" | "ink";

export function Navbar() {
  const pathname = usePathname();
  const [activeHash, setActiveHash] = useState("about");
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<ThemeMode>("paper");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;
    const updateProgress = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const scrollTop = window.scrollY;
        const maxScroll =
          document.documentElement.scrollHeight - window.innerHeight;
        const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, scrollTop / maxScroll)) : 0;
        setProgress(ratio);
      });
    };
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, [pathname]);

  useEffect(() => {
    const current = document.documentElement.getAttribute("data-theme");
    if (current === "ink" || current === "paper") {
      setTheme(current);
    }
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;
    const hashIds = ["about", "projects", "opensource", "stack", "contact"];
    const onScroll = () => {
      const candidates = hashIds.map((id) => {
        const el = document.getElementById(id);
        if (!el) return { id, dist: Infinity };
        return { id, dist: Math.abs(el.getBoundingClientRect().top - 160) };
      });
      candidates.sort((a, b) => a.dist - b.dist);
      if (candidates[0]) setActiveHash(candidates[0].id);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  const toggleTheme = () => {
    const next: ThemeMode = theme === "paper" ? "ink" : "paper";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("portfolio-theme", next);
    } catch {
      // Ignore storage errors
    }
  };

  const isActiveItem = (item: (typeof NAV_ITEMS)[number]) => {
    if (pathname === "/about") return item.route === "/about";
    if (pathname === "/projects") return item.route === "/projects";
    if (pathname === "/open-source") return item.route === "/open-source";
    return activeHash === item.id;
  };

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="/" className={styles.brand}>
          <span className={styles.stampMark} aria-hidden="true">
            銘
          </span>
          <span>Mehul Negi</span>
        </Link>

        <div className={styles.rightGroup}>
          <nav className={styles.links} aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = isActiveItem(item);
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={`${styles.link} ${isActive ? styles.linkActive : ""}`}
                >
                  <span className={styles.linkIndex}>{item.index}</span>
                  <span>/</span>
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={toggleTheme}
            className={styles.themeToggle}
            aria-label={`Switch to ${theme === "paper" ? "INK dark" : "PAPER light"} theme`}
            title={`Toggle theme (current: ${theme.toUpperCase()})`}
          >
            <span className={theme === "paper" ? styles.themeOptionActive : ""}>
              PAPER
            </span>
            <span className={styles.themeSlash}>/</span>
            <span className={theme === "ink" ? styles.themeOptionActive : ""}>
              INK
            </span>
          </button>

          <button
            type="button"
            className={styles.mobileToggle}
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            aria-expanded={open}
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className={styles.mobileMenu} aria-label="Mobile navigation">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              onClick={() => setOpen(false)}
              className={styles.mobileMenuLink}
            >
              <span>
                {item.index} / {item.label}
              </span>
              <span>→</span>
            </Link>
          ))}
        </nav>
      )}

      <div className={styles.progressTrack} aria-hidden="true">
        <div
          className={styles.progressFill}
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>
    </header>
  );
}
