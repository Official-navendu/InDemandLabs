import { ArrowRight } from "lucide-react"
import Link from "next/link"

import { industryIcons } from "@/components/industries/industry-visual"
import { SectionHeader } from "@/components/sections/section-header"
import { industries } from "@/data/industries"

/** Homepage Industries section showcasing all 8 industry verticals with direct links. */
export function IndustriesGrid() {
  return (
    <section aria-labelledby="home-industries-title" className="border-t border-[#E7E2D4] bg-[#F3EFE4]/55 py-16 md:py-24">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            id="home-industries-title"
            eyebrow="INDUSTRIES WE EMPOWER"
            title={
              <>
                Domain-ready engineering across <em>eight key sectors</em>.
              </>
            }
            intro="Technology, AI automation, and digital platforms tailored to the operational realities of your industry."
          />
          <Link
            href="/industries"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#0F6B52] hover:underline"
          >
            View all industries <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((ind) => {
            const Icon = industryIcons[ind.slug]
            return (
              <article
                key={ind.slug}
                className="group relative flex flex-col justify-between rounded-2xl border border-[#E7E2D4] bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0F6B52]/45 hover:shadow-[0_18px_40px_-28px_rgb(10_38_32/0.25)]"
              >
                <div>
                  <span className="grid size-10 place-items-center rounded-xl border border-[#D3E6DB] bg-[#E6F1EA] text-[#0F6B52] transition-colors group-hover:bg-[#0F6B52] group-hover:text-[#F0C75E]">
                    <Icon aria-hidden className="size-4.5" />
                  </span>
                  <h3 className="mt-4 text-base font-bold text-[#0A2620]">{ind.name}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#4F5D57]">{ind.blurb}</p>
                </div>

                <Link
                  href={`/industries/${ind.slug}`}
                  aria-label={`Explore ${ind.name} industry solutions`}
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F6B52] after:absolute after:inset-0 group-hover:underline"
                >
                  Explore Industry
                  <ArrowRight
                    aria-hidden
                    className="size-3.5 transition-transform group-hover:translate-x-0.5"
                  />
                </Link>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
