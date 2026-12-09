import type { Metadata } from "next"

import { LegalPage } from "@/components/legal/legal-page"
import { getLegalPage } from "@/lib/content"
import { pageMetadata } from "@/lib/seo"

const page = getLegalPage("privacy")

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description: page.description,
  path: "/privacy",
})

export default function PrivacyPage() {
  return <LegalPage slug="privacy" />
}
