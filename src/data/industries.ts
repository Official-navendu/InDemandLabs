export type IndustrySummary = { slug: string; name: string; blurb: string }

export const industries = [
  {
    slug: "retail-d2c",
    name: "Retail & D2C",
    blurb: "Storefronts, loyalty, inventory and order automation.",
  },
  {
    slug: "healthcare",
    name: "Healthcare",
    blurb: "Patient apps, telehealth and clinic operations.",
  },
  { slug: "education", name: "Education", blurb: "LMS platforms, learning apps and admissions." },
  { slug: "real-estate", name: "Real Estate", blurb: "Listings, CRMs and property management." },
  { slug: "fintech", name: "Fintech", blurb: "Lending, payments, KYC flows and dashboards." },
  { slug: "logistics", name: "Logistics", blurb: "Fleet tracking, dispatch and warehouse tools." },
  {
    slug: "hospitality",
    name: "Hospitality",
    blurb: "Bookings, guest experience and F&B ordering.",
  },
] as const satisfies readonly IndustrySummary[]

export type IndustrySlug = (typeof industries)[number]["slug"]
