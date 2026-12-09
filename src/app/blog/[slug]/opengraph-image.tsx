import { notFound } from "next/navigation"

import { blogCategories } from "@/data/blog"
import { getPost, getPosts } from "@/lib/content"

import { ogContentType, ogSize, renderOgImage } from "@/lib/og"

export const size = ogSize
export const contentType = ogContentType
export const alt = "InDemand Labs blog post"

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }))
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) notFound()
  const category = blogCategories.find((c) => c.slug === post.category)?.name ?? "Blog"
  return renderOgImage({ eyebrow: category, title: post.title })
}
