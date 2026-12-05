import { ImageResponse } from "next/og";

// Open Graph share image for the homepage, generated at build time.
// 1200×630, clean design using only Wajid Ali's name, role and stack.
export const alt = "Wajid Ali — Full Stack Developer";
export const size = {
  width: 1200,
  height: 630,
};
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
          justifyContent: "center",
          padding: "72px 80px",
          background: "#09090b",
          color: "#fafafa",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            width: 72,
            height: 6,
            background: "#4f46e5",
            borderRadius: 3,
            marginBottom: 32,
          }}
        />
        <div style={{ fontSize: 92, fontWeight: 700, lineHeight: 1.05 }}>
          Wajid Ali
        </div>
        <div
          style={{
            fontSize: 46,
            fontWeight: 600,
            color: "#818cf8",
            marginTop: 16,
          }}
        >
          Full Stack Developer
        </div>
        <div style={{ fontSize: 28, color: "#a1a1aa", marginTop: 28 }}>
          Next.js • React • TypeScript • Node.js • MongoDB
        </div>
        <div
          style={{
            fontSize: 26,
            color: "#71717a",
            marginTop: 56,
          }}
        >
          devwajidpro.com
        </div>
      </div>
    ),
    { ...size },
  );
}
