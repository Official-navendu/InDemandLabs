/**
 * Project planner data — typical timelines per project type.
 *
 * ⚠️ BUDGET RANGES ARE PLACEHOLDERS. Review and replace with your real pricing
 * before launch. Durations are in weeks for the "standard" scope.
 */

export type PlannerPhase = {
  name: string
  /** Week the phase starts (0-based) */
  start: number
  /** Duration in weeks */
  weeks: number
  output: string
}

export type ProjectType = {
  id: string
  label: string
  summary: string
  phases: PlannerPhase[]
  team: string[]
  /** Standard-scope budget range: [min, max] */
  budget: { inr: [number, number]; usd: [number, number] }
  serviceSlug: string
}

export type ScopeLevel = {
  id: "lean" | "standard" | "advanced"
  label: string
  hint: string
  factor: number
}

export const scopeLevels: ScopeLevel[] = [
  { id: "lean", label: "Lean", hint: "Core flows only, launch fast", factor: 0.7 },
  { id: "standard", label: "Standard", hint: "Production-ready v1", factor: 1 },
  { id: "advanced", label: "Advanced", hint: "Integrations, scale, polish", factor: 1.5 },
]

export const projectTypes: ProjectType[] = [
  {
    id: "saas-mvp",
    label: "SaaS product / MVP",
    summary: "Multi-tenant app with auth, billing, dashboards and an admin panel.",
    phases: [
      { name: "Discovery", start: 0, weeks: 2, output: "Scope, architecture, fixed quote" },
      { name: "UX/UI design", start: 1, weeks: 3, output: "Clickable prototype" },
      { name: "Build", start: 3, weeks: 8, output: "Two-week sprints, weekly demos" },
      { name: "QA & launch", start: 11, weeks: 1, output: "Security, performance, go-live" },
    ],
    team: ["Product lead", "Designer", "2 full-stack engineers", "QA"],
    budget: { inr: [1200000, 2500000], usd: [15000, 30000] },
    serviceSlug: "web-apps-saas",
  },
  {
    id: "web-app",
    label: "Web app / portal",
    summary: "Customer portal, internal tool or operations dashboard.",
    phases: [
      { name: "Discovery", start: 0, weeks: 1, output: "Workflows mapped, scope agreed" },
      { name: "UX/UI design", start: 1, weeks: 2, output: "Screens for every role" },
      { name: "Build", start: 2, weeks: 6, output: "Integrations, roles, reporting" },
      { name: "QA & launch", start: 8, weeks: 1, output: "UAT, training, go-live" },
    ],
    team: ["Tech lead", "Designer", "2 engineers"],
    budget: { inr: [800000, 1800000], usd: [10000, 22000] },
    serviceSlug: "web-apps-saas",
  },
  {
    id: "ai-automation",
    label: "AI feature / automation",
    summary: "LLM assistant, document processing or workflow automation.",
    phases: [
      { name: "Discovery", start: 0, weeks: 1, output: "Use case, data audit, success metrics" },
      { name: "Prototype", start: 1, weeks: 2, output: "Working proof-of-concept on your data" },
      { name: "Build", start: 3, weeks: 4, output: "Guardrails, evals, integrations" },
      { name: "QA & launch", start: 7, weeks: 1, output: "Monitoring, cost controls, rollout" },
    ],
    team: ["AI engineer", "Full-stack engineer", "Product lead"],
    budget: { inr: [400000, 1200000], usd: [5000, 15000] },
    serviceSlug: "ai-automation",
  },
  {
    id: "mobile-app",
    label: "Mobile app",
    summary: "iOS and Android app with backend, push notifications and analytics.",
    phases: [
      { name: "Discovery", start: 0, weeks: 2, output: "Feature map, platform plan" },
      { name: "UX/UI design", start: 1, weeks: 3, output: "Native-feeling prototype" },
      { name: "Build", start: 3, weeks: 9, output: "App + API, TestFlight builds weekly" },
      { name: "QA & launch", start: 12, weeks: 2, output: "Device testing, store submission" },
    ],
    team: ["Tech lead", "Designer", "2 mobile engineers", "Backend engineer", "QA"],
    budget: { inr: [1000000, 2400000], usd: [12000, 28000] },
    serviceSlug: "mobile-apps",
  },
  {
    id: "website",
    label: "Marketing website",
    summary: "Fast, SEO-ready site with a CMS your team can edit.",
    phases: [
      { name: "Discovery", start: 0, weeks: 1, output: "Sitemap, content plan, SEO audit" },
      { name: "Design", start: 1, weeks: 2, output: "Visual identity applied, key pages" },
      { name: "Build", start: 2, weeks: 3, output: "CMS, integrations, analytics" },
      { name: "QA & launch", start: 5, weeks: 1, output: "Lighthouse 95+, redirects, go-live" },
    ],
    team: ["Designer", "Front-end engineer", "Content/SEO"],
    budget: { inr: [150000, 450000], usd: [2500, 6000] },
    serviceSlug: "websites",
  },
  {
    id: "ecommerce",
    label: "E-commerce store",
    summary: "Headless or Shopify store with payments, catalogue and fulfilment.",
    phases: [
      { name: "Discovery", start: 0, weeks: 1, output: "Catalogue, payments, logistics plan" },
      { name: "Design", start: 1, weeks: 2, output: "Storefront and checkout UX" },
      { name: "Build", start: 2, weeks: 5, output: "Payments, inventory, integrations" },
      { name: "QA & launch", start: 7, weeks: 1, output: "Test orders, SEO migration, launch" },
    ],
    team: ["Designer", "2 engineers", "QA"],
    budget: { inr: [350000, 900000], usd: [4500, 11000] },
    serviceSlug: "websites",
  },
]
