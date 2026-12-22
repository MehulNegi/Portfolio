"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import styles from "./MangaEditorial.module.css";

const CONTACT_LINKS = [
  {
    key: "email",
    label: "Email",
    value: PROFILE.email,
    copyText: PROFILE.email,
    href: `mailto:${PROFILE.email}`,
  },
  {
    key: "github",
    label: "GitHub",
    value: "github.com/MehulNegi",
    copyText: PROFILE.githubUrl,
    href: PROFILE.githubUrl,
  },
  {
    key: "linkedin",
    label: "LinkedIn",
    value: "linkedin.com/in/mehul-negi",
    copyText: PROFILE.linkedinUrl,
    href: PROFILE.linkedinUrl,
  },
  {
    key: "x",
    label: "X / Twitter",
    value: "@mehulnegi27",
    copyText: PROFILE.xUrl,
    href: PROFILE.xUrl,
  },
  {
    key: "so",
    label: "Stack Overflow",
    value: "users/32454055/mehul",
    copyText: PROFILE.stackOverflowUrl,
    href: PROFILE.stackOverflowUrl,
  },
];

export function ContactPanel() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copyLink = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1600);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  return (
    <div className={`${styles.panel} ${styles.railContent}`}>
      <p className={styles.aboutText}>
        Open to collaborating on full-stack products, AI developer tooling,
        hackathons, and open-source software. Reach out via any channel below.
      </p>

      <div className={styles.contactList}>
        {CONTACT_LINKS.map((link) => (
          <div key={link.key} className={styles.contactRow}>
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.contactInfo}
            >
              <span className={styles.contactLabel}>{link.label}</span>
              <span className={styles.contactValue}>{link.value}</span>
            </a>

            <div style={{ display: "flex", gap: 10 }}>
              <button
                type="button"
                onClick={() => copyLink(link.key, link.copyText)}
                aria-label={`Copy ${link.label}`}
                className={styles.iconBtn}
              >
                {copiedKey === link.key ? (
                  <Check size={14} />
                ) : (
                  <Copy size={13} />
                )}
              </button>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${link.label}`}
                className={styles.iconBtn}
              >
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
