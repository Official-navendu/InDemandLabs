import { ogContentType, ogSize, renderOgImage } from "@/lib/og"

export const size = ogSize
export const contentType = ogContentType
export const alt = "InDemand Labs"

export default function Image() {
  return renderOgImage({
    eyebrow: "Product engineering studio",
    title: "Web apps, SaaS & AI \u2014 built in India, shipped worldwide.",
  })
}
