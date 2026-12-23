"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import styles from "./EngineeringInLayers.module.css";

type LayerId = "interfaces" | "execution" | "intelligence" | "systems";

interface LayerSpec {
  id: LayerId;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  technologies: string[];
  projectLabel: string;
  projectHref: string;
  cy: number;
  depthIndex: number;
}

const LAYERS: LayerSpec[] = [
  {
    id: "interfaces",
    code: "L.04",
    title: "Interfaces",
    subtitle: "UI & native craft",
    description:
      "Accessible web applications and keyboard-first native macOS interfaces shaped with clear typographic hierarchy.",
    technologies: ["React", "Next.js", "Modular CSS", "Native macOS"],
    projectLabel: "Next-Bench",
    projectHref: "/projects/next-bench",
    cy: 102,
    depthIndex: 3,
  },
  {
    id: "execution",
    code: "L.03",
    title: "Execution",
    subtitle: "Runtimes & traces",
    description:
      "Client-side execution pipelines running real TypeScript, Python, and Java code inside isolated browser Web Workers.",
    technologies: ["TypeScript", "Python", "Java 17", "Pyodide & TeaVM"],
    projectLabel: "AlgoLab",
    projectHref: "/projects/algolab",
    cy: 190,
    depthIndex: 2,
  },
  {
    id: "intelligence",
    code: "L.02",
    title: "Intelligence",
    subtitle: "Local AI & inference",
    description:
      "Local-first model integrations, structured test synthesis, and client-side embedding inspection without leaking private diffs.",
    technologies: ["Ollama", "Gemma 4", "Transformers.js", "Groq SSE"],
    projectLabel: "Ghost-PR",
    projectHref: "/projects/ghost-pr",
    cy: 278,
    depthIndex: 1,
  },
  {
    id: "systems",
    code: "L.01",
    title: "Systems",
    subtitle: "APIs & event flow",
    description:
      "Relational data modeling, transactional outbox workflows, REST/GraphQL APIs, and event-driven search projections.",
    technologies: ["Fastify & FastAPI", "PostgreSQL", "Kafka", "OpenSearch"],
    projectLabel: "Shelf-Sync",
    projectHref: "/projects/shelf-sync",
    cy: 376,
    depthIndex: 0,
  },
];

// Clean true-isometric projection (30° diamond basis)
const CX = 204;
const RX = 128;
const RY = 60;
const SLAB_H = 9;

function iso(cy: number, u: number, v: number, z = 0): [number, number] {
  return [
    +(CX + (u - v) * (RX / 2)).toFixed(2),
    +(cy + (u + v) * (RY / 2) - z).toFixed(2),
  ];
}

function poly(cy: number, coords: [number, number][], z = 0): string {
  return coords.map(([u, v]) => iso(cy, u, v, z).join(",")).join(" ");
}

function rectPath(
  cy: number,
  u0: number,
  v0: number,
  u1: number,
  v1: number,
  z = 0
): string {
  return poly(
    cy,
    [
      [u0, v0],
      [u1, v0],
      [u1, v1],
      [u0, v1],
    ],
    z
  );
}

function lineProps(
  cy: number,
  u0: number,
  v0: number,
  u1: number,
  v1: number,
  z = 0
) {
  const [x1, y1] = iso(cy, u0, v0, z);
  const [x2, y2] = iso(cy, u1, v1, z);
  return { x1, y1, x2, y2 };
}

function IsometricBox({
  cy,
  u0,
  v0,
  u1,
  v1,
  h,
  baseZ = 0,
  accentTop = false,
}: {
  cy: number;
  u0: number;
  v0: number;
  u1: number;
  v1: number;
  h: number;
  baseZ?: number;
  accentTop?: boolean;
}) {
  const top = rectPath(cy, u0, v0, u1, v1, baseZ + h);
  const [lx0, ly0] = iso(cy, u0, v1, baseZ + h);
  const [lx1, ly1] = iso(cy, u1, v1, baseZ + h);
  const [lx2, ly2] = iso(cy, u1, v1, baseZ);
  const [lx3, ly3] = iso(cy, u0, v1, baseZ);
  const [rx0, ry0] = iso(cy, u1, v0, baseZ + h);
  const [rx1, ry1] = iso(cy, u1, v1, baseZ + h);
  const [rx2, ry2] = iso(cy, u1, v1, baseZ);
  const [rx3, ry3] = iso(cy, u1, v0, baseZ);
  return (
    <g>
      <polygon
        points={`${lx0},${ly0} ${lx1},${ly1} ${lx2},${ly2} ${lx3},${ly3}`}
        className={styles.prismLeft}
      />
      <polygon
        points={`${rx0},${ry0} ${rx1},${ry1} ${rx2},${ry2} ${rx3},${ry3}`}
        className={styles.prismRight}
      />
      <polygon
        points={top}
        className={accentTop ? styles.prismTopAccent : styles.prismTop}
      />
    </g>
  );
}

function LayerArtwork({ id, cy }: { id: LayerId; cy: number }) {
  if (id === "interfaces") {
    return (
      <g className={styles.artwork}>
        {/* Outer UI viewport frame */}
        <polygon points={rectPath(cy, -0.84, -0.78, 0.84, 0.78)} className={styles.detailStroke} />
        {/* Window top bar */}
        <line {...lineProps(cy, -0.84, -0.5, 0.84, -0.5)} className={styles.detailHair} />
        {[-0.68, -0.54, -0.4].map((u, i) => {
          const [cx, y] = iso(cy, u, -0.64);
          return (
            <circle
              key={u}
              cx={cx}
              cy={y}
              r={i === 0 ? 2.2 : 1.7}
              className={i === 0 ? styles.accentFill : styles.detailDot}
            />
          );
        })}
        {/* Address/search hairline pill */}
        <line {...lineProps(cy, -0.14, -0.64, 0.66, -0.64)} className={styles.detailHair} />
        {/* Sidebar column */}
        <line {...lineProps(cy, -0.34, -0.5, -0.34, 0.78)} className={styles.detailHair} />
        {[-0.28, -0.06, 0.16, 0.38, 0.56].map((v, i) => (
          <line
            key={v}
            {...lineProps(cy, -0.72, v, i === 1 ? -0.46 : -0.48, v)}
            className={i === 1 ? styles.accentStrokeStrong : styles.detailHair}
          />
        ))}
        {/* Primary content pane (accented focus region) */}
        <polygon
          points={rectPath(cy, -0.2, -0.34, 0.68, 0.16)}
          className={styles.detailAccentPane}
        />
        {/* Typographic content bars inside pane */}
        <line {...lineProps(cy, -0.08, -0.18, 0.44, -0.18)} className={styles.detailStroke} />
        <line {...lineProps(cy, -0.08, 0.0, 0.26, 0.0)} className={styles.detailHair} />
        {/* Lower dual split cards */}
        <polygon points={rectPath(cy, -0.2, 0.28, 0.2, 0.64)} className={styles.detailFill} />
        <polygon points={rectPath(cy, 0.3, 0.28, 0.68, 0.64)} className={styles.detailFill} />
        <line {...lineProps(cy, -0.1, 0.46, 0.1, 0.46)} className={styles.detailHair} />
        <line {...lineProps(cy, 0.4, 0.46, 0.58, 0.46)} className={styles.detailHair} />
      </g>
    );
  }

  if (id === "execution") {
    return (
      <g className={styles.artwork}>
        {/* Three parallel Web Worker execution lanes (TS, Python, Java) */}
        {[-0.52, 0, 0.52].map((v, idx) => (
          <g key={v}>
            <line {...lineProps(cy, -0.82, v, 0.82, v)} className={styles.detailDash} />
            <circle cx={iso(cy, -0.78, v)[0]} cy={iso(cy, -0.78, v)[1]} r={2.2} className={styles.detailDot} />
            <circle cx={iso(cy, 0.78, v)[0]} cy={iso(cy, 0.78, v)[1]} r={idx === 1 ? 2.6 : 2.0} className={idx === 1 ? styles.accentFill : styles.detailDot} />
          </g>
        ))}
        {/* Trace frames across lanes */}
        <polygon points={rectPath(cy, -0.62, -0.66, -0.26, -0.38)} className={styles.detailFill} />
        <polygon points={rectPath(cy, -0.34, -0.16, 0.16, 0.16)} className={styles.detailHatch} />
        <polygon points={rectPath(cy, 0.28, -0.66, 0.62, -0.38)} className={styles.detailFill} />
        <polygon points={rectPath(cy, -0.52, 0.38, -0.1, 0.66)} className={styles.detailFill} />
        <polygon points={rectPath(cy, 0.18, 0.38, 0.58, 0.66)} className={styles.detailFill} />
        {/* Branching synchronization bridges */}
        <line {...lineProps(cy, -0.44, -0.38, -0.12, -0.16)} className={styles.accentStroke} />
        <line {...lineProps(cy, 0.08, 0.16, 0.38, 0.38)} className={styles.detailStroke} />
        <line {...lineProps(cy, -0.3, 0.38, -0.12, 0.16)} className={styles.detailHair} />
        {/* Active step indicator bar */}
        <polygon points={rectPath(cy, 0.3, -0.14, 0.62, 0.14)} className={styles.detailAccentPane} />
        <line {...lineProps(cy, -0.78, 0.82, 0.28, 0.82)} className={styles.accentStrokeStrong} />
        <line {...lineProps(cy, 0.28, 0.82, 0.78, 0.82)} className={styles.detailHair} />
      </g>
    );
  }

  if (id === "intelligence") {
    const coords = [-0.6, -0.2, 0.2, 0.6];
    const edges: [[number, number], [number, number], boolean][] = [
      [[-0.6, -0.6], [-0.2, -0.2], false],
      [[-0.6, -0.2], [-0.2, -0.2], true],
      [[-0.6, 0.2], [-0.2, 0.2], false],
      [[-0.2, -0.2], [0.2, -0.6], false],
      [[-0.2, -0.2], [0.2, 0.2], true],
      [[-0.2, 0.2], [0.2, -0.2], false],
      [[-0.2, 0.2], [0.2, 0.6], false],
      [[0.2, -0.2], [0.6, -0.2], false],
      [[0.2, 0.2], [0.6, -0.2], true],
      [[0.2, 0.2], [0.6, 0.2], false],
      [[0.2, 0.2], [0.6, 0.6], false],
      [[-0.2, -0.6], [0.2, -0.2], false],
    ];
    const hotNodes = new Set(["-0.2,-0.2", "0.2,0.2", "0.6,-0.2"]);
    return (
      <g className={styles.artwork}>
        {/* Subtle isometric grid guides */}
        {coords.map((c) => (
          <g key={c}>
            <line {...lineProps(cy, c, -0.72, c, 0.72)} className={styles.gridFaint} />
            <line {...lineProps(cy, -0.72, c, 0.72, c)} className={styles.gridFaint} />
          </g>
        ))}
        {/* Sparse weighted lattice edges */}
        {edges.map(([a, b, isHot], i) => (
          <line
            key={i}
            {...lineProps(cy, a[0], a[1], b[0], b[1])}
            className={isHot ? styles.accentStrokeStrong : styles.detailStroke}
          />
        ))}
        {/* Nodes + target rings */}
        {coords.map((u) =>
          coords.map((v) => {
            const [nx, ny] = iso(cy, u, v);
            const isHot = hotNodes.has(`${u},${v}`);
            return (
              <g key={`${u},${v}`}>
                {isHot && (
                  <ellipse
                    cx={nx}
                    cy={ny}
                    rx={8.5}
                    ry={4.2}
                    className={styles.accentRing}
                  />
                )}
                <circle
                  cx={nx}
                  cy={ny}
                  r={isHot ? 2.8 : 1.75}
                  className={isHot ? styles.accentFill : styles.detailDot}
                />
              </g>
            );
          })
        )}
      </g>
    );
  }

  // L.01 · Systems — extruded API, DB, and Event/Search blocks + dashed outbox bus
  return (
    <g className={styles.artwork}>
      {/* Orthogonal outbox bus connectors */}
      <polyline
        points={[
          iso(cy, -0.34, -0.34),
          iso(cy, -0.02, -0.34),
          iso(cy, -0.02, -0.18),
        ]
          .map((p) => p.join(","))
          .join(" ")}
        className={styles.detailDash}
        fill="none"
      />
      <polyline
        points={[
          iso(cy, 0.28, 0.06),
          iso(cy, 0.56, 0.06),
          iso(cy, 0.56, 0.24),
        ]
          .map((p) => p.join(","))
          .join(" ")}
        className={styles.accentDash}
        fill="none"
      />
      {/* Vermilion event packet marker along outbox wire */}
      <rect
        x={iso(cy, 0.48, 0.06)[0] - 2.6}
        y={iso(cy, 0.48, 0.06)[1] - 2.6}
        width={5.2}
        height={5.2}
        className={styles.accentFill}
      />
      {/* Extruded API Gateway block */}
      <IsometricBox cy={cy} u0={-0.74} v0={-0.58} u1={-0.34} v1={-0.14} h={11} />
      {/* Extruded Primary PostgreSQL stacked double prism */}
      <IsometricBox cy={cy} u0={-0.16} v0={-0.18} u1={0.28} v1={0.26} h={7} />
      <IsometricBox cy={cy} u0={-0.16} v0={-0.18} u1={0.28} v1={0.26} baseZ={8} h={7} accentTop />
      {/* Extruded Search / Event projection block */}
      <IsometricBox cy={cy} u0={0.34} v0={0.24} u1={0.76} v1={0.66} h={8} />
      {/* Small auxiliary ledger tick cluster */}
      <line {...lineProps(cy, -0.72, 0.42, -0.34, 0.42)} className={styles.detailStroke} />
      <line {...lineProps(cy, -0.72, 0.56, -0.44, 0.56)} className={styles.detailHair} />
      <line {...lineProps(cy, -0.72, 0.7, -0.52, 0.7)} className={styles.detailHair} />
    </g>
  );
}

export function EngineeringInLayers() {
  const [selectedId, setSelectedId] = useState<LayerId>("interfaces");
  const [hoveredId, setHoveredId] = useState<LayerId | null>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [reducedMotion, setReducedMotion] = useState(false);
  const [showInteractive, setShowInteractive] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const svgRefs = useRef<(SVGGElement | null)[]>([]);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const widthMq = window.matchMedia("(min-width: 768px)");
    const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");

    const sync = () => {
      setShowInteractive(widthMq.matches);
      setReducedMotion(motionMq.matches);
      if (!widthMq.matches) {
        setHoveredId(null);
        setTilt({ x: 0, y: 0 });
      }
    };
    sync();

    widthMq.addEventListener?.("change", sync);
    motionMq.addEventListener?.("change", sync);
    return () => {
      widthMq.removeEventListener?.("change", sync);
      motionMq.removeEventListener?.("change", sync);
    };
  }, []);

  const focusId = hoveredId ?? selectedId;
  const activeLayer =
    LAYERS.find((layer) => layer.id === focusId) ?? LAYERS[0];

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!showInteractive || reducedMotion || e.pointerType !== "mouse" || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx, y: ny });
  };

  const handlePointerLeave = () => {
    setHoveredId(null);
    setTilt({ x: 0, y: 0 });
  };

  const handleKeyDown = (
    e: React.KeyboardEvent,
    idx: number,
    source: "tab" | "svg"
  ) => {
    let nextIdx = -1;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      nextIdx = (idx + 1) % LAYERS.length;
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      nextIdx = (idx - 1 + LAYERS.length) % LAYERS.length;
    } else if (source === "svg" && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      setSelectedId(LAYERS[idx].id);
      return;
    }
    if (nextIdx !== -1) {
      const target = LAYERS[nextIdx];
      setSelectedId(target.id);
      if (source === "tab") {
        tabRefs.current[nextIdx]?.focus();
      } else {
        svgRefs.current[nextIdx]?.focus();
      }
    }
  };

  // Vertical corner anchor lines (exploded assembly plumb guides)
  const corners: [number, number][] = [
    [-1, -1],
    [1, -1],
    [1, 1],
    [-1, 1],
  ];

  // Reverse paint order so L.01 sits underneath L.04 cleanly
  const paintOrder = [...LAYERS].reverse();

  return (
    <figure
      className={styles.figure}
      aria-labelledby="layers-title"
    >
      {/* Minimal editorial header directly on canvas — no box frame */}
      <div className={styles.figHeader}>
        <div className={styles.figTitleWrap}>
          <span className={styles.figNum}>FIG. 01</span>
          <span className={styles.figDash} aria-hidden="true">
            —
          </span>
          <figcaption id="layers-title" className={styles.figTitle}>
            Engineering in Layers
          </figcaption>
        </div>
        <span className={styles.figMeta}>ISO · 30°</span>
      </div>

      {/* Seamless axonometric SVG stage */}
      <div
        ref={stageRef}
        className={styles.stage}
        onPointerMove={showInteractive && !reducedMotion ? handlePointerMove : undefined}
        onPointerLeave={showInteractive ? handlePointerLeave : undefined}
      >
        <svg
          viewBox="0 0 540 478"
          className={styles.svg}
          role="img"
          aria-label="Exploded axonometric diagram of four engineering layers: Interfaces, Execution, Intelligence, and Systems."
        >
          <defs>
            <pattern
              id="eil-hatch"
              width="6"
              height="6"
              patternTransform="rotate(45 0 0)"
              patternUnits="userSpaceOnUse"
            >
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="6"
                stroke="currentColor"
                strokeWidth="1.2"
              />
            </pattern>
          </defs>

          {/* Subtle isometric ground datum grid below L.01 */}
          <g className={styles.groundGrid} aria-hidden="true">
            {[-1.2, -0.6, 0, 0.6, 1.2].map((g) => (
              <g key={g}>
                <line
                  {...lineProps(416, g, -1.2, g, 1.2)}
                  className={styles.groundLine}
                />
                <line
                  {...lineProps(416, -1.2, g, 1.2, g)}
                  className={styles.groundLine}
                />
              </g>
            ))}
          </g>

          {/* Vertical dashed assembly alignment guides through corners */}
          <g aria-hidden="true">
            {corners.map(([u, v], idx) => {
              const [x1, y1] = iso(78, u, v);
              const [x2, y2] = iso(414, u, v);
              return (
                <line
                  key={idx}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  className={styles.plumbGuide}
                />
              );
            })}
            {/* Top and bottom datum registration ticks */}
            <path
              d={`M ${CX - 6} 26 H ${CX + 6} M ${CX} 20 V 32`}
              className={styles.crosshair}
            />
            <path
              d={`M ${CX - 6} 462 H ${CX + 6} M ${CX} 456 V 468`}
              className={styles.crosshair}
            />
          </g>

          {/* Four exploded isometric layers (bottom to top) */}
          {paintOrder.map((layer) => {
            const logicalIdx = LAYERS.findIndex((l) => l.id === layer.id);
            const focusIdx = LAYERS.findIndex((l) => l.id === focusId);
            const isActive = layer.id === focusId;
            const isHoverDim = hoveredId !== null && hoveredId !== layer.id;

            // Subtle physical separation when hovering or selecting
            let explodeY = 0;
            if (hoveredId !== null) {
              if (layer.id === hoveredId) explodeY = -7;
              else if (logicalIdx < focusIdx) explodeY = -5;
              else explodeY = 5;
            } else if (isActive) {
              explodeY = -3;
            }

            // Ultra-subtle pointer parallax scaled by layer height
            const px = reducedMotion ? 0 : +(tilt.x * (layer.depthIndex * 2.2)).toFixed(2);
            const py = reducedMotion ? 0 : +(tilt.y * (layer.depthIndex * 1.4)).toFixed(2);

            const [rxPt, ryPt] = iso(layer.cy, 1, -1, 0);
            const leaderEndX = 374;

            return (
              <g
                key={layer.id}
                ref={(el) => {
                  svgRefs.current[logicalIdx] = el;
                }}
                role="button"
                tabIndex={0}
                aria-pressed={selectedId === layer.id}
                aria-label={`${layer.code} ${layer.title}: ${layer.subtitle}`}
                onClick={() => setSelectedId(layer.id)}
                onMouseEnter={() => setHoveredId(layer.id)}
                onMouseLeave={() => setHoveredId(null)}
                onFocus={() => setHoveredId(layer.id)}
                onBlur={() => setHoveredId(null)}
                onKeyDown={(e) => handleKeyDown(e, logicalIdx, "svg")}
                className={`${styles.layerGroup} ${
                  isActive ? styles.layerGroupActive : ""
                } ${isHoverDim ? styles.layerGroupDim : ""}`}
                style={{
                  transform: `translate3d(${px}px, ${explodeY + py}px, 0)`,
                }}
              >
                {/* Left slab thickness edge */}
                <polygon
                  points={`${iso(layer.cy, -1, 1, 0).join(",")} ${iso(layer.cy, 1, 1, 0).join(",")} ${iso(layer.cy, 1, 1, -SLAB_H).join(",")} ${iso(layer.cy, -1, 1, -SLAB_H).join(",")}`}
                  className={styles.slabLeft}
                />
                {/* Right slab thickness edge */}
                <polygon
                  points={`${iso(layer.cy, 1, -1, 0).join(",")} ${iso(layer.cy, 1, 1, 0).join(",")} ${iso(layer.cy, 1, 1, -SLAB_H).join(",")} ${iso(layer.cy, 1, -1, -SLAB_H).join(",")}`}
                  className={styles.slabRight}
                />
                {/* Top isometric plate */}
                <polygon
                  points={rectPath(layer.cy, -1, -1, 1, 1, 0)}
                  className={styles.slabTop}
                />

                {/* Unique discipline artwork */}
                <LayerArtwork id={layer.id} cy={layer.cy} />

                {/* Minimal corner index mark on slab */}
                <circle
                  cx={rxPt}
                  cy={ryPt}
                  r={isActive ? 3.2 : 2.1}
                  className={isActive ? styles.accentFill : styles.leaderDot}
                />

                {/* Leader line to Swiss right-hand editorial annotation */}
                <line
                  x1={rxPt + 5}
                  y1={ryPt}
                  x2={leaderEndX}
                  y2={ryPt}
                  className={styles.leaderLine}
                />
                <text
                  x={leaderEndX + 10}
                  y={ryPt - 3}
                  className={styles.labelCode}
                >
                  {layer.code}
                </text>
                <text
                  x={leaderEndX + 10}
                  y={ryPt + 14}
                  className={styles.labelTitle}
                >
                  {layer.title}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Minimal borderless active-layer specification readout */}
      <div className={styles.readout}>
        <div className={styles.tabs} role="tablist" aria-label="Select engineering layer">
          {LAYERS.map((layer, idx) => {
            const isSelected = layer.id === selectedId;
            return (
              <button
                key={layer.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                type="button"
                role="tab"
                tabIndex={isSelected ? 0 : -1}
                aria-selected={isSelected}
                onClick={() => setSelectedId(layer.id)}
                onMouseEnter={() => setHoveredId(layer.id)}
                onMouseLeave={() => setHoveredId(null)}
                onKeyDown={(e) => handleKeyDown(e, idx, "tab")}
                className={`${styles.tabBtn} ${
                  isSelected ? styles.tabBtnActive : ""
                }`}
              >
                <span className={styles.tabCode}>{layer.code}</span>
                <span>{layer.title}</span>
              </button>
            );
          })}
        </div>

        <div className={styles.detailPanel} role="tabpanel" aria-live="polite">
          <p className={styles.detailDesc}>{activeLayer.description}</p>
          <div className={styles.detailBottom}>
            <span className={styles.detailTech}>
              {activeLayer.technologies.join(" · ")}
            </span>
            <Link href={activeLayer.projectHref} className={styles.detailLink}>
              {activeLayer.projectLabel}
              <ArrowRight size={13} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </figure>
  );
}
