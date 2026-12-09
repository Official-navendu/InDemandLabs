import type { Metadata, Viewport } from "next"
import { Geist_Mono, Plus_Jakarta_Sans } from "next/font/google"
import { SpeedInsights } from "@vercel/speed-insights/next"
import { ViewTransition } from "react"

import { Analytics } from "@/components/analytics/analytics"
import { CookieBanner } from "@/components/analytics/cookie-banner"
import { ThemeSwitcher } from "@/components/dev/theme-switcher"
import { SiteFooter } from "@/components/layout/site-footer"
import { SiteHeader } from "@/components/layout/site-header"
import { JsonLd } from "@/components/seo/json-ld"
import { siteConfig } from "@/config/site"
import { siteTheme, themeColor } from "@/config/theme"
import { organizationSchema, websiteSchema } from "@/lib/seo"
import "./globals.css"

const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], display: "swap" })
const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
})

const defaultTitle = `${siteConfig.name} — Web apps, SaaS & AI engineering`

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: defaultTitle, template: `%s · ${siteConfig.name}` },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    url: "/",
    title: defaultTitle,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: siteConfig.description,
  },
  formatDetection: { telephone: false },
}

export const viewport: Viewport = {
  themeColor,
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme={siteTheme}
      className={`${jakarta.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <a
          href="#main"
          className="fixed top-3 left-3 z-[60] -translate-y-24 rounded-md bg-signal px-4 py-2 text-sm font-medium text-white transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" tabIndex={-1} className="flex-1 outline-none">
          {/* Page-to-page transition (CSS in globals.css; off for reduced motion) */}
          <ViewTransition default="page">{children}</ViewTransition>
        </main>
        <SiteFooter />
        <CookieBanner /> {process.env.NODE_ENV !== "production" && <ThemeSwitcher />}
        <Analytics />
        {/* Real-user Core Web Vitals on Vercel deployments (no-op elsewhere, no cookies) */}
        {process.env.VERCEL && <SpeedInsights />}
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
      </body>
    </html>
  )
}
