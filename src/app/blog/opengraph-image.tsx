import { ogContentType, ogSize, renderOgImage } from "@/lib/og"

export const size = ogSize
export const contentType = ogContentType
export const alt = "Blog \u00b7 InDemand Labs"

export default function Image() {
  return renderOgImage({
    eyebrow: "Blog",
    title: "Notes from the build: engineering, AI and product.",
  })
}
