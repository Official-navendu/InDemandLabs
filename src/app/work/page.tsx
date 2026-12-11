import { ArrowUpRight } from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"

import { CtaPanel } from "@/components/sections/cta-panel"
import { ExploreEcosystemLinks } from "@/components/sections/explore-links"
import { PageHero } from "@/components/sections/page-hero"
import { buttonVariants } from "@/components/ui/button"
import { CaseStudyCover } from "@/components/work/case-study-cover"
import { ProductMockup } from "@/components/work/product-mockup"
import { siteConfig } from "@/config/site"
import { industries } from "@/data/industries"
import { services } from "@/data/services"
import { getCaseStudies } from "@/lib/content"
import { pageMetadata } from "@/lib/seo"

export const metadata: Metadata = pageMetadata({
  title: "Work & Case Studies",
  description:
    "Case studies from InDemand Labs: SaaS platforms, AI automation, mobile apps and websites built for startups, SMBs and enterprises.",
  path: "/work",
})

const serviceName = (slug: string) => services.find((s) => s.slug === slug)?.name ?? slug
const industryName = (slug: string) => industries.find((i) => i.slug === slug)?.name ?? slug

export default function WorkPage() {
  const studies = getCaseStudies()
  const [featured, ...rest] = studies

  return (
    <>
      <PageHero
        crumbs={[{ name: "Work", path: "/work" }]}
        eyebrow="Selected work"
        title={
          <>
            Products we&apos;ve <em className="font-normal">shipped</em>, and what changed because
            of them.
          </>
        }
        intro="Every engagement is measured by outcomes: faster operations, happier users, more revenue. Here's a selection."
      />

      {studies.length === 0 ? (
        <section aria-label="Case studies coming soon" className="container-page py-16 md:py-24">
          <div className="theme-ink relative isolate grid gap-10 overflow-hidden rounded-lg p-8 md:p-12 lg:grid-cols-12 lg:items-center">
            <div className="bg-grid absolute inset-0 -z-10 [mask-image:linear-gradient(to_right,black,transparent)] opacity-20" />
            <div className="absolute -right-24 -bottom-24 -z-10 size-96 rounded-full bg-[#0F6B52]/20 blur-3xl" />
            <div className="lg:col-span-6">
              <p className="eyebrow mb-5">Case studies</p>
              <h2 className="text-[1.875rem] leading-[1.1] md:text-[2.25rem] lg:text-[2.625rem]">
                Detailed write-ups are on their way.
              </h2>
              <p className="mt-5 max-w-md text-muted-foreground">
                Many of our projects are under NDA. On a call we can walk you through relevant work,
                live products and references in your industry.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={siteConfig.contact.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonVariants({ size: "lg" })}
                >
                  Book a walkthrough <ArrowUpRight aria-hidden />
                </a>
                <Link
                  href="/services"
                  className={buttonVariants({ variant: "outline", size: "lg" })}
                >
                  Explore services
                </Link>
              </div>
            </div>
            <ProductMockup
              variant="dashboard"
              url="app.yourproduct.com"
              className="hidden overflow-hidden rounded-lg opacity-90 lg:col-span-6 lg:block"
            />
          </div>
        </section>
      ) : (
        <section aria-label="Case studies" className="container-page py-16 md:py-24">
          {featured && (
            <article className="group grid gap-8 lg:grid-cols-12 lg:items-center">
              <Link
                href={`/work/${featured.slug}`}
                className="lg:col-span-7"
                tabIndex={-1}
                aria-hidden
              >
                <CaseStudyCover
                  study={featured}
                  size="lg"
                  className="transition-transform duration-500 group-hover:-translate-y-1"
                />
              </Link>
              <div className="lg:col-span-5">
                <p className="eyebrow">
                  {featured.client} ·{" "}
                  <Link href={`/industries/${featured.industry}`} className="hover:underline">
                    {industryName(featured.industry)}
                  </Link>
                </p>
                <h2 className="mt-4 text-2xl leading-[1.2] md:text-[2rem]">
                  <Link
                    href={`/work/${featured.slug}`}
                    className="transition-colors group-hover:text-accent-text"
                  >
                    {featured.title}
                  </Link>
                </h2>
                <p className="mt-4 leading-relaxed text-muted-foreground">{featured.summary}</p>
                <p className="mt-6 flex flex-wrap gap-2">
                  {featured.services.map((s) => (
                    <Link
                      key={s}
                      href={`/services/${s}`}
                      className="rounded-full border px-3 py-1 font-mono text-xs transition-colors hover:border-[#0F6B52] hover:text-[#0F6B52]"
                    >
                      {serviceName(s)}
                    </Link>
                  ))}
                </p>
              </div>
            </article>
          )}

          {rest.length > 0 && (
            <ul className="mt-20 grid gap-x-10 gap-y-16 md:grid-cols-2">
              {rest.map((study) => (
                <li key={study.slug} className="reveal">
                  <article className="group">
                    <Link href={`/work/${study.slug}`} tabIndex={-1} aria-hidden>
                      <CaseStudyCover
                        study={study}
                        className="transition-transform duration-500 group-hover:-translate-y-1"
                      />
                    </Link>
                    <p className="eyebrow mt-6">
                      {study.client} · {industryName(study.industry)}
                    </p>
                    <h2 className="mt-3 text-xl leading-snug md:text-[1.375rem]">
                      <Link
                        href={`/work/${study.slug}`}
                        className="inline-flex items-start gap-2 transition-colors group-hover:text-accent-text"
                      >
                        {study.title}
                        <ArrowUpRight aria-hidden className="mt-1 size-5 shrink-0" />
                      </Link>
                    </h2>
                  </article>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      <ExploreEcosystemLinks
        eyebrow="Explore Capabilities"
        title="Browse by Service or Industry"
        surface="sand"
      />

      <CtaPanel
        title={
          <>
            Want results like these? <em className="font-normal">Let&apos;s talk.</em>
          </>
        }
        primary={{ label: "Book a Consultation", href: "/book-consultation" }}
        secondary={{ label: "Discuss Your Project", href: "/contact?intent=project" }}
      />
    </>
  )
}
