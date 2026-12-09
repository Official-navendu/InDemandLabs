import { notFound } from "next/navigation"

import { getCaseStudies, getCaseStudy } from "@/lib/content"

import { ogContentType, ogSize, renderOgImage } from "@/lib/og"

export const size = ogSize
export const contentType = ogContentType
export const alt = "InDemand Labs case study"

export function generateStaticParams() {
  const slugs = getCaseStudies().map((c) => ({ slug: c.slug }))
  // Cache Components needs at least one param; with no published case studies yet,
  // a placeholder slug prerenders as a 404.
  return slugs.length > 0 ? slugs : [{ slug: "coming-soon" }]
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const study = getCaseStudy(slug)
  if (!study) notFound()
  return renderOgImage({ eyebrow: `Case study · ${study.client}`, title: study.title })
}
