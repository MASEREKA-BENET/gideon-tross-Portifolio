/* eslint-disable @next/next/no-img-element -- ImageResponse requires its own inline data-URI image. */
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = "Gideon Tross — Frontend Developer portfolio preview";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const photoBytes = await readFile(join(process.cwd(), "public", "images", "gideon-portrait.jpeg"));
  const photo = `data:image/jpeg;base64,${photoBytes.toString("base64")}`;

  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "58px 76px", background: "#14213D", color: "#FFFFFF", fontFamily: "Arial, Helvetica, sans-serif" }}>
      <div style={{ width: 680, display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 32, color: "#FCA311", fontSize: 22, fontWeight: 700, letterSpacing: 5 }}>GIDEON TROSS <span style={{ width: 48, height: 2, background: "#FCA311" }} /></div>
        <div style={{ display: "flex", flexDirection: "column", fontFamily: "Georgia, serif", fontSize: 72, lineHeight: 1.02, letterSpacing: -3 }}><span>Building practical</span><span style={{ color: "#FCA311" }}>digital experiences.</span></div>
        <div style={{ marginTop: 30, color: "#E2E8F0", fontSize: 26 }}>{profile.title}</div>
        <div style={{ marginTop: 42, color: "#E2E8F0", fontSize: 17 }}>{profile.location}</div>
      </div>
      <div style={{ width: 300, height: 465, overflow: "hidden", border: "4px solid #FCA311", borderRadius: 12, display: "flex" }}><img src={photo} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 30%" }} /></div>
      <div style={{ position: "absolute", right: 0, bottom: 0, width: "100%", height: 10, background: "#FCA311" }} />
    </div>,
    { ...size },
  );
}
