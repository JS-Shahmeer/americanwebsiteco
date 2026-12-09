import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name}: web design, SEO and AEO agency`;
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
          justifyContent: "space-between",
          padding: 72,
          background: "linear-gradient(135deg, #000000 0%, #121212 60%, #3b4708 100%)",
          color: "white",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 32, fontWeight: 700 }}>
          <div style={{ width: 20, height: 20, borderRadius: 999, background: "#c9f31d" }} />
          {site.name}
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 76, fontWeight: 800, lineHeight: 1.05 }}>
          <span>Websites built to</span>
          <span style={{ color: "#d9ff4a" }}>rank, convert and grow.</span>
        </div>
        <div style={{ fontSize: 28, opacity: 0.8 }}>Web Design · Development · SEO · GEO · AEO</div>
      </div>
    ),
    size,
  );
}
