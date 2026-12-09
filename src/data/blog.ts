/** Blog categories. Add one here, then use its slug in a post's frontmatter. */
export const blogCategories = [
  {
    slug: "engineering",
    name: "Engineering",
    description: "Architecture, performance and the craft of building reliable software.",
  },
  {
    slug: "ai",
    name: "AI & Automation",
    description:
      "Practical notes on shipping LLM features, AI agents and workflow automations to production.",
  },
  {
    slug: "product-design",
    name: "Product & Design",
    description:
      "UX research, product thinking and design systems for growing startups and product teams.",
  },
  {
    slug: "guides",
    name: "Guides",
    description:
      "Costs, timelines and practical how-tos for founders and business leaders planning software.",
  },
] as const

export type BlogCategorySlug = (typeof blogCategories)[number]["slug"]

/** Authors referenced by `author` in post frontmatter. TODO: replace with real people. */
export const authors = {
  "idl-team": { name: "InDemand Labs Team", role: "Engineering & Design" },
} as const

export type AuthorId = keyof typeof authors
