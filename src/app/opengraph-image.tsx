import { ImageResponse } from "next/og";
import { brandMarkSvg } from "@/lib/brand";

const MARK_SRC = `data:image/svg+xml;base64,${Buffer.from(brandMarkSvg()).toString("base64")}`;

export const alt = "JadoeFromTheTrap — official website";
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
          background: "#0b0b0d",
          color: "#f5f3ef",
          padding: "52px 60px",
          fontFamily: "Arial, Helvetica, sans-serif",
          position: "relative",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 21, letterSpacing: 4 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <img src={MARK_SRC} width={72} height={72} alt="" />
            <span style={{ color: "#f2b33d" }}>HIP-HOP · SINCE 2022</span>
          </div>
          <span style={{ color: "#a6a6b0" }}>OFFICIAL WEBSITE</span>
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 196, lineHeight: 0.84, fontWeight: 900, letterSpacing: -6 }}>JADOE</span>
            <span style={{ fontSize: 118, lineHeight: 0.9, fontWeight: 900, letterSpacing: -3, color: "#f5f3ef" }}>
              FROMTHETRAP<span style={{ color: "#ff3b3f" }}>.</span>
            </span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 10, paddingBottom: 8 }}>
            <span style={{ background: "#d8232a", color: "#ffffff", fontSize: 22, fontWeight: 700, padding: "8px 14px" }}>MUSIC</span>
            <span style={{ background: "#f2b33d", color: "#0b0b0d", fontSize: 22, fontWeight: 700, padding: "8px 14px" }}>VIDEOS</span>
            <span style={{ background: "#1fa39b", color: "#0b0b0d", fontSize: 22, fontWeight: 700, padding: "8px 14px" }}>CAREER</span>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(245,243,239,0.25)",
            paddingTop: 22,
            fontSize: 22,
            color: "#a6a6b0",
          }}
        >
          <span style={{ color: "#f5f3ef" }}>Music · Videos · Career · Collaborations · Gallery · About · News · Contact</span>
          <span style={{ color: "#f2b33d" }}>JADEOFROMTHETRAP</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
