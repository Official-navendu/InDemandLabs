import { notFound } from "next/navigation"

import { industries } from "@/data/industries"
import { industryDetails } from "@/data/industry-details"

import { ogContentType, ogSize, renderOgImage } from "@/lib/og"

export const size = ogSize
export const contentType = ogContentType
export const alt = "InDemand Labs industry expertise"

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }))
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const industry = industries.find((i) => i.slug === slug)
  if (!industry) notFound()
  return renderOgImage({ eyebrow: industry.name, title: industryDetails[industry.slug].headline })
}
