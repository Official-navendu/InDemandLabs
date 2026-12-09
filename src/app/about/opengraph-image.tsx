import { ogContentType, ogSize, renderOgImage } from "@/lib/og"

export const size = ogSize
export const contentType = ogContentType
export const alt = "About InDemand Labs"

export default function Image() {
  return renderOgImage({
    eyebrow: "About",
    title: "A studio built on one idea: great software, delivered honestly.",
  })
}
