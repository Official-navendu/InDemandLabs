import type { MetadataRoute } from "next"

import { blogCategories } from "@/data/blog"
import { industries } from "@/data/industries"
import { services } from "@/data/services"
import { getCaseStudies, getOpenRoles, getPosts } from "@/lib/content"
import { absoluteUrl } from "@/lib/seo"

type Entry = MetadataRoute.Sitemap[number]

const page = (
  path: string,
  priority: number,
  changeFrequency: Entry["changeFrequency"] = "monthly",
  lastModified?: string,
): Entry => ({
  url: absoluteUrl(path),
  priority,
  changeFrequency,
  ...(lastModified && { lastModified }),
})

/**
 * Generated at build time from the same data the pages use, so new services,
 * posts, case studies and roles appear automatically. Sample case studies are
 * excluded (they're noindex), as is the internal /brand page.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getPosts()
  return [
    page("/", 1, "weekly"),
    page("/services", 0.9),
    ...services.map((s) => page(`/services/${s.slug}`, 0.9)),
    page("/industries", 0.7),
    ...industries.map((i) => page(`/industries/${i.slug}`, 0.7)),
    page("/work", 0.8, "weekly"),
    ...getCaseStudies()
      .filter((c) => !c.sample)
      .map((c) => page(`/work/${c.slug}`, 0.7)),
    page("/engagement", 0.8),
    page("/about", 0.6),
    page("/global-presence", 0.5),
    page("/contact", 0.8),
    page("/book-consultation", 0.8),
    page("/blog", 0.7, "weekly", posts[0]?.date),
    ...blogCategories.map((c) => page(`/blog/category/${c.slug}`, 0.4, "weekly")),
    ...posts.map((p) => page(`/blog/${p.slug}`, 0.6, "yearly", p.updated ?? p.date)),
    page("/careers", 0.5, "weekly"),
    ...getOpenRoles().map((r) => page(`/careers/${r.slug}`, 0.5, "weekly", r.datePosted)),
    page("/terms-and-conditions", 0.2, "yearly"),
    page("/privacy-policy", 0.2, "yearly"),
    page("/cookie-policy", 0.2, "yearly"),
    page("/responsible-ai-policy", 0.2, "yearly"),
  ]
}
