import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { FlagshipIndustryPage } from "@/components/industries/flagship-industry-page"
import { flagshipIndustries } from "@/data/flagship-industries"
import { industries, type IndustrySlug } from "@/data/industries"
import { pageMetadata } from "@/lib/seo"

function getFlagshipIndustry(slug: string) {
  const industry = industries.find((i) => i.slug === slug)
  return industry ? flagshipIndustries[industry.slug as IndustrySlug] : null
}

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }))
}

export async function generateMetadata({
  params,
}: PageProps<"/industries/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const data = getFlagshipIndustry(slug)
  if (!data) return {}
  return pageMetadata({
    title: data.metaTitle,
    description: data.metaDescription,
    path: `/industries/${slug}`,
  })
}

/**
 * Every valid slug is prerendered. 'navigation' keeps the whole route static and makes
 * an unknown slug resolve fully before responding, so `notFound()` returns a real HTTP
 * 404 rather than a soft 404. `instant = false` because params are read at the top.
 */
export const ensureStatic = "navigation"
export const instant = false

export default async function IndustryPage({ params }: PageProps<"/industries/[slug]">) {
  const { slug } = await params
  const data = getFlagshipIndustry(slug)
  if (!data) notFound()
  return <FlagshipIndustryPage data={data} />
}
