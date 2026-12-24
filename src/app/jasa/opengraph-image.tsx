import { ImageResponse } from "next/og";
import { site } from "@/content/site";

// Social preview for /jasa, in the same layout as the homepage image.
export const alt = "Karyamu udah bagus. Web-nya aku yang bikinin.";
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
        <div style={{ display: "flex", flexDirection: "column", fontSize: 92, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2, whiteSpace: "nowrap" }}>
          <div style={{ display: "flex", gap: 28 }}>
            <span style={{ flexShrink: 0 }}>KARYAMU UDAH</span>
            <span style={{ color: "#0051FF" }}>BAGUS.</span>
          </div>
          <div style={{ display: "flex" }}>WEB-NYA AKU YANG</div>
          <div style={{ display: "flex" }}>
            <span style={{ display: "flex", background: "#8CFF00", padding: "4px 18px" }}>BIKININ.</span>
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#555555" }}>
          Web portofolio buat fotografer dan videografer
        </div>
      </div>
    ),
    size,
  );
}
