import type { Metadata } from "next"

import { LegalDocumentLayout } from "@/components/legal/legal-document-layout"
import { privacyMeta, privacySections } from "@/data/legal/privacy-data"
import { pageMetadata } from "@/lib/seo"

export const metadata: Metadata = pageMetadata({
  title: privacyMeta.title,
  description:
    "Privacy Policy explaining how InDemandLabs collects, uses, stores, and protects personal information, AI processing boundaries, and international privacy rights.",
  path: privacyMeta.canonicalPath,
})

export default function PrivacyPolicyPage() {
  return (
    <LegalDocumentLayout
      title={privacyMeta.title}
      canonicalPath={privacyMeta.canonicalPath}
      introduction={privacyMeta.introduction}
      effectiveDate={privacyMeta.effectiveDate}
      lastUpdated={privacyMeta.lastUpdated}
      draftNotice={privacyMeta.draftNotice}
      sections={privacySections}
    />
  )
}
