import { notFound } from "next/navigation"

import { blogCategories } from "@/data/blog"

import { ogContentType, ogSize, renderOgImage } from "@/lib/og"

export const size = ogSize
export const contentType = ogContentType
export const alt = "InDemand Labs blog category"

export function generateStaticParams() {
  return blogCategories.map((c) => ({ category: c.slug }))
}

export default async function Image({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params
  const cat = blogCategories.find((c) => c.slug === category)
  if (!cat) notFound()
  return renderOgImage({ eyebrow: "Blog", title: cat.name, subtitle: cat.description })
}
