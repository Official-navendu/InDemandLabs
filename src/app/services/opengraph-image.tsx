import { ogContentType, ogSize, renderOgImage } from "@/lib/og"

export const size = ogSize
export const contentType = ogContentType
export const alt = "Services \u00b7 InDemand Labs"

export default function Image() {
  return renderOgImage({
    eyebrow: "Services",
    title: "Everything it takes to ship a product \u2014 under one roof.",
  })
}
