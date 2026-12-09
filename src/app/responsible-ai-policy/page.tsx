import type { Metadata } from "next"

import { LegalDocumentLayout } from "@/components/legal/legal-document-layout"
import { responsibleAiMeta, responsibleAiSections } from "@/data/legal/responsible-ai-data"
import { pageMetadata } from "@/lib/seo"

export const metadata: Metadata = pageMetadata({
  title: responsibleAiMeta.title,
  description:
    "InDemandLabs Responsible AI Policy covering AI transparency, human oversight, accuracy limitations, privacy safeguards, and prohibited uses.",
  path: responsibleAiMeta.canonicalPath,
})

export default function ResponsibleAiPolicyPage() {
  return (
    <LegalDocumentLayout
      title={responsibleAiMeta.title}
      canonicalPath={responsibleAiMeta.canonicalPath}
      introduction={responsibleAiMeta.introduction}
      effectiveDate={responsibleAiMeta.effectiveDate}
      lastUpdated={responsibleAiMeta.lastUpdated}
      draftNotice={responsibleAiMeta.draftNotice}
      sections={responsibleAiSections}
    />
  )
}
