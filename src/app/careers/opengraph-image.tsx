import { ogContentType, ogSize, renderOgImage } from "@/lib/og"

export const size = ogSize
export const contentType = ogContentType
export const alt = "Careers \u00b7 InDemand Labs"

export default function Image() {
  return renderOgImage({
    eyebrow: "Careers",
    title: "Do the best work of your career \u2014 and ship it.",
  })
}
