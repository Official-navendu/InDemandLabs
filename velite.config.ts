import rehypeAutolinkHeadings from "rehype-autolink-headings"
import rehypePrettyCode from "rehype-pretty-code"
import rehypeSlug from "rehype-slug"
import { defineCollection, defineConfig, s } from "velite"

import { authors, blogCategories } from "./src/data/blog"
import { industries } from "./src/data/industries"
import { services } from "./src/data/services"

/* ────────────────────────────────────────────────────────────────────────────
   Content collections. Every frontmatter field is validated at build time —
   a typo in a category, industry or date fails the build instead of shipping.
   ──────────────────────────────────────────────────────────────────────────── */

const enumOf = <T extends readonly { slug: string }[]>(list: T) =>
  s.enum(list.map((x) => x.slug) as [T[number]["slug"], ...T[number]["slug"][]])

/** "blog/my-post" → "my-post" */
const withSlug = <T extends { path: string }>(data: T) => ({
  ...data,
  slug: data.path.split("/").pop()!,
})

const posts = defineCollection({
  name: "Post",
  pattern: "blog/**/*.mdx",
  schema: s
    .object({
      path: s.path(),
      title: s.string().max(110),
      /** Optional shorter title for search results (the H1 keeps `title`) */
      seoTitle: s.string().max(60).optional(),
      description: s.string().max(200),
      date: s.isodate(),
      updated: s.isodate().optional(),
      category: enumOf(blogCategories),
      tags: s.array(s.string()).default([]),
      author: s.enum(Object.keys(authors) as [keyof typeof authors]).default("idl-team"),
      featured: s.boolean().default(false),
      draft: s.boolean().default(false),
      metadata: s.metadata(),
      toc: s.toc(),
      body: s.mdx(),
    })
    .transform(withSlug),
})

const caseStudies = defineCollection({
  name: "CaseStudy",
  pattern: "work/**/*.mdx",
  schema: s
    .object({
      path: s.path(),
      title: s.string().max(120),
      client: s.string(),
      /** Sample/placeholder content — shows a visible "Sample" badge */
      sample: s.boolean().default(false),
      summary: s.string().max(260),
      industry: enumOf(industries),
      services: s.array(enumOf(services)).min(1),
      year: s.number().int(),
      duration: s.string(),
      region: s.string().optional(),
      stack: s.array(s.string()).default([]),
      metrics: s
        .array(s.object({ value: s.string(), label: s.string() }))
        .max(4)
        .default([]),
      /** Optional "before → after" comparison rows */
      beforeAfter: s
        .array(s.object({ label: s.string(), before: s.string(), after: s.string() }))
        .default([]),
      /** Optional delivery timeline, in weeks (start is 0-based) */
      timeline: s
        .array(
          s.object({ phase: s.string(), start: s.number().min(0), weeks: s.number().min(0.5) }),
        )
        .default([]),
      /** Optional screenshots: files in /public, e.g. "/work/freight/board.png" */
      gallery: s
        .array(s.object({ src: s.string(), alt: s.string(), caption: s.string().optional() }))
        .default([]),
      /** Illustrative product mockup used as the cover until you add real screenshots */
      cover: s.enum(["dashboard", "mobile", "storefront"]).default("dashboard"),
      featured: s.boolean().default(false),
      order: s.number().default(100),
      draft: s.boolean().default(false),
      body: s.mdx(),
    })
    .transform(withSlug),
})

const roles = defineCollection({
  name: "Role",
  pattern: "careers/**/*.mdx",
  schema: s
    .object({
      path: s.path(),
      title: s.string(),
      department: s.enum(["Engineering", "Design", "Product", "Sales & Growth", "Operations"]),
      location: s.string(),
      remote: s.enum(["Remote", "Hybrid", "On-site"]),
      type: s.enum(["Full-time", "Part-time", "Contract", "Internship"]),
      experience: s.string(),
      salary: s.string().optional(),
      summary: s.string().max(220),
      datePosted: s.isodate(),
      validThrough: s.isodate().optional(),
      open: s.boolean().default(true),
      body: s.mdx(),
    })
    .transform(withSlug),
})

/** Legal pages (privacy, terms). Rendered at /<slug>. */
const legal = defineCollection({
  name: "LegalPage",
  pattern: "legal/**/*.mdx",
  schema: s
    .object({
      path: s.path(),
      title: s.string(),
      description: s.string().max(200),
      updated: s.isodate(),
      body: s.mdx(),
    })
    .transform(withSlug),
})

export default defineConfig({
  root: "content",
  output: {
    data: ".velite",
    assets: "public/static",
    base: "/static/",
    name: "[name]-[hash:6].[ext]",
    clean: true,
  },
  collections: { posts, caseStudies, roles, legal },
  mdx: {
    rehypePlugins: [
      rehypeSlug,
      [rehypeAutolinkHeadings, { behavior: "wrap", properties: { className: ["heading-anchor"] } }],
      [rehypePrettyCode, { theme: "github-dark-dimmed", keepBackground: true }],
    ],
  },
})
