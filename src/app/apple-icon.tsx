import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#0b0b0c", color: "#edeae3", fontSize: 86, fontStyle: "italic", position: "relative" }}>
        bs
        <div style={{ position: "absolute", right: 30, top: 30, width: 26, height: 26, borderRadius: 26, background: "#ff6a3d" }} />
      </div>
    ),
    size,
  );
}
