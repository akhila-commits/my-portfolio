import { ImageResponse } from "next/og";

export const dynamic = "force-static";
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
          justifyContent: "center",
          padding: "72px",
          backgroundColor: "#0A0A0F",
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          color: "#EDEDF5",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            width: "96px",
            height: "6px",
            borderRadius: "9999px",
            background: "linear-gradient(90deg, #22D3EE, #818CF8)",
            marginBottom: "28px",
          }}
        />
        <div
          style={{
            fontSize: "68px",
            fontWeight: 800,
            letterSpacing: "-0.03em",
            lineHeight: 1.1,
          }}
        >
          Akhila Fernando
        </div>
        <div
          style={{
            marginTop: "20px",
            fontSize: "28px",
            color: "#9496AA",
            lineHeight: 1.4,
          }}
        >
          Data Science Undergraduate | Data Analyst | Founder at MarkTech
        </div>
        <div
          style={{
            marginTop: "48px",
            fontSize: "20px",
            color: "#22D3EE",
          }}
        >
          mark-tech.dev · github.com/akhila-commits
        </div>
      </div>
    ),
    { ...size },
  );
}
