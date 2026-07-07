import { ImageResponse } from "next/server";

export const runtime = "edge";
export const alt = "Finn Huynh — Software Engineer, Integrations";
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
        background: "#0c0c0d",
        color: "#f2efe7",
        fontSize: 28,
      }}
    >
      <div
        style={{
          display: "flex",
          fontSize: 22,
          letterSpacing: 2,
          color: "#80b6a1",
          textTransform: "uppercase",
          marginBottom: 24,
        }}
      >
        Software Engineer, Integrations · ServiceNow (Armis)
      </div>
      <div style={{ display: "flex", fontSize: 64, lineHeight: 1.15 }}>
        Building the quiet infrastructure that lets enterprise systems talk to
        each other.
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 26,
          color: "#8a877d",
          marginTop: 32,
        }}
      >
        Finn Huynh — Toronto
      </div>
    </div>,
    { ...size },
  );
}
