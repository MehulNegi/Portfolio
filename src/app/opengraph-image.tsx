import { ImageResponse } from "next/og";

export const alt = "Mehul Pundir Negi — Computer Science Undergraduate & Student Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 84px",
          backgroundColor: "#f3f1e9",
          color: "#171714",
          fontFamily: "sans-serif",
          borderBottom: "10px solid #c63829",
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
                width: "44px",
                height: "44px",
                backgroundColor: "#c63829",
                color: "#fcfbf7",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "24px",
                fontWeight: 700,
              }}
            >
              銘
            </div>
            <span style={{ fontSize: "24px", fontWeight: 600 }}>
              Mehul Negi
            </span>
          </div>
          <span style={{ fontSize: "18px", color: "#595750" }}>
            Bangalore, India
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "68px",
              fontWeight: 700,
              lineHeight: 1.04,
              letterSpacing: "-0.03em",
              maxWidth: "940px",
            }}
          >
            Software built to make complex systems clear.
          </div>
          <div style={{ fontSize: "26px", color: "#595750", maxWidth: "840px" }}>
            Browser runtimes, event-driven backends, local-first AI tools, and
            open-source software.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "18px",
            color: "#595750",
            borderTop: "1px solid rgba(23,23,20,0.2)",
            paddingTop: "24px",
          }}
        >
          <span>AlgoLab · Shelf-Sync · Next-Bench · AniView</span>
          <span style={{ color: "#c63829", fontWeight: 600 }}>
            github.com/MehulNegi
          </span>
        </div>
      </div>
    ),
    size
  );
}
