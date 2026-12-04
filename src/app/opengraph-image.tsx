import { ImageResponse } from "next/og";

export const alt = "Jeffrey Lan — Design Engineer in Palo Alto";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex", flexDirection: "column", justifyContent: "space-between",
          width: "100%", height: "100%", padding: "72px 80px",
          background: "#171717", color: "#f5f5f5",
          border: "1px solid #404040",
        }}
      >
        <div style={{ display: "flex", fontSize: 26, color: "#a3a3a3" }}>jeffbl.dev</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 88, fontWeight: 700 }}>Jeffrey Lan</div>
          <div style={{ fontSize: 36, color: "#d4d4d4" }}>Design engineer in Palo Alto.</div>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#a3a3a3" }}>
          Web · Mobile · Desktop
        </div>
      </div>
    ),
    size
  );
}
