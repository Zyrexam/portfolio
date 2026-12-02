import { ImageResponse } from "next/og";

export const alt = "Mohit Kumar, aspiring software development engineer";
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
          background: "#dccdaf",
          color: "#26211a",
          padding: "80px",
          borderTop: "8px solid #d83601",
        }}
      >
        <div style={{ fontSize: 22, color: "#5c5345" }}>mohitkumar-six.vercel.app</div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: "-0.04em", lineHeight: 1 }}>
            Mohit Kumar
          </div>
          <div style={{ fontSize: 32, color: "#5c5345" }}>
            Aspiring software development engineer, backend and AI systems
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: 32,
            borderTop: "1px solid rgba(38,33,26,0.25)",
            paddingTop: 20,
            fontSize: 20,
            color: "#5c5345",
          }}
        >
          <span>Distributed systems</span>
          <span>Agentic AI</span>
          <span>Applied AI</span>
        </div>
      </div>
    ),
    size
  );
}
