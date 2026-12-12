/* eslint-disable @next/next/no-img-element -- ImageResponse renders to a PNG; next/image does not apply here. */
import { readFileSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import type { ReactNode } from "react";
import { siteUrl } from "@/lib/site";

const siteHost = new URL(siteUrl).host;

/**
 * Shared layout for every social preview image (1200×630). Kept to flat
 * shapes and text so the PNGs stay small: WhatsApp skips previews for large
 * images, and it's a main sharing channel.
 */
export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

// Local files that never change between requests: read once at module scope.
const root = process.cwd();
const [extraBold, semiBold, logoMark] = await Promise.all([
  readFile(join(root, "lib/og/fonts/PlusJakartaSans-ExtraBold.woff")),
  readFile(join(root, "lib/og/fonts/PlusJakartaSans-SemiBold.woff")),
  readFile(join(root, "public/assets/logo-mark.png"), "base64"),
]);

/** Synchronous on purpose: sync reads of local files keep the image prerenderable at build time. */
export function imageDataUri(publicPath: string) {
  const ext = publicPath.split(".").pop()?.toLowerCase();
  const mime = ext === "jpg" || ext === "jpeg" ? "image/jpeg" : ext === "svg" ? "image/svg+xml" : "image/png";
  const data = readFileSync(join(root, "public", publicPath), "base64");
  return `data:${mime};base64,${data}`;
}

/** Shortens text at a word boundary so previews never end mid-word. */
const clamp = (text: string, max: number) => {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:—-]+$/, "")}…`;
};

export function renderOgImage({
  eyebrow,
  title,
  subtitle,
  visual,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  /** Right-hand illustration, about 300px square. */
  visual?: ReactNode;
}) {
  const titleSize = title.length > 34 ? 56 : title.length > 22 ? 64 : 76;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: "linear-gradient(135deg, #29367c 0%, #344499 58%, #4959b0 100%)",
          fontFamily: "Jakarta",
          color: "#ffffff",
        }}
      >
        {/* Hexagon outlines, as in the site hero */}
        <svg
          width="520"
          height="520"
          viewBox="0 0 200 200"
          style={{ position: "absolute", top: -150, left: -160 }}
        >
          <polygon points="100,8 184,54 184,146 100,192 16,146 16,54" fill="none" stroke="#FDCB36" strokeOpacity="0.28" strokeWidth="2" />
          <polygon points="100,28 166,64 166,136 100,172 34,136 34,64" fill="none" stroke="#FFFFFF" strokeOpacity="0.16" strokeWidth="1.5" />
        </svg>
        <svg
          width="560"
          height="560"
          viewBox="0 0 200 200"
          style={{ position: "absolute", bottom: -230, right: -120 }}
        >
          <polygon points="100,8 184,54 184,146 100,192 16,146 16,54" fill="none" stroke="#FFFFFF" strokeOpacity="0.12" strokeWidth="2" />
        </svg>

        <div style={{ display: "flex", flexDirection: "column", padding: "64px 72px 0", width: visual ? 800 : 1060 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <img src={`data:image/png;base64,${logoMark}`} width={44} height={49} alt="" />
            <span style={{ fontSize: 28, fontWeight: 800 }}>The Barabari Collective</span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 64 }}>
            <div style={{ width: 36, height: 3, background: "#FDCB36" }} />
            <span style={{ fontSize: 22, fontWeight: 600, letterSpacing: 3, color: "#FDCB36" }}>{eyebrow}</span>
          </div>

          <div style={{ fontSize: titleSize, fontWeight: 800, lineHeight: 1.08, marginTop: 20, letterSpacing: -1 }}>
            {clamp(title, 70)}
          </div>

          {subtitle ? (
            <div style={{ fontSize: 26, fontWeight: 600, lineHeight: 1.4, marginTop: 22, color: "rgba(255,255,255,0.88)" }}>
              {clamp(subtitle, 130)}
            </div>
          ) : null}
        </div>

        {visual ? (
          <div style={{ position: "absolute", right: 72, top: 165, display: "flex" }}>{visual}</div>
        ) : null}

        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: 64,
            display: "flex",
            alignItems: "center",
            padding: "0 72px",
            background: "#FDCB36",
            color: "#141b45",
            fontSize: 22,
            fontWeight: 800,
            letterSpacing: 1,
          }}
        >
          {siteHost}
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Jakarta", data: extraBold, weight: 800, style: "normal" },
        { name: "Jakarta", data: semiBold, weight: 600, style: "normal" },
      ],
    },
  );
}

/** Yellow tile with a white inner square, matching the site's shield card. */
export function OgIconTile({ children }: { children: ReactNode }) {
  return (
    <div
      style={{
        width: 280,
        height: 280,
        borderRadius: 48,
        background: "#FDCB36",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "18px 18px 0 #141b45",
      }}
    >
      {children}
    </div>
  );
}

export function OgLogoCard({ src }: { src: string }) {
  return (
    <div
      style={{
        width: 300,
        height: 280,
        borderRadius: 32,
        background: "#ffffff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 36,
        boxShadow: "18px 18px 0 #FDCB36",
      }}
    >
      <img src={src} alt="" style={{ maxWidth: 228, maxHeight: 208, objectFit: "contain" }} />
    </div>
  );
}
