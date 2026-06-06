import { ImageResponse } from "next/og";

export const alt = "Khushal Dangar - CS & AI Builder";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "68px 76px",
        color: "#f4f4f5",
        background:
          "radial-gradient(circle at 85% 20%, rgba(139,248,210,0.16), transparent 32%), #080a0a",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "14px",
          color: "#8bf8d2",
          fontSize: 19,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
        }}
      >
        <span
          style={{
            width: 10,
            height: 10,
            borderRadius: 999,
            background: "#8bf8d2",
          }}
        />
        CS & AI / Product Builder
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            display: "flex",
            fontSize: 108,
            fontWeight: 700,
            letterSpacing: "-0.065em",
            lineHeight: 0.95,
          }}
        >
          Khushal Dangar
          <span style={{ color: "#8bf8d2" }}>.</span>
        </div>
        <div
          style={{
            display: "flex",
            maxWidth: 850,
            marginTop: 34,
            color: "#a1a1aa",
            fontSize: 29,
            lineHeight: 1.4,
          }}
        >
          Building useful products, AI tools, and internet-native projects.
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          color: "#52525b",
          fontSize: 18,
        }}
      >
        <span>khushaldangar</span>
        <span>Next.js / TypeScript</span>
      </div>
    </div>,
    size,
  );
}
