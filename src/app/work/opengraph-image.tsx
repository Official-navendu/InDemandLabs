import { ogContentType, ogSize, renderOgImage } from "@/lib/og"

export const size = ogSize
export const contentType = ogContentType
export const alt = "Work \u00b7 InDemand Labs"

export default function Image() {
  return renderOgImage({
    eyebrow: "Selected work",
    title: "Products we've shipped, and what changed because of them.",
  })
}
