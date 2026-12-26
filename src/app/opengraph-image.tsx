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
          backgroundColor: "#EFE9E4",
          color: "#141414",
          padding: "72px 80px",
          border: "8px solid #141414",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "10px",
              backgroundColor: "#FF8A00",
              color: "#141414",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 26,
              fontWeight: 900,
            }}
          >
            PD
          </div>
          <div
            style={{
              fontSize: 22,
              fontWeight: 700,
              color: "#141414",
            }}
          >
            Open to AI/ML &amp; Data Science internships
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <div
            style={{
              fontSize: 82,
              fontWeight: 900,
              letterSpacing: "-0.03em",
              textTransform: "uppercase",
              color: "#141414",
              lineHeight: 0.92,
            }}
          >
            PURUSOTTAM DASH
          </div>
          <div
            style={{
              fontSize: 34,
              fontWeight: 700,
              color: "#453f3a",
            }}
          >
            AI/ML Engineering Student • ITER, SOA University
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "2px solid rgba(20, 20, 20, 0.2)",
            paddingTop: "24px",
            fontSize: 22,
            fontWeight: 600,
            color: "#141414",
          }}
        >
          <div>purusottamdash.vercel.app</div>
          <div>github.com/puruxai</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
