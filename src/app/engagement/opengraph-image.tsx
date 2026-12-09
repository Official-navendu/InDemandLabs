import { ogContentType, ogSize, renderOgImage } from "@/lib/og"

export const size = ogSize
export const contentType = ogContentType
export const alt = "Engagement models \u00b7 InDemand Labs"

export default function Image() {
  return renderOgImage({
    eyebrow: "Engagement & pricing",
    title: "Fixed-price projects, dedicated teams and support retainers.",
  })
}
