export type IndustrySummary = { slug: string; name: string; blurb: string }

export const industries = [
  {
    slug: "healthcare",
    name: "Healthcare",
    blurb: "Patient portals, telehealth, appointment automation and clinic workflows.",
  },
  {
    slug: "education",
    name: "Education",
    blurb: "LMS platforms, automated admissions, student portals and AI tutors.",
  },
  {
    slug: "real-estate",
    name: "Real Estate",
    blurb: "Property platforms, real estate CRMs and intelligent lead qualification.",
  },
  {
    slug: "fintech",
    name: "Fintech",
    blurb: "Lending platforms, payment workflows, onboarding and reporting dashboards.",
  },
  {
    slug: "hospitality",
    name: "Travel & Hospitality",
    blurb: "Booking engines, reservation systems, guest apps and AI concierge assistants.",
  },
  {
    slug: "logistics",
    name: "Logistics",
    blurb: "Fleet tracking, dispatch tools, warehouse ops and shipment visibility.",
  },
  {
    slug: "retail-d2c",
    name: "Retail & D2C E-commerce",
    blurb: "Shopify, WooCommerce, headless storefronts, loyalty and order automation.",
  },
  {
    slug: "legal-services",
    name: "Legal Services",
    blurb: "Case management, legal CRMs, document workflows and client portals.",
  },
] as const satisfies readonly IndustrySummary[]

export type IndustrySlug = (typeof industries)[number]["slug"]
