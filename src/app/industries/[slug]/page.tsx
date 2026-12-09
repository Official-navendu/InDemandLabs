import { ArrowRight, ArrowUpRight, ShieldCheck } from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

import { CtaPanel } from "@/components/sections/cta-panel"
import { FaqList } from "@/components/sections/faq"
import { PageHero } from "@/components/sections/page-hero"
import { SectionHeader } from "@/components/sections/section-header"
import { JsonLd } from "@/components/seo/json-ld"
import { ProductMockup, type MockupVariant } from "@/components/work/product-mockup"
import { buttonVariants } from "@/components/ui/button"
import { industries } from "@/data/industries"
import { industryDetails } from "@/data/industry-details"
import { services } from "@/data/services"
import { faqSchema, pageMetadata } from "@/lib/seo"

/**
 * Illustrative product visuals only where the mockup's content genuinely fits the
 * industry. Others show a two-column solutions list.
 */
const industryVisual: Partial<Record<string, MockupVariant>> = {
  "retail-d2c": "storefront",
  healthcare: "mobile",
  logistics: "dashboard",
}

function getIndustry(slug: string) {
  const industry = industries.find((i) => i.slug === slug)
  return industry ? { industry, detail: industryDetails[industry.slug] } : null
}

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }))
}

export async function generateMetadata({
  params,
}: PageProps<"/industries/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const found = getIndustry(slug)
  if (!found) return {}
  return pageMetadata({
    title: found.detail.metaTitle,
    description: found.detail.metaDescription,
    path: `/industries/${slug}`,
  })
}

/**
 * Every valid slug is prerendered. 'navigation' keeps the whole route static and makes
 * an unknown slug resolve fully before responding, so `notFound()` returns a real HTTP
 * 404 rather than a soft 404. `instant = false` because params are read at the top.
 */
export const ensureStatic = "navigation"
export const instant = false

export default async function IndustryPage({ params }: PageProps<"/industries/[slug]">) {
  const { slug } = await params
  const found = getIndustry(slug)
  if (!found) notFound()
  const { industry, detail } = found
  const path = `/industries/${industry.slug}`
  const visual = industryVisual[industry.slug]

  return (
    <>
      <PageHero
        crumbs={[
          { name: "Industries", path: "/industries" },
          { name: industry.name, path },
        ]}
        eyebrow={industry.name}
        title={detail.headline}
        intro={detail.intro}
        aside={
          <div className="theme-ink rounded-lg p-6">
            <p className="eyebrow mb-4 flex items-center gap-2">
              <ShieldCheck aria-hidden className="size-4 text-accent-text" /> Built in from day one
            </p>
            <ul className="space-y-3 text-sm">
              {detail.compliance.map((c) => (
                <li key={c} className="border-t pt-3 first:border-0 first:pt-0">
                  {c}
                </li>
              ))}
            </ul>
          </div>
        }
      >
        <Link href="/contact" className={buttonVariants({ size: "lg" })}>
          Discuss your project <ArrowUpRight aria-hidden />
        </Link>
      </PageHero>

      {/* Challenges */}
      <section aria-labelledby="challenges-title" className="py-20 md:py-28">
        <div className="container-page">
          <SectionHeader
            id="challenges-title"
            eyebrow="The challenges"
            title="What usually gets in the way."
          />
          <ol className="mt-14 grid gap-10 md:grid-cols-3">
            {detail.challenges.map((c, i) => (
              <li key={c.title} className="reveal border-t pt-6">
                <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
                <h3 className="mt-3 text-2xl font-medium">{c.title}</h3>
                <p className="mt-2 text-muted-foreground">{c.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Solutions */}
      <section aria-labelledby="solutions-title" className="bg-sunken py-20 md:py-28">
        <div className="container-page">
          <SectionHeader
            id="solutions-title"
            eyebrow="What we build"
            title={`Solutions for ${industry.name}.`}
          />
          <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:items-center">
            <ol
              className={visual ? "lg:col-span-7" : "grid gap-x-12 md:grid-cols-2 lg:col-span-12"}
            >
              {detail.solutions.map((sol, i) => (
                <li
                  key={sol.title}
                  className="reveal grid grid-cols-[2.5rem_1fr] gap-x-2 border-t py-6 last:border-b"
                >
                  <span className="font-mono text-sm leading-8 text-accent-text">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-xl font-bold md:text-2xl">{sol.title}</h3>
                    <p className="mt-2 text-muted-foreground">{sol.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
            {visual && (
              <div
                aria-hidden
                className={`theme-ink relative isolate overflow-hidden rounded-lg px-8 pt-10 lg:col-span-5 ${visual === "mobile" ? "pb-0" : "pb-10"}`}
              >
                <div className="bg-grid absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black,transparent)] opacity-20" />
                <div className="absolute -right-20 -bottom-20 -z-10 size-72 rounded-full bg-[#0F6B52]/20 blur-3xl" />
                <ProductMockup
                  variant={visual}
                  url="app.yourproduct.com"
                  className="mx-auto max-w-md overflow-hidden rounded-lg"
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Relevant services */}
      <section aria-labelledby="svc-title" className="container-page py-20 md:py-28">
        <h2 id="svc-title" className="eyebrow mb-6">
          Relevant services
        </h2>
        <ul className="grid border-t md:grid-cols-3">
          {detail.services.map((slug, i) => {
            const s = services.find((x) => x.slug === slug)!
            return (
              <li key={slug} className={`border-b ${i > 0 ? "md:border-l md:pl-8" : ""} md:pr-8`}>
                <Link href={`/services/${slug}`} className="group block py-6">
                  <span className="flex items-center justify-between font-display text-2xl transition-colors group-hover:text-accent-text">
                    {s.name}
                    <ArrowRight
                      aria-hidden
                      className="size-4 transition-transform group-hover:translate-x-1"
                    />
                  </span>
                  <span className="mt-1.5 block text-sm text-muted-foreground">{s.blurb}</span>
                </Link>
              </li>
            )
          })}
        </ul>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-title" className="border-t py-20 md:py-28">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow mb-5">FAQ</p>
            <h2 id="faq-title" className="text-[1.75rem] leading-[1.2] md:text-[2.25rem]">
              {industry.name} questions
            </h2>
          </div>
          <FaqList items={detail.faqs} className="lg:col-span-8" />
        </div>
      </section>

      <CtaPanel
        title={
          <>
            Building for <em className="font-normal">{industry.name}</em>?
          </>
        }
      />

      <JsonLd data={faqSchema(detail.faqs)} />
    </>
  )
}
