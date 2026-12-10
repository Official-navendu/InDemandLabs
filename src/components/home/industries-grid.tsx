import { ArrowRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

import { SectionHeader } from "@/components/sections/section-header"
import { industries } from "@/data/industries"

/** Homepage Industries section: photo cards for all 8 industry verticals with direct links. */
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

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-[1.375rem]">
          {industries.map((ind) => (
            <article
              key={ind.slug}
              className="group relative flex flex-col overflow-hidden rounded-[1.25rem] border border-[#E7E2D4] bg-white shadow-[0_2px_10px_-4px_rgb(10_38_32/0.08)] transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_40px_-26px_rgb(10_38_32/0.3)]"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#F3EFE4]">
                <Image
                  src={`/images/industries/${ind.slug}.jpg`}
                  alt=""
                  fill
                  sizes="(min-width: 1280px) 290px, (min-width: 1024px) 23vw, (min-width: 640px) 46vw, 92vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col px-5 pt-6 pb-6">
                <h3 className="text-[1.1875rem] leading-snug font-semibold text-[#0A2620]">
                  {ind.name}
                </h3>
                <p className="mt-3 text-[0.9375rem] leading-[1.55] text-[#4F5D57]">{ind.blurb}</p>
                <Link
                  href={`/industries/${ind.slug}`}
                  aria-label={`Explore ${ind.name} industry solutions`}
                  className="mt-auto inline-flex items-center gap-2 pt-5 text-[0.9375rem] font-semibold text-[#0B4A3A] after:absolute after:inset-0 focus-visible:outline-none after:rounded-[1.25rem] focus-visible:after:ring-2 focus-visible:after:ring-[#0F6B52]"
                >
                  Explore industry
                  <ArrowRight
                    aria-hidden
                    className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
