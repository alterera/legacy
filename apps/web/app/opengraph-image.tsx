import { ImageResponse } from "next/og";
import { MARK_PATH } from "@/components/brand/Logo";

export const alt = "Alterera Networks: software, AI and cloud for growing businesses";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social preview in the new brand: black, white type, one red mark. */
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
          padding: "72px 80px",
          background: "#0a0a0a",
          color: "#f4f4f4",
          backgroundImage: "radial-gradient(circle at 85% 0%, rgba(224,40,46,0.28), transparent 55%)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="64" height="64" viewBox="0 0 32 32">
            <rect width="32" height="32" rx="9" fill="#e0282e" />
            <path d={MARK_PATH} fill="#fff" fillRule="evenodd" />
          </svg>
          <span style={{ fontSize: 34, fontWeight: 600, letterSpacing: -0.5 }}>Alterera Networks</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <span style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.02, letterSpacing: -3, maxWidth: 940 }}>
            Software, AI and cloud for growing businesses.
          </span>
          <span style={{ fontSize: 28, color: "#a8a8a8" }}>alterera.net · Guwahati, India</span>
        </div>
      </div>
    ),
    size,
  );
}
