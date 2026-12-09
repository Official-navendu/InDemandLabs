import { ogContentType, ogSize, renderOgImage } from "@/lib/og"

export const size = ogSize
export const contentType = ogContentType
export const alt = "Contact InDemand Labs"

export default function Image() {
  return renderOgImage({ eyebrow: "Start a project", title: "Tell us what you're building." })
}
