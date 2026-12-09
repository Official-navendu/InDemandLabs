import { ArrowRight } from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"

import { CtaPanel } from "@/components/sections/cta-panel"
import { PageHero } from "@/components/sections/page-hero"
import { industries } from "@/data/industries"
import { industryDetails } from "@/data/industry-details"
import { pageMetadata } from "@/lib/seo"

export const metadata: Metadata = pageMetadata({
  title: "Industries We Build Software For",
  description:
    "Software development for retail and D2C, healthcare, education, real estate, fintech, logistics and hospitality — with the domain context to ship faster.",
  path: "/industries",
})

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Industries", path: "/industries" }]}
        eyebrow="Industries"
        title={
          <>
            Domain context, so we ask <em className="font-normal">better</em> questions on day one.
          </>
        }
        intro="Every industry has its own regulations, workflows and users. We bring that context to discovery, so your first sprint builds the right thing."
      />

      <section aria-label="Industries" className="container-page py-16 md:py-24">
        <ol className="border-t">
          {industries.map((ind, i) => {
            const d = industryDetails[ind.slug]
            return (
              <li key={ind.slug} className="reveal border-b">
                <Link
                  href={`/industries/${ind.slug}`}
                  className="group grid gap-4 py-10 md:grid-cols-12 md:gap-8"
                >
                  <span className="font-mono text-sm text-accent-text md:col-span-1">0{i + 1}</span>
                  <span className="md:col-span-5">
                    <span className="block font-display text-2xl font-bold transition-colors group-hover:text-accent-text md:text-[1.75rem]">
                      {ind.name}
                    </span>
                    <span className="mt-3 block text-muted-foreground">{d.headline}</span>
                  </span>
                  <span className="flex flex-wrap content-start gap-2 md:col-span-5">
                    {d.solutions.map((s) => (
                      <span
                        key={s.title}
                        className="rounded-full border px-3 py-1 font-mono text-xs"
                      >
                        {s.title}
                      </span>
                    ))}
                  </span>
                  <span className="hidden justify-end md:col-span-1 md:flex">
                    <ArrowRight
                      aria-hidden
                      className="size-5 text-accent-text transition-transform group-hover:translate-x-1"
                    />
                  </span>
                </Link>
              </li>
            )
          })}
        </ol>
      </section>

      <CtaPanel
        title={
          <>
            Your industry isn&apos;t listed? <em className="font-normal">We learn fast.</em>
          </>
        }
      />
    </>
  )
}
