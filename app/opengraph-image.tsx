import { ImageResponse } from "next/og";

export const alt = "Mohit Kumar, backend and distributed systems engineer";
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
          backgroundColor: "#0a0a0a",
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.051) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.051) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          color: "#fafafa",
          padding: "80px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 22,
            color: "#a1a1a1",
            fontFamily: "monospace",
          }}
        >
          <span style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span
              style={{
                width: 12,
                height: 12,
                borderRadius: 9999,
                backgroundColor: "#34d399",
                display: "flex",
              }}
            />
            mohitkumar-six.vercel.app
          </span>
          <span>IIT JODHPUR &apos;26</span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 16,
            padding: "40px",
            borderRadius: 18,
            border: "1px solid rgba(255,255,255,0.2)",
            backgroundColor: "rgba(0,0,0,0.3)",
            boxShadow: "0 0 0 1px rgba(255,255,255,0.1)",
          }}
        >
          <div
            style={{
              fontSize: 96,
              fontWeight: 700,
              letterSpacing: "-0.04em",
              lineHeight: 1,
            }}
          >
            Mohit Kumar
          </div>
          <div style={{ fontSize: 32, color: "#a1a1a1" }}>
            Backend and distributed systems engineer
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: 32,
            borderTop: "1px solid rgba(255,255,255,0.1)",
            paddingTop: 20,
            fontSize: 20,
            color: "#a1a1a1",
            fontFamily: "monospace",
          }}
        >
          <span style={{ color: "#6ee7b7" }}>IDEMPOTENT</span>
          <span>·</span>
          <span style={{ color: "#6ee7b7" }}>ORDERED</span>
          <span>·</span>
          <span style={{ color: "#6ee7b7" }}>RESUMABLE</span>
        </div>
      </div>
    ),
    size
  );
}
