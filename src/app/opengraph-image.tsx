import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site";

export const alt = `${siteConfig.name} — Full Stack Developer in Nigeria`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          color: "#fff",
          background: "linear-gradient(135deg, #0a0812 0%, #3b0a6b 55%, #a21caf 100%)",
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: 8, color: "#d8b4fe", textTransform: "uppercase" }}>
          Lagos, Nigeria
        </div>
        <div style={{ fontSize: 84, fontWeight: 800, lineHeight: 1.05, marginTop: 24 }}>
          {siteConfig.name}
        </div>
        <div style={{ fontSize: 40, marginTop: 28, color: "#f5d0fe" }}>
          Full Stack Developer — Websites, Apps & AI Tools
        </div>
        <div style={{ fontSize: 26, marginTop: 48, color: "rgba(255,255,255,0.7)" }}>
          Next.js · React · TypeScript · Supabase
        </div>
      </div>
    ),
    { ...size }
  );
}
