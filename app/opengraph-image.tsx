import { ImageResponse } from "next/og";

export const alt =
  "Faizan Pathan – Full Stack Web Developer Portfolio (React.js, Next.js, TypeScript, Node.js)";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          backgroundColor: "#050505",
          backgroundImage:
            "radial-gradient(circle at 80% 20%, rgba(255,255,255,0.08) 0%, rgba(5,5,5,0) 55%)",
          color: "#f5f5f5",
          fontFamily: "sans-serif",
          border: "1px solid #1a1a1a",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              fontSize: 22,
              letterSpacing: "0.22em",
              color: "#888888",
              textTransform: "uppercase",
            }}
          >
            FAIZAN.DEV — PORTFOLIO
          </div>
          <div
            style={{
              display: "flex",
              padding: "8px 18px",
              borderRadius: 999,
              border: "1px solid rgba(255,255,255,0.18)",
              fontSize: 16,
              letterSpacing: "0.18em",
              color: "#d4d4d4",
              textTransform: "uppercase",
            }}
          >
            INDIA
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              display: "flex",
              fontSize: 84,
              fontWeight: 900,
              letterSpacing: "-0.04em",
              lineHeight: 0.95,
              textTransform: "uppercase",
              color: "#f5f5f5",
            }}
          >
            FAIZAN PATHAN
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 34,
              fontWeight: 700,
              letterSpacing: "0.04em",
              textTransform: "uppercase",
              color: "#a3a3a3",
            }}
          >
            FULL STACK WEB DEVELOPER
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #1f1f1f",
            paddingTop: 28,
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 20,
              letterSpacing: "0.08em",
              color: "#888888",
            }}
          >
            React.js · Next.js · TypeScript · Node.js · PostgreSQL · MongoDB
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 18,
              color: "#f5f5f5",
              letterSpacing: "0.06em",
            }}
          >
            pathan-faizan-portfolio.vercel.app
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
