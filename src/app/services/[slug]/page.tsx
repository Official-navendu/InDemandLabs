import { ArrowRight, ArrowUpRight, Check } from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

import { CtaPanel } from "@/components/sections/cta-panel"
import { FaqList } from "@/components/sections/faq"
import { AccentText, PageHero } from "@/components/sections/page-hero"
import { SectionHeader } from "@/components/sections/section-header"
import { FlagshipServicePage } from "@/components/services/flagship-service-page"
import { ServiceVisual } from "@/components/services/service-visual"
import { JsonLd } from "@/components/seo/json-ld"
import { buttonVariants } from "@/components/ui/button"
import { flagshipServices, type FlagshipSlug } from "@/data/flagship-services"
import { serviceDetails } from "@/data/service-details"
import { services } from "@/data/services"
import { faqSchema, pageMetadata, serviceSchema } from "@/lib/seo"

function isFlagshipSlug(slug: string): slug is FlagshipSlug {
  return slug in flagshipServices
}

function getService(slug: string) {
  const service = services.find((s) => s.slug === slug)
  return service ? { service, detail: serviceDetails[service.slug] } : null
}

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const found = getService(slug)
  if (!found) return {}
  if (isFlagshipSlug(slug)) {
    const flagship = flagshipServices[slug]
    return pageMetadata({
      title: flagship.metaTitle,
      description: flagship.metaDescription,
      path: `/services/${slug}`,
    })
  }
  return pageMetadata({
    title: found.detail.metaTitle,
    description: found.detail.metaDescription,
    path: `/services/${slug}`,
  })
}

/**
 * Every valid slug is prerendered. 'navigation' keeps the whole route static and makes
 * an unknown slug resolve fully before responding, so `notFound()` returns a real HTTP
 * 404 rather than a soft 404. `instant = false` because params are read at the top.
 */
export const ensureStatic = "navigation"
export const instant = false

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params
  const found = getService(slug)
  if (!found) notFound()
  const { service, detail } = found
  const path = `/services/${service.slug}`

  // Detailed pages (AI & Automation, Websites, Mobile Apps): their richer body, with our
  // own service name, headline and intro in the hero.
  if (isFlagshipSlug(slug)) {
    const flagship = flagshipServices[slug]
    return (
      <FlagshipServicePage
        data={{
          ...flagship,
          name: service.name,
          hero: {
            ...flagship.hero,
            eyebrow: service.name,
            headline: detail.headline,
            accent: detail.accent,
            intro: detail.intro,
          },
        }}
      />
    )
  }

  return (
    <>
      <PageHero
        crumbs={[
          { name: "Services", path: "/services" },
          { name: service.name, path },
        ]}
        eyebrow={service.name}
        title={<AccentText text={detail.headline} accent={detail.accent} />}
        intro={detail.intro}
        aside={<ServiceVisual slug={service.slug} />}
      >
        <Link href={`/contact?service=${service.slug}`} className={buttonVariants({ size: "lg" })}>
          Get a quote <ArrowUpRight aria-hidden />
        </Link>
        {detail.plannerType && (
          <Link href="/#planner" className={buttonVariants({ variant: "outline", size: "lg" })}>
            See a typical timeline
          </Link>
        )}
      </PageHero>

      {/* Ideal for */}
      <section aria-label="Ideal for" className="border-b bg-sunken">
        <div className="container-page flex flex-col gap-4 py-6 md:flex-row md:items-center md:gap-10">
          <p className="eyebrow shrink-0">Ideal for</p>
          <ul className="flex flex-wrap gap-x-8 gap-y-2">
            {detail.idealFor.map((item) => (
              <li key={item} className="flex items-center gap-2.5">
                <Check aria-hidden className="size-4 shrink-0 text-accent-text" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* What's included */}
      <section aria-labelledby="included-title" className="py-20 md:py-28">
        <div className="container-page">
          <SectionHeader
            id="included-title"
            eyebrow="What's included"
            title="Scope that covers the whole job."
          />
          <div className="mt-14 grid gap-x-16 gap-y-12 md:grid-cols-2">
            {detail.included.map((group, i) => (
              <div
                key={group.title}
                className="reveal grid grid-cols-[3rem_1fr] gap-x-2 border-t pt-6"
              >
                <span className="font-display text-3xl leading-none text-accent-text">{i + 1}</span>
                <div>
                  <h3 className="text-2xl font-medium">{group.title}</h3>
                  <ul className="mt-4 grid gap-2.5 text-[0.95rem] text-muted-foreground">
                    {group.items.map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <Check aria-hidden className="mt-1 size-4 shrink-0 text-foreground/50" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section aria-labelledby="process-title" className="theme-ink py-20 md:py-28">
        <div className="container-page">
          <SectionHeader
            id="process-title"
            eyebrow="How we deliver"
            title="A clear path from idea to launch."
          />
          <ol className="mt-14 border-t">
            {detail.process.map((step, i) => (
              <li
                key={step.name}
                className="reveal grid gap-2 border-b py-7 md:grid-cols-12 md:items-baseline md:gap-6"
              >
                <span className="font-mono text-sm text-accent-text md:col-span-1">0{i + 1}</span>
                <h3 className="text-2xl font-medium md:col-span-4 md:text-3xl">{step.name}</h3>
                <p className="text-muted-foreground md:col-span-7">{step.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Tech + deliverables */}
      <section aria-label="Technology and deliverables" className="py-20 md:py-28">
        <div className="container-page grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="eyebrow mb-5">Technology</p>
            <h2 className="text-3xl font-medium md:text-4xl">Tools we use</h2>
            <ul className="mt-8 flex flex-wrap gap-2">
              {detail.tech.map((t) => (
                <li key={t} className="rounded-full border px-3.5 py-1.5 font-mono text-sm">
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow mb-5">Deliverables</p>
            <h2 className="text-3xl font-medium md:text-4xl">What you walk away with</h2>
            <ul className="mt-8 border-t">
              {detail.deliverables.map((d) => (
                <li key={d} className="flex items-center gap-3 border-b py-3.5">
                  <Check aria-hidden className="size-4 shrink-0 text-accent-text" />
                  {d}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-title" className="bg-sunken py-20 md:py-28">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow mb-5">FAQ</p>
            <h2 id="faq-title" className="text-4xl leading-[1.05] font-medium md:text-5xl">
              {service.name} questions
            </h2>
          </div>
          <FaqList items={detail.faqs} className="lg:col-span-8" />
        </div>
      </section>

      {/* Related */}
      <section aria-labelledby="related-title" className="container-page pt-20 md:pt-28">
        <h2 id="related-title" className="eyebrow mb-6">
          Often paired with
        </h2>
        <ul className="grid border-t md:grid-cols-3">
          {detail.related.map((slug, i) => {
            const rel = services.find((s) => s.slug === slug)!
            return (
              <li key={slug} className={`border-b ${i > 0 ? "md:border-l md:pl-8" : ""} md:pr-8`}>
                <Link href={`/services/${slug}`} className="group block py-6">
                  <span className="flex items-center justify-between font-display text-2xl transition-colors group-hover:text-accent-text">
                    {rel.name}
                    <ArrowRight
                      aria-hidden
                      className="size-4 transition-transform group-hover:translate-x-1"
                    />
                  </span>
                  <span className="mt-1.5 block text-sm text-muted-foreground">{rel.blurb}</span>
                </Link>
              </li>
            )
          })}
        </ul>
      </section>

      <CtaPanel
        title={
          <>
            Let&apos;s talk <em className="font-normal">{service.name}</em>.
          </>
        }
        primary={{ label: "Get a quote", href: `/contact?service=${service.slug}` }}
      />

      <JsonLd
        data={[
          serviceSchema({ name: service.name, description: detail.metaDescription, path }),
          faqSchema(detail.faqs),
        ]}
      />
    </>
  )
}
