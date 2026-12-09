import { ArrowUpRight } from "lucide-react"
import Link from "next/link"

import { SectionHeader } from "@/components/sections/section-header"
import { CaseStudyCover } from "@/components/work/case-study-cover"
import { industries } from "@/data/industries"
import { getCaseStudies } from "@/lib/content"

const industryName = (slug: string) => industries.find((i) => i.slug === slug)?.name ?? slug

/** Case studies as cards that stack on top of each other as you scroll (pure CSS sticky). */
export function WorkStack() {
  const studies = getCaseStudies().slice(0, 3)
  if (studies.length === 0) return null

  return (
    <section aria-labelledby="work-title" className="py-20 md:py-28">
      <div className="container-page">
        <SectionHeader
          id="work-title"
          eyebrow="Selected work"
          title={
            <>
              Outcomes, not <em>output</em>.
            </>
          }
          intro="A few things we've shipped, and what changed for the business because of them."
        />

        <ol className="mt-14 space-y-6 md:space-y-10">
          {studies.map((s, i) => (
            <li key={s.slug} className="md:sticky" style={{ top: `calc(7rem + ${i * 1.75}rem)` }}>
              <article className="group relative grid overflow-hidden rounded-[2rem] border border-border bg-surface shadow-[0_30px_70px_-40px_rgb(10_38_32/0.22)] transition-colors hover:border-[var(--signal)] md:grid-cols-2">
                <div className="flex flex-col p-7 md:p-10 lg:p-12">
                  <p className="text-sm font-semibold text-accent-text">
                    {s.client} · {industryName(s.industry)}
                  </p>
                  <h3 className="mt-3 text-xl leading-[1.25] font-bold md:text-[1.625rem]">
                    <Link href={`/work/${s.slug}`} className="after:absolute after:inset-0">
                      {s.title}
                    </Link>
                  </h3>
                  <p className="mt-4 text-[0.95rem] leading-[1.65] text-muted-foreground">
                    {s.summary}
                  </p>
                  {s.metrics.length > 0 && (
                    <dl className="mt-8 grid grid-cols-2 gap-3 md:mt-auto md:pt-8">
                      {s.metrics.slice(0, 2).map((m) => (
                        <div key={m.label} className="rounded-2xl bg-sunken p-4">
                          <dd className="text-gradient text-2xl font-extrabold tracking-tight md:text-[1.75rem]">
                            {m.value}
                          </dd>
                          <dt className="mt-1 text-sm leading-snug text-muted-foreground">
                            {m.label}
                          </dt>
                        </div>
                      ))}
                    </dl>
                  )}
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold">
                    Read the case study
                    <ArrowUpRight
                      aria-hidden
                      className="size-4 text-accent-text transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </span>
                </div>
                <div className="relative p-3 md:p-4">
                  <CaseStudyCover study={s} size="lg" className="h-full rounded-[1.5rem]" />
                </div>
              </article>
            </li>
          ))}
        </ol>

        <p className="mt-12 text-center">
          <Link href="/work" className="font-semibold text-accent-text hover:underline">
            All case studies →
          </Link>
        </p>
      </div>
    </section>
  )
}
