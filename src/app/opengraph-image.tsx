import { ImageResponse } from "next/og";

export const alt = "Purusottam Dash — AI/ML Engineering Student";

export const size = {
  width: 1200,
  height: 630,
};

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
          backgroundColor: "#0b0f14",
          color: "#f1f5f9",
          padding: "72px 80px",
          border: "1px solid #1e293b",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            fontSize: 24,
            fontWeight: 600,
            color: "#38bdf8",
          }}
        >
          Open to AI/ML and Data Science internships
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: 72,
              fontWeight: 700,
              letterSpacing: "-0.02em",
              color: "#f1f5f9",
              lineHeight: 1.1,
            }}
          >
            Purusottam Dash
          </div>
          <div
            style={{
              fontSize: 34,
              fontWeight: 500,
              color: "#cbd5e1",
            }}
          >
            AI/ML Engineering Student
          </div>
          <div
            style={{
              fontSize: 24,
              color: "#94a3b8",
              maxWidth: "880px",
              lineHeight: 1.45,
            }}
          >
            B.Tech CSE (AI &amp; ML) at ITER, SOA University • Deep Learning, Computer Vision, and Full-Stack AI Projects
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #1e293b",
            paddingTop: "28px",
            fontSize: 22,
            color: "#94a3b8",
          }}
        >
          <div>purusottamdash.vercel.app</div>
          <div style={{ color: "#38bdf8" }}>github.com/puruxai</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
