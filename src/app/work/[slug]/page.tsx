import { ArrowRight } from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

import { MDXContent } from "@/components/mdx/mdx-content"
import { CtaPanel } from "@/components/sections/cta-panel"
import { Breadcrumbs } from "@/components/sections/page-hero"
import { JsonLd } from "@/components/seo/json-ld"
import { CaseStudyCover } from "@/components/work/case-study-cover"
import {
  BeforeAfter,
  DeliveryTimeline,
  Gallery,
  ResultsBand,
} from "@/components/work/case-study-sections"
import { industries } from "@/data/industries"
import { services } from "@/data/services"
import { getCaseStudies, getCaseStudy } from "@/lib/content"
import { articleSchema, pageMetadata } from "@/lib/seo"

export function generateStaticParams() {
  const slugs = getCaseStudies().map((c) => ({ slug: c.slug }))
  // Cache Components needs at least one param; with no published case studies yet,
  // a placeholder slug prerenders as a 404.
  return slugs.length > 0 ? slugs : [{ slug: "coming-soon" }]
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const study = getCaseStudy(slug)
  if (!study) return {}
  return pageMetadata({
    title: study.title,
    description: study.summary,
    path: `/work/${slug}`,
    type: "article",
    // Sample content should never be indexed
    noIndex: study.sample,
  })
}

/**
 * Every valid slug is prerendered. 'navigation' keeps the whole route static and makes
 * an unknown slug resolve fully before responding, so `notFound()` returns a real HTTP
 * 404 rather than a soft 404. `instant = false` because params are read at the top.
 */
export const ensureStatic = "navigation"
export const instant = false

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params
  const study = getCaseStudy(slug)
  if (!study) notFound()

  const path = `/work/${study.slug}`
  const industry = industries.find((i) => i.slug === study.industry)
  const all = getCaseStudies()
  const next = all[(all.findIndex((c) => c.slug === study.slug) + 1) % all.length]

  const facts = [
    { label: "Client", value: study.client },
    { label: "Industry", value: industry?.name },
    { label: "Duration", value: study.duration },
    { label: "Year", value: String(study.year) },
    ...(study.region ? [{ label: "Region", value: study.region }] : []),
  ]

  return (
    <>
      <article>
        <header className="border-b">
          <div className="container-page pt-10 pb-14 md:pt-14 md:pb-20">
            <Breadcrumbs
              items={[
                { name: "Work", path: "/work" },
                { name: study.client, path },
              ]}
            />
            <div className="mt-12 grid gap-12 md:mt-16 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="eyebrow mb-6">Case study{study.sample && " · Sample content"}</p>
                <h1 className="text-[2.4rem] leading-[1.05] font-medium sm:text-5xl lg:text-6xl">
                  {study.title}
                </h1>
                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
                  {study.summary}
                </p>
              </div>
              <dl className="grid grid-cols-2 gap-x-6 gap-y-5 self-end border-t pt-6 lg:col-span-4 lg:col-start-9 lg:grid-cols-1 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                {facts.map((f) => (
                  <div key={f.label}>
                    <dt className="eyebrow">{f.label}</dt>
                    <dd className="mt-1">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </header>

        <div className="container-page pt-12 md:pt-16">
          <CaseStudyCover study={study} size="lg" />
        </div>

        <ResultsBand study={study} />

        <div className="container-page grid gap-12 py-16 md:py-20 lg:grid-cols-12">
          <aside className="space-y-8 lg:sticky lg:top-24 lg:col-span-3 lg:self-start">
            <div>
              <h2 className="eyebrow mb-3">Services</h2>
              <ul className="space-y-1.5">
                {study.services.map((s) => (
                  <li key={s}>
                    <Link
                      href={`/services/${s}`}
                      className="text-sm underline-offset-4 hover:text-accent-text hover:underline"
                    >
                      {services.find((x) => x.slug === s)?.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            {study.stack.length > 0 && (
              <div>
                <h2 className="eyebrow mb-3">Stack</h2>
                <ul className="flex flex-wrap gap-1.5">
                  {study.stack.map((t) => (
                    <li key={t} className="rounded-full border px-2.5 py-0.5 font-mono text-xs">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
          <div className="prose-idl min-w-0 lg:col-span-8 lg:col-start-5">
            <MDXContent code={study.body} />
          </div>
        </div>
        <BeforeAfter study={study} />
        <DeliveryTimeline study={study} />
        <Gallery study={study} />
      </article>

      {next && next.slug !== study.slug && (
        <nav aria-label="Next case study" className="border-t">
          <Link href={`/work/${next.slug}`} className="group container-page block py-12 md:py-16">
            <span className="eyebrow">Next case study</span>
            <span className="mt-3 flex items-center justify-between gap-6 font-display text-2xl transition-colors group-hover:text-accent-text md:text-4xl">
              {next.title}
              <ArrowRight
                aria-hidden
                className="size-6 shrink-0 transition-transform group-hover:translate-x-1"
              />
            </span>
          </Link>
        </nav>
      )}

      <CtaPanel
        title={
          <>
            Have a similar challenge? <em className="font-normal">Let&apos;s solve it.</em>
          </>
        }
      />

      <JsonLd
        data={articleSchema({
          title: study.title,
          description: study.summary,
          path,
          datePublished: `${study.year}-01-01`,
          authorName: "InDemand Labs",
          section: "Case study",
          keywords: study.stack,
        })}
      />
    </>
  )
}
