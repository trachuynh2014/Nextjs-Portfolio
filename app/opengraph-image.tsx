import { ImageResponse } from "next/server";

export const runtime = "edge";
export const alt = "Trac (Finn) Huynh — AI Automation & Integration Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "80px",
        background: "#ffffff",
        color: "#0a0a0a",
        fontSize: 28,
      }}
    >
      <div
        style={{
          display: "flex",
          fontSize: 22,
          letterSpacing: 2,
          color: "#737373",
          textTransform: "uppercase",
          marginBottom: 24,
        }}
      >
        AI Automation & Integration Engineer
      </div>
      <div style={{ display: "flex", fontSize: 64, lineHeight: 1.15 }}>
        I connect the systems your business already runs on, and put AI to
        work between them.
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 26,
          color: "#8a877d",
          marginTop: 32,
        }}
      >
        Trac (Finn) Huynh — Toronto
      </div>
    </div>,
    { ...size },
  );
}
