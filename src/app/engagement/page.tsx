import { ArrowUpRight, Check, Minus } from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"

import { CtaPanel } from "@/components/sections/cta-panel"
import { FaqList } from "@/components/sections/faq"
import { PageHero } from "@/components/sections/page-hero"
import { SectionHeader } from "@/components/sections/section-header"
import { JsonLd } from "@/components/seo/json-ld"
import { buttonVariants } from "@/components/ui/button"
import { comparison, engagementDetails, pricingFaqs } from "@/data/engagement"
import { engagementModels } from "@/data/home"
import { faqSchema, pageMetadata } from "@/lib/seo"

export const metadata: Metadata = pageMetadata({
  title: "Engagement Models & Pricing",
  description:
    "Fixed-price projects, dedicated development teams and support retainers. Transparent starting prices in USD and INR, milestone billing and no lock-in.",
  path: "/engagement",
})

export default function EngagementPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Engagement & pricing", path: "/engagement" }]}
        eyebrow="Engagement & pricing"
        title={
          <>
            Pay for outcomes, in the way that <em className="font-normal">fits</em> your stage.
          </>
        }
        intro="Three simple models, transparent starting prices in USD and INR, and no long lock-ins. Most clients start fixed-price and grow from there."
      >
        <Link href="/contact" className={buttonVariants({ size: "lg" })}>
          Get a quote <ArrowUpRight aria-hidden />
        </Link>
      </PageHero>

      {/* Models */}
      <section aria-label="Engagement models" className="container-page py-16 md:py-24">
        <div className="space-y-6">
          {engagementModels.map((m, i) => {
            const d = engagementDetails[m.id]
            const featured = m.id === "dedicated-team"
            return (
              <article
                key={m.id}
                id={m.id}
                className={`reveal scroll-mt-24 rounded-lg border p-7 md:p-10 ${featured ? "theme-ink border-transparent" : "bg-surface"}`}
              >
                <div className="grid gap-10 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <p className="font-mono text-sm text-accent-text">0{i + 1}</p>
                    <h2 className="mt-3 text-[1.875rem] leading-[1.1] md:text-[2.25rem] lg:text-[2.625rem]">
                      {m.name}
                    </h2>
                    <p className="mt-4 leading-relaxed text-muted-foreground">{d.description}</p>
                    <div className="mt-8 flex items-end gap-4">
                      <div>
                        <p className="eyebrow">From</p>
                        <p className="mt-1 font-display text-3xl font-extrabold">{m.from.usd}</p>
                      </div>
                      <p className="pb-1.5 font-mono text-sm text-muted-foreground">{m.from.inr}</p>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">{m.billing}</p>
                  </div>
                  <div className="lg:col-span-4">
                    <h3 className="eyebrow mb-4 font-mono tracking-[0.08em]">How it works</h3>
                    <ol className="space-y-3">
                      {d.howItWorks.map((step, j) => (
                        <li key={step} className="flex gap-3 text-[0.9375rem]">
                          <span className="font-mono text-xs leading-5 text-muted-foreground">
                            {j + 1}.
                          </span>
                          {step}
                        </li>
                      ))}
                    </ol>
                  </div>
                  <div className="lg:col-span-3">
                    <h3 className="eyebrow mb-4 font-mono tracking-[0.08em]">Great for</h3>
                    <ul className="space-y-2.5 text-sm">
                      {d.goodFit.map((g) => (
                        <li key={g} className="flex gap-2.5">
                          <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-accent-text" />
                          {g}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-5 flex gap-2.5 border-t pt-4 text-[0.9375rem] text-muted-foreground">
                      <Minus aria-hidden className="mt-0.5 size-4 shrink-0" />
                      <span>
                        <span className="sr-only">Not ideal for: </span>
                        {d.notFit}
                      </span>
                    </p>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      {/* Comparison table */}
      <section aria-labelledby="compare-title" className="bg-sunken py-20 md:py-28">
        <div className="container-page">
          <SectionHeader id="compare-title" eyebrow="Compare" title="Side by side." />
          <div className="mt-12 overflow-x-auto rounded-lg border bg-surface">
            <table className="w-full min-w-[640px] text-left text-sm">
              <caption className="sr-only">Comparison of engagement models</caption>
              <thead>
                <tr className="border-b">
                  <th scope="col" className="w-1/4 p-5">
                    <span className="sr-only">Attribute</span>
                  </th>
                  {engagementModels.map((m) => (
                    <th key={m.id} scope="col" className="p-5 font-display text-lg font-medium">
                      {m.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparison.map((row) => (
                  <tr key={row.label} className="border-b last:border-0">
                    <th scope="row" className="eyebrow p-5 font-normal">
                      {row.label}
                    </th>
                    {row.values.map((v, i) => (
                      <td key={i} className="p-5">
                        {v}
                      </td>
                    ))}
                  </tr>
                ))}
                <tr>
                  <th scope="row" className="eyebrow p-5 font-normal">
                    Starting from
                  </th>
                  {engagementModels.map((m) => (
                    <td key={m.id} className="p-5">
                      <span className="font-display text-xl">{m.from.usd}</span>{" "}
                      <span className="font-mono text-xs text-muted-foreground">{m.from.inr}</span>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-title" className="py-20 md:py-28">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow mb-5">Pricing FAQ</p>
            <h2
              id="faq-title"
              className="text-[1.875rem] leading-[1.1] md:text-[2.25rem] lg:text-[2.625rem]"
            >
              Money questions, answered plainly.
            </h2>
          </div>
          <FaqList items={pricingFaqs} className="lg:col-span-8" />
        </div>
      </section>

      <CtaPanel
        title={
          <>
            Get a fixed quote in <em className="font-normal">days</em>, not weeks.
          </>
        }
        primary={{ label: "Get a quote", href: "/contact" }}
      />

      <JsonLd data={faqSchema(pricingFaqs)} />
    </>
  )
}
