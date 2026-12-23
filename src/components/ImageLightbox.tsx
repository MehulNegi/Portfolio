"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import styles from "./ImageLightbox.module.css";

export interface LightboxSlide {
  src: string;
  alt: string;
  caption?: string;
}

interface ImageLightboxProps {
  slides: LightboxSlide[];
  initialIndex?: number;
  contain?: boolean;
  caption?: string;
  className?: string;
  priority?: boolean;
}

export function ImageLightbox({
  slides,
  initialIndex = 0,
  contain = false,
  caption,
  className,
  priority = false,
}: ImageLightboxProps) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  const previewSlide = slides[initialIndex] ?? slides[0];
  const activeSlide = slides[activeIndex] ?? previewSlide;

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
      } else if (slides.length > 1 && e.key === "ArrowRight") {
        setActiveIndex((i) => (i + 1) % slides.length);
      } else if (slides.length > 1 && e.key === "ArrowLeft") {
        setActiveIndex((i) => (i - 1 + slides.length) % slides.length);
      } else if (e.key === "Tab" && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusables.length === 0) return;
        e.preventDefault();
        const idx = focusables.indexOf(document.activeElement as HTMLElement);
        const nextIdx = e.shiftKey
          ? idx <= 0
            ? focusables.length - 1
            : idx - 1
          : idx === -1 || idx >= focusables.length - 1
            ? 0
            : idx + 1;
        focusables[nextIdx].focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      triggerRef.current?.focus();
    };
  }, [open, slides.length]);

  const handleOpen = () => {
    setActiveIndex(initialIndex);
    setOpen(true);
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={handleOpen}
        className={`${styles.trigger} ${contain ? styles.triggerContain : ""} ${
          className ?? ""
        }`}
        aria-label={`Inspect larger image: ${previewSlide.alt}`}
      >
        <img
          src={previewSlide.src}
          alt={previewSlide.alt}
          className={`${styles.thumbImg} ${
            contain ? styles.thumbContain : ""
          }`}
          loading={priority ? "eager" : "eager"}
          decoding="async"
        />
        <span className={styles.zoomHint} aria-hidden="true">
          <Maximize2 size={13} />
          <span>Inspect</span>
        </span>
      </button>

      {caption && <figcaption className={styles.caption}>{caption}</figcaption>}

      {open && (
        <div
          className={styles.overlay}
          role="dialog"
          aria-modal="true"
          aria-label="Image preview"
          onClick={() => setOpen(false)}
        >
          <div
            ref={dialogRef}
            className={styles.dialog}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles.dialogTop}>
              <span className={styles.counter}>
                {slides.length > 1
                  ? `${String(activeIndex + 1).padStart(2, "0")} / ${String(
                      slides.length
                    ).padStart(2, "0")}`
                  : "IMAGE VIEW"}
              </span>
              <button
                ref={closeRef}
                type="button"
                onClick={() => setOpen(false)}
                className={styles.closeBtn}
                aria-label="Close image preview"
              >
                <X size={16} aria-hidden="true" />
                <span>Close</span>
              </button>
            </div>

            <div className={styles.stage}>
              <img
                src={activeSlide.src}
                alt={activeSlide.alt}
                className={styles.fullImg}
              />
            </div>

            <div className={styles.dialogBottom}>
              <p className={styles.fullCaption}>
                {activeSlide.caption ?? activeSlide.alt}
              </p>

              {slides.length > 1 && (
                <div className={styles.navBtns}>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex(
                        (i) => (i - 1 + slides.length) % slides.length
                      )
                    }
                    className={styles.navBtn}
                    aria-label="Previous image"
                  >
                    <ChevronLeft size={16} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((i) => (i + 1) % slides.length)
                    }
                    className={styles.navBtn}
                    aria-label="Next image"
                  >
                    <ChevronRight size={16} aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
