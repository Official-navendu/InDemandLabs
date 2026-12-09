import type { Metadata } from "next"

import { LegalPage } from "@/components/legal/legal-page"
import { getLegalPage } from "@/lib/content"
import { pageMetadata } from "@/lib/seo"

const page = getLegalPage("terms")

export const metadata: Metadata = pageMetadata({
  title: "Terms of Use",
  description: page.description,
  path: "/terms",
})

export default function TermsPage() {
  return <LegalPage slug="terms" />
}
