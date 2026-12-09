/**
 * Service catalogue. Order = display order (lead services first).
 * Detail-page content (included, process, tech, FAQs) is added in Phase 4.
 */
export type ServiceSummary = {
  slug: string
  name: string
  /** One line for menus and lists */
  blurb: string
  /** Short tech hint shown in lists */
  stack: string
}

export const services = [
  {
    slug: "web-apps-saas",
    name: "Web Apps & SaaS",
    blurb: "Multi-tenant platforms, dashboards, portals and internal tools.",
    stack: "Next.js · Node · Postgres",
  },
  {
    slug: "ai-automation",
    name: "AI & Automation",
    blurb: "LLM features, AI agents, document and workflow automation.",
    stack: "OpenAI · Claude · LangGraph",
  },
  {
    slug: "websites",
    name: "Websites",
    blurb: "Fast, SEO-ready marketing sites and headless commerce.",
    stack: "Next.js · Sanity · Shopify",
  },
  {
    slug: "mobile-apps",
    name: "Mobile Apps",
    blurb: "Cross-platform iOS and Android apps that feel native.",
    stack: "React Native · Expo · Flutter",
  },
  {
    slug: "ui-ux-design",
    name: "UI/UX Design",
    blurb: "Research, product design and design systems.",
    stack: "Figma · Prototyping · Design systems",
  },
  {
    slug: "digital-marketing",
    name: "Digital Marketing & Growth",
    blurb: "Technical SEO, AEO/GEO, paid acquisition and conversion optimization.",
    stack: "SEO · AEO/GEO · Google & Meta Ads · GA4",
  },
  {
    slug: "cloud-devops",
    name: "Cloud, DevOps & Support",
    blurb: "Infrastructure, CI/CD, monitoring and ongoing support.",
    stack: "AWS · Vercel · Docker · Terraform",
  },
] as const satisfies readonly ServiceSummary[]

export type ServiceSlug = (typeof services)[number]["slug"]
