import { ImageResponse } from "next/og";
import { site } from "@/content/site";

// Social preview for the homepage and any route without its own image.
// Rendered at build time from the hero's own words and the brand palette: no stock art.
export const alt = `${site.name}: building for the web, exploring Web3.`;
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
          padding: "64px 72px",
          background: "#FAFAF8",
          color: "#090909",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 30, fontWeight: 600 }}>
          <div style={{ width: 14, height: 14, borderRadius: 7, background: "#0051FF" }} />
          {site.name}
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 120, fontWeight: 700, lineHeight: 0.95, letterSpacing: -4 }}>
          <div style={{ display: "flex" }}>BUILDING FOR THE</div>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 36 }}>
            <span style={{ color: "#0051FF" }}>WEB.</span>
            <span
              style={{
                display: "flex",
                fontSize: 44,
                letterSpacing: -1,
                background: "#8CFF00",
                padding: "10px 18px",
                marginBottom: 14,
              }}
            >
              Exploring Web3.
            </span>
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#555555" }}>{site.description}</div>
      </div>
    ),
    size,
  );
}
