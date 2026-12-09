import { ImageResponse } from "next/og"

export const size = { width: 180, height: 180 }
export const contentType = "image/png"

/** iOS home-screen icon: the mark on ink, generated at build time. */
export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#FFFFFF",
      }}
    >
      <svg width="120" height="120" viewBox="0 0 40 40">
        <defs>
          <linearGradient id="ai-dot" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#F0C75E" />
            <stop offset="1" stopColor="#C9972B" />
          </linearGradient>
          <linearGradient id="ai-top" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#12866A" />
            <stop offset="1" stopColor="#0F6B52" />
          </linearGradient>
          <linearGradient id="ai-bot" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#0A2620" />
            <stop offset=".45" stopColor="#0B4A3A" />
            <stop offset="1" stopColor="#0F6B52" />
          </linearGradient>
        </defs>
        <circle cx="9.5" cy="7.3" r="4.2" fill="url(#ai-dot)" />
        <rect x="4.8" y="13.5" width="9" height="22.5" rx="4.5" fill="#0A2620" />
        <path d="M30.59 17L15.5 27.4V37.7L35.42 24A4.25 4.25 0 0 0 30.59 17Z" fill="url(#ai-bot)" />
        <path
          d="M21.63 6.16L35.63 17.16A4.25 4.25 0 0 1 30.37 23.84L16.37 12.84A4.25 4.25 0 0 1 21.63 6.16Z"
          fill="url(#ai-top)"
        />
      </svg>
    </div>,
    size,
  )
}
