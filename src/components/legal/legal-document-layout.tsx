import type { ReactNode } from "react"
import Link from "next/link"
import { ArrowUp, Calendar, FileCheck2, Mail, Phone, ShieldAlert } from "lucide-react"

import { Breadcrumbs } from "@/components/sections/page-hero"
import { siteConfig } from "@/config/site"

export type LegalSection = {
  id: string
  title: string
  paragraphs: readonly string[]
  bullets?: readonly string[]
  note?: string
}

export type LegalDocumentProps = {
  title: string
  canonicalPath: string
  /** Kept for callers; the label chip above the title is no longer shown */
  eyebrow?: string
  introduction: string
  effectiveDate: string
  lastUpdated: string
  draftNotice: string
  sections: readonly LegalSection[]
  heroActions?: ReactNode
  bottomActions?: ReactNode
}

const legalCrossLinks = [
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Cookie Policy", href: "/cookie-policy" },
  { label: "Responsible AI Policy", href: "/responsible-ai-policy" },
] as const

export function LegalDocumentLayout({
  title,
  canonicalPath,
  introduction,
  effectiveDate,
  lastUpdated,
  draftNotice,
  sections,
  heroActions,
  bottomActions,
}: LegalDocumentProps) {
  return (
    <div id="top" className="bg-[#FAF8F2] text-[#0A2620]">
      {/* Clean Legal Hero */}
      <section className="border-b border-[#E7E2D4] bg-[#FAF8F2]">
        <div className="mx-auto max-w-7xl px-6 pt-28 pb-12 sm:px-8 lg:px-10 lg:pt-32 lg:pb-14">
          <Breadcrumbs items={[{ name: title, path: canonicalPath }]} />

          <div className="max-w-3xl">
            <h1 className="text-[2.125rem] leading-[1.08] font-bold text-[#0A2620] sm:text-[2.75rem] lg:text-[3.25rem]">
              {title}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-[#4F5D57]">{introduction}</p>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-sm text-[#4F5D57]">
              <span className="inline-flex items-center gap-2">
                <Calendar className="h-4 w-4 text-[#0F6B52]" aria-hidden="true" />
                <strong className="font-semibold text-[#0A2620]">Effective Date:</strong>{" "}
                {effectiveDate}
              </span>
              <span className="inline-flex items-center gap-2">
                <FileCheck2 className="h-4 w-4 text-[#0F6B52]" aria-hidden="true" />
                <strong className="font-semibold text-[#0A2620]">Last Updated:</strong>{" "}
                {lastUpdated}
              </span>
            </div>

            {heroActions && <div className="mt-6">{heroActions}</div>}
          </div>
        </div>
      </section>

      {/* Main Content + Table of Contents */}
      <section className="mx-auto max-w-7xl px-6 py-12 sm:px-8 lg:px-10 lg:py-16">
        {/* Draft Review Banner */}
        <div className="mb-10 flex items-start gap-3.5 rounded-2xl border border-[#D4A537]/50 bg-[#F3EFE4] p-4 sm:p-5">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#9A6F10]" aria-hidden="true" />
          <p className="text-sm leading-[1.6] text-[#3C4A44]">{draftNotice}</p>
        </div>

        {/* Mobile Table of Contents */}
        <details className="mb-8 rounded-2xl border border-[#E7E2D4] bg-white p-4 lg:hidden">
          <summary className="cursor-pointer text-sm font-bold text-[#0A2620]">
            Table of Contents ({sections.length} Sections)
          </summary>
          <nav aria-label={`${title} sections`} className="mt-4">
            <ol className="space-y-2 border-t border-[#E7E2D4] pt-3 text-sm">
              {sections.map((sec) => (
                <li key={sec.id}>
                  <a
                    href={`#${sec.id}`}
                    className="block py-0.5 font-medium text-[#4F5D57] transition-colors hover:text-[#0F6B52]"
                  >
                    {sec.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </details>

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Desktop Sticky Table of Contents */}
          <aside className="hidden lg:col-span-4 lg:block">
            <div className="sticky top-28 rounded-2xl border border-[#E7E2D4] bg-white p-5">
              <p className="text-[12px] font-bold tracking-[0.14em] text-[#0F6B52] uppercase">
                On This Page
              </p>
              <nav
                aria-label={`${title} table of contents`}
                className="mt-4 max-h-[68vh] overflow-y-auto pr-2"
              >
                <ol className="space-y-2 text-sm">
                  {sections.map((sec) => (
                    <li key={sec.id}>
                      <a
                        href={`#${sec.id}`}
                        className="block rounded-lg px-2.5 py-1.5 font-medium text-[#4F5D57] transition-colors hover:bg-[#FAF8F2] hover:text-[#0F6B52]"
                      >
                        {sec.title}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </div>
          </aside>

          {/* Readable Legal Prose */}
          <div className="lg:col-span-8">
            <div className="max-w-3xl space-y-10">
              {sections.map((sec) => (
                <article
                  key={sec.id}
                  id={sec.id}
                  className="scroll-mt-28 border-b border-[#E7E2D4] pb-8 last:border-b-0"
                >
                  <h2 className="text-2xl leading-snug font-bold text-[#0A2620]">{sec.title}</h2>

                  <div className="mt-3.5 space-y-3.5 text-base leading-[1.7] text-[#4F5D57]">
                    {sec.paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>

                  {sec.bullets && sec.bullets.length > 0 && (
                    <ul className="mt-4 list-disc space-y-2.5 pl-5 text-[0.9375rem] leading-[1.65] text-[#3C4A44]">
                      {sec.bullets.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  )}

                  {sec.note && (
                    <div className="mt-4 rounded-xl border border-[#D3E6DB] bg-[#E6F1EA] p-4 text-[0.9375rem] leading-[1.6] text-[#0B5440]">
                      {sec.note}
                    </div>
                  )}
                </article>
              ))}

              {bottomActions && (
                <div className="rounded-2xl border border-[#E7E2D4] bg-white p-6">
                  {bottomActions}
                </div>
              )}

              {/* Verified Contact & Related Legal Pages */}
              <div className="rounded-2xl border border-[#E7E2D4] bg-[#F3EFE4] p-6">
                <h2 className="text-lg font-bold text-[#0A2620]">
                  Legal &amp; Compliance Enquiries
                </h2>
                <p className="mt-2 text-[0.9375rem] leading-[1.6] text-[#4F5D57]">
                  Questions regarding this policy may be directed to {siteConfig.name} using our
                  verified contact channels:
                </p>
                <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-[#0A2620]">
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="inline-flex items-center gap-2 text-[#0F6B52] hover:underline"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    {siteConfig.contact.email}
                  </a>
                  <a
                    href={siteConfig.contact.phoneHref}
                    className="inline-flex items-center gap-2 text-[#0F6B52] hover:underline"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    {siteConfig.contact.phone}
                  </a>
                  <Link href="/contact" className="text-[#0F6B52] hover:underline">
                    Contact Form →
                  </Link>
                </div>

                <div className="mt-5 border-t border-[#D6CFBB] pt-4">
                  <p className="text-[12px] font-semibold tracking-[0.12em] text-[#4F5D57] uppercase">
                    Related Legal Documents
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2.5">
                    {legalCrossLinks.map((link) => {
                      const isCurrent = link.href === canonicalPath
                      return (
                        <Link
                          key={link.href}
                          href={link.href}
                          aria-current={isCurrent ? "page" : undefined}
                          className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                            isCurrent
                              ? "border-[#0F6B52] bg-[#0F6B52] text-white"
                              : "border-[#D6CFBB] bg-white text-[#0A2620] hover:border-[#0F6B52] hover:text-[#0F6B52]"
                          }`}
                        >
                          {link.label}
                        </Link>
                      )
                    })}
                  </div>
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <a
                  href="#top"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F6B52] hover:underline"
                >
                  <ArrowUp className="h-4 w-4" aria-hidden="true" />
                  Back to top
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
