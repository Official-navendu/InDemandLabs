import type { Metadata } from "next"

import { LegalDocumentLayout } from "@/components/legal/legal-document-layout"
import { termsMeta, termsSections } from "@/data/legal/terms-data"
import { pageMetadata } from "@/lib/seo"

export const metadata: Metadata = pageMetadata({
  title: termsMeta.title,
  description:
    "Terms & Conditions governing access to the InDemandLabs website, enquiries, AI automation disclaimers, intellectual property, and service agreements.",
  path: termsMeta.canonicalPath,
})

export default function TermsAndConditionsPage() {
  return (
    <LegalDocumentLayout
      title={termsMeta.title}
      canonicalPath={termsMeta.canonicalPath}
      introduction={termsMeta.introduction}
      effectiveDate={termsMeta.effectiveDate}
      lastUpdated={termsMeta.lastUpdated}
      draftNotice={termsMeta.draftNotice}
      sections={termsSections}
    />
  )
}
