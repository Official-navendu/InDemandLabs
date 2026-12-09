import type { MetadataRoute } from "next"

import { absoluteUrl } from "@/lib/seo"

/**
 * Production: allow everything except internal routes. Preview deployments
 * (Vercel sets VERCEL_ENV=preview) are fully disallowed so they never get indexed.
 */
export default function robots(): MetadataRoute.Robots {
  if (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production") {
    return { rules: { userAgent: "*", disallow: "/" } }
  }
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/brand"] },
    sitemap: absoluteUrl("/sitemap.xml"),
    host: absoluteUrl("/"),
  }
}
