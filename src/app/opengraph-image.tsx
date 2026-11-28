import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.brand.name}, création de sites internet à Anglet`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#f6f5f1", color: "#121212" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 30 }}>
          <div style={{ display: "flex", width: 56, height: 56, borderRadius: 56, background: "#121212", color: "#f6f5f1", alignItems: "center", justifyContent: "center", fontSize: 26, fontStyle: "italic" }}>bs</div>
          {siteConfig.brand.name}
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 88, lineHeight: 1.02, letterSpacing: -3 }}>
          <span>Je code des sites et</span>
          <span style={{ display: "flex" }}>des applis depuis&nbsp;<span style={{ color: "#ec4a17" }}>Anglet.</span></span>
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#6b6862" }}>Sites vitrines et applications web · Anglet, Bayonne, Biarritz</div>
      </div>
    ),
    size,
  );
}
