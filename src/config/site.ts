/**
 * Single source of truth for business details.
 * Replace the placeholders marked TODO before launch.
 */
export const siteConfig = {
  name: "InDemand Labs",
  shortName: "IDL",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://indemandlabs.com",
  tagline: "Building Intelligence. Creating Impact.",
  description:
    "InDemand Labs is a software development studio from India building web apps, SaaS products, AI automation, websites and mobile apps for startups, SMBs and enterprises worldwide.",
  locale: "en_IN",
  contact: {
    email: "info@indemandlabs.com",
    careersEmail: "careers@indemandlabs.com",
    phone: "9315354029",
    whatsapp: "918434400184",
    whatsappDisplay: "+91 84344 00184",
    bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL ?? "https://cal.com/indemandlabs/intro",
  },
  address: {
    locality: "India",
    country: "IN",
    display: "India · Serving clients worldwide",
  },
  socials: {
    facebook: "https://www.facebook.com/indemandlabs",
    linkedin: "https://www.linkedin.com/company/indemandlabs",
    instagram: "https://www.instagram.com/indemandlabs",
    x: "https://x.com/indemandlabs",
    github: "https://github.com/indemandlabs",
  },
} as const

export type SiteConfig = typeof siteConfig
