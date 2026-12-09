import { readFile } from "node:fs/promises"
import { join } from "node:path"

import { ImageResponse } from "next/og"

/**
 * Branded Open Graph image (1200×630), rendered at build time.
 * X/Twitter falls back to og:image, so no separate twitter-image files are needed.
 */
export const ogSize = { width: 1200, height: 630 }
export const ogContentType = "image/png"

const fontDir = join(process.cwd(), "src/assets/fonts")
const fonts = Promise.all([
  readFile(join(fontDir, "plus-jakarta-sans-latin-800-normal.woff")),
  readFile(join(fontDir, "geist-mono-latin-500-normal.woff")),
  readFile(join(fontDir, "geist-sans-latin-400-normal.woff")),
])

const INK = "#0A2620"
const PAPER = "#F7F5EE"
const SIGNAL = "#F0C75E"
const MUTED = "#B4C4BC"

export async function renderOgImage({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string
  title: string
  subtitle?: string
}) {
  const [jakarta, geistMono, geistSans] = await fonts
  const titleSize = title.length > 70 ? 60 : title.length > 45 ? 72 : 86

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: INK,
        color: PAPER,
        padding: "64px 72px",
        backgroundImage:
          "linear-gradient(to right, #1C4A3D 1px, transparent 1px), linear-gradient(to bottom, #1C4A3D 1px, transparent 1px)",
        backgroundSize: "60px 60px",
      }}
    >
      {/* Brand row */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg width="52" height="52" viewBox="0 0 40 40">
            <defs>
              <linearGradient id="og-dot" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#F0C75E" />
                <stop offset="1" stopColor="#C9972B" />
              </linearGradient>
              <linearGradient id="og-top" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#12866A" />
                <stop offset="1" stopColor="#0F6B52" />
              </linearGradient>
              <linearGradient id="og-bot" x1="1" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#0A2620" />
                <stop offset=".45" stopColor="#0B4A3A" />
                <stop offset="1" stopColor="#0F6B52" />
              </linearGradient>
            </defs>
            <circle cx="9.5" cy="7.3" r="4.2" fill="url(#og-dot)" />
            <rect x="4.8" y="13.5" width="9" height="22.5" rx="4.5" fill="#FFFFFF" />
            <path
              d="M30.59 17L15.5 27.4V37.7L35.42 24A4.25 4.25 0 0 0 30.59 17Z"
              fill="url(#og-bot)"
            />
            <path
              d="M21.63 6.16L35.63 17.16A4.25 4.25 0 0 1 30.37 23.84L16.37 12.84A4.25 4.25 0 0 1 21.63 6.16Z"
              fill="url(#og-top)"
            />
          </svg>
          <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
            <span style={{ fontFamily: "Jakarta", fontSize: 34, letterSpacing: -1.5 }}>
              InDemand
            </span>
            <span
              style={{ fontFamily: "Jakarta", fontSize: 34, letterSpacing: -1.5, color: "#8FE0BF" }}
            >
              Labs
            </span>
          </div>
        </div>
        <span style={{ fontFamily: "Geist Mono", fontSize: 20, color: MUTED }}>
          indemandlabs.com
        </span>
      </div>

      {/* Title block */}
      <div style={{ display: "flex", flexDirection: "column", gap: 22, maxWidth: 1000 }}>
        <span
          style={{
            fontFamily: "Geist Mono",
            fontSize: 22,
            color: SIGNAL,
            letterSpacing: 3,
            textTransform: "uppercase",
          }}
        >
          {eyebrow}
        </span>
        <span
          style={{
            fontFamily: "Jakarta",
            fontSize: titleSize,
            lineHeight: 1.04,
            letterSpacing: -1.5,
          }}
        >
          {title}
        </span>
        {subtitle && (
          <span style={{ fontFamily: "Geist", fontSize: 26, color: MUTED, lineHeight: 1.4 }}>
            {subtitle}
          </span>
        )}
      </div>

      {/* Signal bar */}
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <div style={{ width: 14, height: 14, background: SIGNAL }} />
        <div style={{ height: 2, flexGrow: 1, background: "#1C4A3D" }} />
      </div>
    </div>,
    {
      ...ogSize,
      fonts: [
        { name: "Jakarta", data: jakarta, weight: 800, style: "normal" },
        { name: "Geist Mono", data: geistMono, weight: 500, style: "normal" },
        { name: "Geist", data: geistSans, weight: 400, style: "normal" },
      ],
    },
  )
}
