import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { CategoryNav, PostList } from "@/components/blog/post-list"
import { PageHero } from "@/components/sections/page-hero"
import { blogCategories, type BlogCategorySlug } from "@/data/blog"
import { getCategory, getPostsByCategory } from "@/lib/content"
import { pageMetadata } from "@/lib/seo"

export function generateStaticParams() {
  return blogCategories.map((c) => ({ category: c.slug }))
}

export async function generateMetadata({
  params,
}: PageProps<"/blog/category/[category]">): Promise<Metadata> {
  const { category } = await params
  const cat = getCategory(category)
  if (!cat) return {}
  return pageMetadata({
    title: `${cat.name} — Blog`,
    description: cat.description,
    path: `/blog/category/${cat.slug}`,
  })
}

/**
 * Every valid slug is prerendered. 'navigation' keeps the whole route static and makes
 * an unknown slug resolve fully before responding, so `notFound()` returns a real HTTP
 * 404 rather than a soft 404. `instant = false` because params are read at the top.
 */
export const ensureStatic = "navigation"
export const instant = false

export default async function CategoryPage({ params }: PageProps<"/blog/category/[category]">) {
  const { category } = await params
  const cat = getCategory(category)
  if (!cat) notFound()
  const posts = getPostsByCategory(cat.slug as BlogCategorySlug)

  return (
    <>
      <PageHero
        crumbs={[
          { name: "Blog", path: "/blog" },
          { name: cat.name, path: `/blog/category/${cat.slug}` },
        ]}
        eyebrow="Blog category"
        title={cat.name}
        intro={cat.description}
      />
      <section aria-label={`${cat.name} posts`} className="container-page py-14 md:py-20">
        <CategoryNav active={cat.slug} />
        <div className="mt-12">
          <PostList posts={posts} />
        </div>
      </section>
    </>
  )
}
