import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

// Brand logo (white and lime on transparent) inlined for the share image.
const logoSrc = `data:image/png;base64,${readFileSync(join(process.cwd(), "public/logo.png")).toString("base64")}`;

// Space Grotesk (SIL Open Font License, see src/assets/fonts/OFL-LICENSE.txt), the site's display font.
const fontDir = join(process.cwd(), "src/assets/fonts");
const fonts = [
  { name: "Space Grotesk", data: readFileSync(join(fontDir, "space-grotesk-latin-500-normal.woff")), weight: 500 as const, style: "normal" as const },
  { name: "Space Grotesk", data: readFileSync(join(fontDir, "space-grotesk-latin-700-normal.woff")), weight: 700 as const, style: "normal" as const },
];

/** Shortens text at a word boundary. */
export function clip(text: string, max = 95) {
  if (text.length <= max) return text;
  return `${text.slice(0, text.lastIndexOf(" ", max)).replace(/[,.;:]$/, "")}...`;
}

/** Branded 1200x630 share image used by every page's opengraph-image file. */
export function ogImage({ eyebrow, title, accent, footer }: { eyebrow: string; title: string; accent?: string; footer?: string }) {
  const long = `${title} ${accent ?? ""}`.length > 42;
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
          fontFamily: "Space Grotesk",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 30, fontWeight: 700 }}>
          {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
          <img src={logoSrc} width={300} height={55} />
          <div style={{ display: "flex", fontSize: 24, fontWeight: 600, color: "#c9f31d", border: "2px solid #c9f31d", borderRadius: 999, padding: "8px 22px" }}>
            {eyebrow}
          </div>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", fontSize: long ? 64 : 84, fontWeight: 700, lineHeight: 1.05, letterSpacing: -1 }}>
          <span>{title}</span>
          {accent && <span style={{ color: "#d9ff4a", marginLeft: 20 }}>{accent}</span>}
        </div>
        <div style={{ display: "flex", fontSize: 26, fontWeight: 500, opacity: 0.8 }}>{footer ?? "Website · SEO · Social Media · AI · CRM"}</div>
      </div>
    ),
    { ...ogSize, fonts },
  );
}
