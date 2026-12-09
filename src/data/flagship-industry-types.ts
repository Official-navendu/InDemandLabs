import type { IndustrySlug } from "./industries"
import type { ServiceSlug } from "./services"

export type FlagshipIndustryPageData = {
  slug: IndustrySlug
  name: string
  metaTitle: string
  metaDescription: string
  hero: {
    headline: string
    accent: string
    description: string
  }
  overview: {
    eyebrow: string
    title: string
    description: string
    highlights: readonly { title: string; detail: string }[]
  }
  challenges: {
    eyebrow: string
    title: string
    intro: string
    items: readonly { title: string; detail: string }[]
  }
  solutions: {
    eyebrow: string
    title: string
    intro: string
    items: readonly { title: string; detail: string }[]
  }
  aiSolutions: {
    eyebrow: string
    title: string
    intro: string
    guardrailNote?: string
    items: readonly { title: string; detail: string }[]
  }
  platforms: {
    eyebrow: string
    title: string
    intro: string
    groups: readonly {
      title: string
      subtitle: string
      items: readonly string[]
    }[]
  }
  functions: {
    eyebrow: string
    title: string
    intro: string
    items: readonly { fn: string; detail: string }[]
  }
  useCases: {
    eyebrow: string
    title: string
    intro: string
    cases: readonly {
      title: string
      steps: readonly string[]
      benefit: string
    }[]
  }
  integrations: {
    eyebrow: string
    title: string
    intro: string
    items: readonly { name: string; detail: string }[]
  }
  security: {
    eyebrow: string
    title: string
    intro: string
    note?: string
    items: readonly { title: string; detail: string }[]
  }
  process: {
    title: string
    steps: readonly { name: string; detail: string }[]
  }
  technology: {
    title: string
    groups: readonly { category: string; items: readonly string[] }[]
  }
  faqs: {
    title: string
    items: readonly { q: string; a: string }[]
  }
  relatedServices: readonly { slug: ServiceSlug; explanation: string }[]
  relatedIndustries: readonly IndustrySlug[]
  finalCta: {
    headline: string
    accent: string
    text: string
  }
}

export const defaultDeliverySteps = [
  {
    name: "Discovery",
    detail: "Align on operational workflows, user roles, and regulatory or domain constraints.",
  },
  {
    name: "Strategy",
    detail: "Define system architecture, integration points, and phased delivery milestones.",
  },
  {
    name: "Design",
    detail: "Create intuitive wireframes and responsive interfaces tailored to real users.",
  },
  {
    name: "Development",
    detail: "Engineer clean frontend, mobile, backend, and AI automation layers.",
  },
  {
    name: "Integration",
    detail: "Connect securely with existing CRMs, calendars, payment systems, and APIs.",
  },
  {
    name: "Deployment",
    detail: "Launch with structured testing, monitoring, and access controls.",
  },
  {
    name: "Support",
    detail: "Provide ongoing maintenance, performance tuning, and iterative enhancements.",
  },
] as const
