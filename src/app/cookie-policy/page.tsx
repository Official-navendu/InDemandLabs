import type { Metadata } from "next"

import { CookieSettingsButton } from "@/components/analytics/cookie-banner"
import { LegalDocumentLayout } from "@/components/legal/legal-document-layout"
import { buttonVariants } from "@/components/ui/button"
import { cookieMeta, cookieSections } from "@/data/legal/cookie-data"
import { pageMetadata } from "@/lib/seo"

export const metadata: Metadata = pageMetadata({
  title: cookieMeta.title,
  description:
    "Cookie Policy explaining strictly necessary browser storage and optional analytics, functional, and marketing cookie preferences on InDemandLabs.",
  path: cookieMeta.canonicalPath,
})

export default function CookiePolicyPage() {
  return (
    <LegalDocumentLayout
      title={cookieMeta.title}
      canonicalPath={cookieMeta.canonicalPath}
      introduction={cookieMeta.introduction}
      effectiveDate={cookieMeta.effectiveDate}
      lastUpdated={cookieMeta.lastUpdated}
      draftNotice={cookieMeta.draftNotice}
      sections={cookieSections}
      heroActions={
        <CookieSettingsButton
          label="Manage Cookie Preferences"
          className={buttonVariants({ size: "lg", className: "cursor-pointer" })}
        />
      }
      bottomActions={
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-base font-bold text-[#0A2620]">Update Your Consent Preferences</h3>
            <p className="mt-1 text-[0.9375rem] text-[#4F5D57]">
              Open the Cookie Preferences panel at any time to accept, reject, or customize optional
              categories.
            </p>
          </div>
          <CookieSettingsButton
            label="Manage Cookie Preferences"
            className={buttonVariants({
              variant: "outline",
              size: "sm",
              className: "shrink-0 cursor-pointer",
            })}
          />
        </div>
      }
    />
  )
}
