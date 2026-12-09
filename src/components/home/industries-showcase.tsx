import { ArrowRight, ArrowUpRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

import { SectionHeader } from "@/components/sections/section-header"
import { industries } from "@/data/industries"
import { industryEditorialConfigs } from "@/data/industry-editorial-configs"

/** Home: who we build for — one photo card per industry, each linking to its page. */
export function IndustriesShowcase() {
  return (
    <section aria-labelledby="industries-title" className="py-20 md:py-28">
      <div className="container-page">
        <SectionHeader
          id="industries-title"
          eyebrow="Industries we serve"
          title={
            <>
              Built for businesses <em>like yours</em>.
            </>
          }
          intro="Every industry has its own workflows, rules and customers. We bring that context from day one, so the first version fits how your business actually runs."
        />

        {/* Phones: one swipeable row (the next card peeks in). Tablet up: a grid. */}
        <p aria-hidden className="mt-10 text-center text-sm text-muted-foreground sm:hidden">
          Swipe to see all {industries.length} industries →
        </p>
        <ul
          aria-label="Industries"
          className="-mx-4 mt-4 flex snap-x snap-mandatory [scrollbar-width:none] gap-4 overflow-x-auto px-4 pb-3 sm:mx-0 sm:mt-14 sm:grid sm:snap-none sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4 [&::-webkit-scrollbar]:hidden"
        >
          {industries.map((industry) => {
            const { imageSrc } = industryEditorialConfigs[industry.slug]
            return (
              <li
                key={industry.slug}
                className="w-[78%] shrink-0 snap-start scroll-ml-4 sm:w-auto sm:shrink"
              >
                <Link
                  href={`/industries/${industry.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] border bg-surface shadow-card transition-[box-shadow,border-color] duration-300 hover:border-[var(--border-strong)] hover:shadow-card-hover focus-visible:outline-offset-4"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-sunken">
                    {/* Decorative: the card's text names the industry */}
                    <Image
                      src={imageSrc}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/25 to-transparent" />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-lg leading-snug font-bold">{industry.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {industry.blurb}
                    </p>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-accent-text">
                      Explore industry
                      <ArrowRight
                        aria-hidden
                        className="size-4 transition-transform group-hover:translate-x-0.5"
                      />
                    </span>
                  </div>
                </Link>
              </li>
            )
          })}
        </ul>

        <p className="mt-10 text-center">
          <Link
            href="/industries"
            className="inline-flex items-center gap-1.5 font-semibold text-accent-text hover:underline"
          >
            See all industries <ArrowUpRight aria-hidden className="size-4" />
          </Link>
        </p>
      </div>
    </section>
  )
}
