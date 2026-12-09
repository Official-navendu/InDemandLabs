import { caseStudies, legal, posts, roles } from "#content"

import { blogCategories, type BlogCategorySlug } from "@/data/blog"
import { visible } from "@/lib/samples"

/** Content access layer — pages never read Velite output directly. */

const byDateDesc = (a: { date: string }, b: { date: string }) => b.date.localeCompare(a.date)

export function getPosts() {
  return posts.filter((p) => !p.draft).sort(byDateDesc)
}

export function getPost(slug: string) {
  return getPosts().find((p) => p.slug === slug)
}

export function getPostsByCategory(category: BlogCategorySlug) {
  return getPosts().filter((p) => p.category === category)
}

export function getCategory(slug: string) {
  return blogCategories.find((c) => c.slug === slug)
}

export function getRelatedPosts(slug: string, limit = 2) {
  const post = getPost(slug)
  if (!post) return []
  const others = getPosts().filter((p) => p.slug !== slug)
  const same = others.filter((p) => p.category === post.category)
  return [...same, ...others.filter((p) => p.category !== post.category)].slice(0, limit)
}

export function getCaseStudies() {
  // Sample case studies are hidden on the production site (see src/lib/samples.ts)
  return visible(caseStudies.filter((c) => !c.draft)).sort((a, b) => a.order - b.order)
}

export function getCaseStudy(slug: string) {
  return getCaseStudies().find((c) => c.slug === slug)
}

export function getOpenRoles() {
  return roles.filter((r) => r.open).sort((a, b) => b.datePosted.localeCompare(a.datePosted))
}

export function getRole(slug: string) {
  return getOpenRoles().find((r) => r.slug === slug)
}

export function getLegalPage(slug: "privacy" | "terms") {
  const page = legal.find((p) => p.slug === slug)
  if (!page) throw new Error(`Missing content/legal/${slug}.mdx`)
  return page
}

export function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(iso))
}

export type { CaseStudy, Post, Role } from "#content"
