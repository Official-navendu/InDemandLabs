import type { Metadata } from "next"
import type {
  Article,
  BreadcrumbList,
  FAQPage,
  JobPosting,
  Organization,
  Service,
  Thing,
  WebSite,
  WithContext,
} from "schema-dts"

import { siteConfig } from "@/config/site"

export function absoluteUrl(path = "/") {
  return new URL(path, siteConfig.url).toString()
}

type PageMetaInput = {
  title: string
  description: string
  /** Route path, e.g. "/services/websites" — used for the canonical URL */
  path: string
  /** Optional custom OG image path; otherwise the route's opengraph-image is used */
  image?: string
  type?: "website" | "article"
  noIndex?: boolean
  /** Use the title as-is (skip the "· InDemand Labs" template) */
  absoluteTitle?: boolean
}

/** Builds consistent per-page metadata: canonical, Open Graph and Twitter. */
export function pageMetadata({
  title,
  description,
  path,
  image,
  type = "website",
  noIndex,
  absoluteTitle,
}: PageMetaInput): Metadata {
  // Routes with their own opengraph-image file override this; everything else
  // falls back to the site-wide default (a page-level `openGraph` object would
  // otherwise drop the inherited file-based image).
  const images = [{ url: image ?? "/opengraph-image", width: 1200, height: 630, alt: title }]
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      url: path,
      title,
      description,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(image && { images }),
    },
    ...(noIndex && { robots: { index: false, follow: false } }),
  }
}

/* ── JSON-LD builders ─────────────────────────────────────────── */

export const organizationId = absoluteUrl("/#organization")

export function organizationSchema(): WithContext<Organization> {
  const { contact, address, socials } = siteConfig
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": organizationId,
    name: siteConfig.name,
    url: siteConfig.url,
    logo: absoluteUrl("/logo.png"),
    description: siteConfig.description,
    email: contact.email,
    telephone: contact.phoneHref.replace("tel:", ""),
    address: { "@type": "PostalAddress", addressCountry: address.country },
    areaServed: "Worldwide",
    sameAs: Object.values(socials),
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: contact.email,
      telephone: contact.phoneHref.replace("tel:", ""),
      availableLanguage: ["English", "Hindi"],
    },
  }
}

export function websiteSchema(): WithContext<WebSite> {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": absoluteUrl("/#website"),
    url: siteConfig.url,
    name: siteConfig.name,
    publisher: { "@id": organizationId },
    inLanguage: "en",
  }
}

export function breadcrumbSchema(
  items: { name: string; path: string }[],
): WithContext<BreadcrumbList> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  }
}

export function serviceSchema(input: {
  name: string
  description: string
  path: string
  serviceType?: string
}): WithContext<Service> {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: input.name,
    serviceType: input.serviceType ?? input.name,
    description: input.description,
    url: absoluteUrl(input.path),
    provider: { "@id": organizationId },
    areaServed: "Worldwide",
  }
}

export function articleSchema(input: {
  title: string
  description: string
  path: string
  datePublished: string
  dateModified?: string
  authorName: string
  section?: string
  keywords?: string[]
}): WithContext<Article> {
  const url = absoluteUrl(input.path)
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: input.title,
    description: input.description,
    url,
    mainEntityOfPage: url,
    image: absoluteUrl(`${input.path}/opengraph-image`),
    datePublished: input.datePublished,
    dateModified: input.dateModified ?? input.datePublished,
    author: { "@type": "Organization", name: input.authorName, url: siteConfig.url },
    publisher: { "@id": organizationId },
    articleSection: input.section,
    keywords: input.keywords?.join(", "),
    inLanguage: "en",
  }
}

const employmentTypeMap = {
  "Full-time": "FULL_TIME",
  "Part-time": "PART_TIME",
  Contract: "CONTRACTOR",
  Internship: "INTERN",
} as const

export function jobPostingSchema(role: {
  title: string
  summary: string
  path: string
  datePosted: string
  validThrough?: string
  type: keyof typeof employmentTypeMap
  remote: "Remote" | "Hybrid" | "On-site"
  location: string
}): WithContext<JobPosting> {
  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: role.title,
    description: role.summary,
    url: absoluteUrl(role.path),
    datePosted: role.datePosted,
    ...(role.validThrough && { validThrough: role.validThrough }),
    employmentType: employmentTypeMap[role.type],
    hiringOrganization: {
      "@type": "Organization",
      name: siteConfig.name,
      sameAs: siteConfig.url,
      logo: absoluteUrl("/logo.png"),
    },
    ...(role.remote === "Remote"
      ? {
          jobLocationType: "TELECOMMUTE",
          applicantLocationRequirements: { "@type": "Country", name: role.location },
        }
      : {
          jobLocation: {
            "@type": "Place",
            address: { "@type": "PostalAddress", addressCountry: siteConfig.address.country },
          },
        }),
  }
}

export function faqSchema(items: { q: string; a: string }[]): WithContext<FAQPage> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  }
}

export type JsonLdData = WithContext<Thing> | WithContext<Thing>[]
