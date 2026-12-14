import { ImageResponse } from "next/og";

export const alt = "Gyanvistara — Teach more. Prepare less.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#0e0f11", color: "#f3f3f4" }}>
        <div style={{ fontSize: 34, color: "#8a8e96" }}>Gyanvistara</div>
        <div style={{ fontSize: 118, fontWeight: 600, lineHeight: 1.02, letterSpacing: -5, marginTop: 24, display: "flex", flexDirection: "column" }}>
          <span>Teach more.</span>
          <span style={{ color: "#8a8e96" }}>Prepare less.</span>
        </div>
        <div style={{ fontSize: 34, color: "#7d818a", marginTop: 36 }}>The AI teaching assistant for Indian schools</div>
      </div>
    ),
    size,
  );
}
