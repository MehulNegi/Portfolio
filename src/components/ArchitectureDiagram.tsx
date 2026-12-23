"use client";

import { useEffect, useRef, useState } from "react";
import { Maximize2, X } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";
import styles from "./ArchitectureDiagram.module.css";

interface ArchitectureDiagramProps {
  project: ProjectItem;
}

function Arrow({ x1, y1, x2, y2, dashed = false, accent = false }: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  dashed?: boolean;
  accent?: boolean;
}) {
  return (
    <line
      x1={x1}
      y1={y1}
      x2={x2}
      y2={y2}
      className={`${accent ? styles.edgeAccent : styles.edge} ${dashed ? styles.edgeDashed : ""}`}
      markerEnd={accent ? "url(#ad-arrow-accent)" : "url(#ad-arrow)"}
    />
  );
}

function NodeBox({
  x,
  y,
  w,
  h,
  tag,
  title,
  sub,
  accent = false,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  tag?: string;
  title: string;
  sub?: string;
  accent?: boolean;
}) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="3"
        className={accent ? styles.nodeAccent : styles.node}
      />
      {tag && (
        <text x={x + 12} y={y + 20} className={accent ? styles.tagAccent : styles.tag}>
          {tag}
        </text>
      )}
      <text x={x + 12} y={y + (tag ? 40 : 28)} className={styles.title}>
        {title}
      </text>
      {sub && (
        <text x={x + 12} y={y + (tag ? 58 : 46)} className={styles.sub}>
          {sub}
        </text>
      )}
    </g>
  );
}

function DiagramBody({ type }: { type: ProjectItem["diagramType"] }) {
  if (type === "algolab") {
    return (
      <>
        <NodeBox x={16} y={76} w={156} h={78} tag="UI LAYER" title="React + Radix" sub="12 cats · 32 topics" />

        {/* 3 parallel worker lanes */}
        <NodeBox x={218} y={16} w={164} h={58} title="TypeScript" sub="Native worker" />
        <NodeBox x={218} y={86} w={164} h={58} title="Pyodide (Python)" sub="WASM Web Worker" accent />
        <NodeBox x={218} y={156} w={164} h={58} title="TeaVM (Java 17)" sub="Compiled JS worker" />

        <Arrow x1={172} y1={100} x2={214} y2={45} />
        <Arrow x1={172} y1={115} x2={214} y2={115} accent />
        <Arrow x1={172} y1={130} x2={214} y2={185} />

        <NodeBox x={428} y={76} w={164} h={78} tag="CONTRACT" title="Trace Frames" sub="Immutable step schema" accent />
        <Arrow x1={382} y1={45} x2={424} y2={100} />
        <Arrow x1={382} y1={115} x2={424} y2={115} accent />
        <Arrow x1={382} y1={185} x2={424} y2={130} />

        <NodeBox x={638} y={76} w={166} h={78} tag="PLAYBACK" title="Scrubber & UI" sub="Bars · Tree · Variables" />
        <Arrow x1={592} y1={115} x2={634} y2={115} />
      </>
    );
  }

  if (type === "shelf-sync") {
    return (
      <>
        <NodeBox x={16} y={74} w={146} h={78} tag="FRONTEND" title="Storefront / Shop" sub="React · TS · Vite" />
        <NodeBox x={196} y={74} w={164} h={78} tag="PROXY" title="Fastify API" sub="Vercel · 30s hold" />
        <Arrow x1={162} y1={113} x2={192} y2={113} />

        {/* Atomic PG boundary box */}
        <rect x={392} y={24} width={186} height={178} rx="3" className={styles.boundary} />
        <text x={406} y={42} className={styles.tagAccent}>SINGLE PG TRANSACTION</text>
        <NodeBox x={406} y={54} w={158} h={60} title="PostgreSQL" sub="Inventory truth" />
        <NodeBox x={406} y={128} w={158} h={60} title="Outbox Table" sub="Reliable event record" accent />
        <Arrow x1={360} y1={113} x2={402} y2={84} />
        <line x1={485} y1={114} x2={485} y2={128} className={styles.edgeAccent} />

        {/* Async propagation */}
        <NodeBox x={648} y={128} w={100} h={60} title="Kafka" sub="Event topic" />
        <NodeBox x={778} y={128} w={108} h={60} title="OpenSearch" sub="Read index" />
        <Arrow x1={564} y1={158} x2={644} y2={158} dashed accent />
        <Arrow x1={748} y1={158} x2={774} y2={158} dashed />
        <text x={612} y={138} textAnchor="middle" className={styles.edgeLabel}>async</text>
        <text x={612} y={149} textAnchor="middle" className={styles.edgeLabel}>outbox</text>
      </>
    );
  }

  if (type === "ghost-pr") {
    return (
      <>
        <NodeBox x={16} y={76} w={150} h={78} tag="INPUT" title="Staged Git Diff" sub="Local working tree" />

        {/* Top branch: scan (no exec) */}
        <NodeBox x={212} y={24} w={218} h={68} tag="NO CODE EXEC" title="ghost scan" sub="Scope · whitespace · secrets" />
        <Arrow x1={166} y1={98} x2={208} y2={58} />

        {/* Bottom branch: haunt (executes in disposable dir) */}
        <NodeBox x={212} y={128} w={164} h={72} tag="BASELINE" title="ghost haunt" sub="pytest check first" accent />
        <Arrow x1={166} y1={128} x2={208} y2={164} accent />

        <NodeBox x={416} y={128} w={172} h={72} tag="ISOLATED COPY" title="AST Mutations" sub="Disposable dir snapshot" accent />
        <Arrow x1={376} y1={164} x2={412} y2={164} accent />

        <NodeBox x={628} y={128} w={176} h={72} tag="OPTIONAL · --ai" title="Local Ollama" sub="Gemma 4 test proposal" />
        <Arrow x1={588} y1={164} x2={624} y2={164} dashed />

        <NodeBox x={470} y={24} w={334} h={68} tag="EXIT SIGNAL" title="Scan &amp; Mutation Report" sub="Exit 1 on survivor · Exit 0 when killed" />
        <Arrow x1={430} y1={58} x2={466} y2={58} />
        <Arrow x1={716} y1={128} x2={716} y2={96} dashed />
      </>
    );
  }

  if (type === "llm-pipeline") {
    return (
      <>
        <NodeBox x={16} y={76} w={138} h={78} tag="INPUT" title="Sentences" sub="Single index.html" />
        <NodeBox x={188} y={76} w={144} h={78} tag="STEP 01" title="Tokenizer" sub="Freq vocab + [UNK]" />
        <Arrow x1={154} y1={115} x2={184} y2={115} />

        <NodeBox x={368} y={30} w={172} h={66} tag="LEXICAL" title="64D Trigram" sub="Character hash" />
        <NodeBox x={368} y={128} w={172} h={66} tag="SEMANTIC" title="384D MiniLM" sub="Transformers.js local" accent />
        <Arrow x1={332} y1={98} x2={364} y2={63} />
        <Arrow x1={332} y1={130} x2={364} y2={161} accent />

        <NodeBox x={578} y={76} w={110} h={78} tag="MAP" title="Projection" sub="3D coords" />
        <Arrow x1={540} y1={63} x2={574} y2={100} />
        <Arrow x1={540} y1={161} x2={574} y2={128} accent />

        <NodeBox x={718} y={76} w={90} h={78} tag="PLOT" title="Plotly.js" sub="3D cosine" />
        <Arrow x1={688} y1={115} x2={714} y2={115} />
      </>
    );
  }

  if (type === "kyrenis") {
    return (
      <>
        <NodeBox x={16} y={74} w={176} h={80} tag="VERCEL" title="React + CRACO" sub="RBAC &amp; consumer portal" />
        <NodeBox x={238} y={74} w={172} h={80} tag="RENDER" title="FastAPI Backend" sub="Async Python REST" accent />
        <Arrow x1={192} y1={114} x2={234} y2={114} accent />

        <NodeBox x={462} y={24} w={194} h={74} tag="MOTOR / DB" title="MongoDB Atlas" sub="Batches, expiry &amp; reports" />
        <NodeBox x={462} y={130} w={194} h={74} tag="EXTERNAL API" title="OpenFDA API" sub="Structured drug lookup" />
        <Arrow x1={410} y1={98} x2={458} y2={61} />
        <Arrow x1={410} y1={130} x2={458} y2={167} dashed />

        <NodeBox x={690} y={74} w={114} h={80} tag="SAFETY" title="Risk View" sub="Batch status" />
        <Arrow x1={656} y1={61} x2={686} y2={98} />
        <Arrow x1={656} y1={167} x2={686} y2={130} />
      </>
    );
  }

  // Generic 4-stage crisp SVG flow for Next-Bench, AniView, LLM Playground
  const nodes =
    type === "next-bench"
      ? [
          { tag: "APP", title: "Next.js 16", sub: "React 19 · TS 5.8" },
          { tag: "ROUTES", title: "/edu/[slug]", sub: "Profiles & /me" },
          { tag: "ORM", title: "Drizzle ORM", sub: "Typed SQL queries" },
          { tag: "DATA", title: "Supabase / PG", sub: "Auth & goals" },
        ]
      : type === "aniview"
      ? [
          { tag: "INPUT", title: "Username UI", sub: "Next.js + TS" },
          { tag: "QUERY", title: "AniList GraphQL", sub: "Lists & stats" },
          { tag: "THEME", title: "Accent Engine", sub: "Runtime CSS vars" },
          { tag: "VIEW", title: "Filter & Modal", sub: "Status & metadata" },
        ]
      : [
          { tag: "CLIENT", title: "Prompt & Params", sub: "Vanilla HTML/JS" },
          { tag: "STREAM", title: "Fetch SSE", sub: "Direct Groq API" },
          { tag: "METRICS", title: "Telemetry", sub: "TTFT · tok/s" },
          { tag: "EXPORT", title: "Code & Analysis", sub: "cURL · Python" },
        ];

  return (
    <>
      {nodes.map((n, i) => {
        const x = 16 + i * 204;
        return (
          <g key={n.title}>
            <NodeBox
              x={x}
              y={74}
              w={176}
              h={82}
              tag={n.tag}
              title={n.title}
              sub={n.sub}
              accent={i === 1}
            />
            {i < nodes.length - 1 && (
              <Arrow
                x1={x + 176}
                y1={115}
                x2={x + 200}
                y2={115}
                accent={i === 0}
                dashed={type === "llm-playground" && i === 1}
              />
            )}
          </g>
        );
      })}
    </>
  );
}

export function ArchitectureDiagram({ project }: ArchitectureDiagramProps) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  const vb = project.diagramType === "shelf-sync" ? "0 0 904 228" : "0 0 820 228";
  const markerId = open ? "ad-modal" : "ad";

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
      } else if (e.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      triggerRef.current?.focus();
    };
  }, [open]);

  const renderSvg = (inModal = false) => (
    <svg
      viewBox={vb}
      className={inModal ? styles.svgModal : styles.svg}
      role="img"
      aria-label={`Architecture diagram showing component flow for ${project.name}: ${project.architectureFlow.map((s) => s.label).join(" to ")}`}
    >
      <defs>
        <marker
          id={inModal ? "ad-arrow-m" : "ad-arrow"}
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" className={styles.arrowFill} />
        </marker>
        <marker
          id={inModal ? "ad-arrow-accent-m" : "ad-arrow-accent"}
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" className={styles.arrowFillAccent} />
        </marker>
      </defs>
      <DiagramBody type={project.diagramType} />
    </svg>
  );

  void markerId;

  return (
    <>
      <figure
        className={styles.wrap}
        aria-label={`${project.name} verified system architecture diagram`}
      >
        <div className={styles.header}>
          <span>{project.repoSlug}</span>
          <div className={styles.headerRight}>
            <span className={styles.headerTag}>SYSTEM DATA FLOW</span>
            <button
              ref={triggerRef}
              type="button"
              onClick={() => setOpen(true)}
              className={styles.expandBtn}
              aria-label={`Enlarge architecture diagram for ${project.name}`}
            >
              <Maximize2 size={12} aria-hidden="true" />
              <span>Expand</span>
            </button>
          </div>
        </div>

        <div className={styles.scrollStage}>{renderSvg(false)}</div>
      </figure>

      {open && (
        <div
          className={styles.modalOverlay}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.name} architecture diagram enlarged view`}
          onClick={() => setOpen(false)}
        >
          <div
            ref={dialogRef}
            className={styles.modalDialog}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles.modalTop}>
              <span>
                {project.name} · {project.repoSlug} · System data flow
              </span>
              <button
                ref={closeRef}
                type="button"
                onClick={() => setOpen(false)}
                className={styles.modalClose}
                aria-label="Close diagram preview"
              >
                <X size={15} aria-hidden="true" />
                <span>Close</span>
              </button>
            </div>
            <div className={styles.modalStage}>{renderSvg(true)}</div>
          </div>
        </div>
      )}
    </>
  );
}
