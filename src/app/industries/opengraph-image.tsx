import { ogContentType, ogSize, renderOgImage } from "@/lib/og"

export const size = ogSize
export const contentType = ogContentType
export const alt = "Industries \u00b7 InDemand Labs"

export default function Image() {
  return renderOgImage({
    eyebrow: "Industries",
    title: "Domain context, so we ask better questions on day one.",
  })
}
