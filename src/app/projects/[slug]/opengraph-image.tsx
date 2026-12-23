import { ImageResponse } from "next/og";
import { PROJECTS } from "@/data/portfolio";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export default async function ProjectOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = PROJECTS.findIndex((p) => p.slug === slug);
  const project = PROJECTS[idx];

  const caseNum = String(Math.max(idx, 0) + 1).padStart(2, "0");
  const title = project?.name ?? "Case Study";
  const tagline = project?.tagline ?? "Engineering case study by Mehul Negi.";
  const stackLine = project?.stack.slice(0, 5).join(" · ") ?? "";
  const repoSlug = project?.repoSlug ?? "MehulNegi";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "70px 84px",
          backgroundColor: "#f3f0e6",
          color: "#151412",
          fontFamily: "sans-serif",
          borderBottom: "10px solid #c83324",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "42px",
                height: "42px",
                backgroundColor: "#c83324",
                color: "#fcfbf6",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "22px",
                fontWeight: 700,
              }}
            >
              銘
            </div>
            <span style={{ fontSize: "22px", fontWeight: 600 }}>
              Mehul Negi
            </span>
          </div>
          <span style={{ fontSize: "18px", color: "#c83324", fontWeight: 700 }}>
            CASE {caseNum} · {repoSlug}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "76px",
              fontWeight: 700,
              lineHeight: 1.02,
              letterSpacing: "-0.03em",
            }}
          >
            {title}
          </div>
          <div style={{ fontSize: "26px", color: "#535048", maxWidth: "920px", lineHeight: 1.38 }}>
            {tagline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "18px",
            color: "#535048",
            borderTop: "1px solid rgba(21,20,18,0.2)",
            paddingTop: "22px",
          }}
        >
          <span>{stackLine}</span>
          <span style={{ color: "#c83324", fontWeight: 600 }}>
            mehulnegi.dev/projects/{slug}
          </span>
        </div>
      </div>
    ),
    size
  );
}
