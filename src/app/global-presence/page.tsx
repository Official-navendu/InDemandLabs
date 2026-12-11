import { ArrowRight, ArrowUpRight, Globe2 } from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"

import { CtaPanel } from "@/components/sections/cta-panel"
import { ExploreEcosystemLinks } from "@/components/sections/explore-links"
import { PageHero } from "@/components/sections/page-hero"
import { SectionHeader } from "@/components/sections/section-header"
import { buttonVariants } from "@/components/ui/button"
import { globalMarkets } from "@/data/about-page"
import { pageMetadata } from "@/lib/seo"

export const metadata: Metadata = pageMetadata({
  title: "Global Presence — Markets We Serve",
  description:
    "InDemandLabs delivers AI automation, software engineering and digital growth services remotely to organizations in the US, UK, Canada and India.",
  path: "/global-presence",
})

const regionHrefs: Record<string, string> = {
  "United States": "/contact?region=usa",
  "United Kingdom": "/contact?region=uk",
  Canada: "/contact?region=canada",
  India: "/contact?region=india",
}

export default function GlobalPresencePage() {
  return (
    <>
      <PageHero
        crumbs={[
          { name: "About Us", path: "/about" },
          { name: "Global Presence", path: "/global-presence" },
        ]}
        eyebrow="Global Presence"
        title={
          <>
            Delivering intelligent technology across{" "}
            <em className="font-normal">four core markets</em>.
          </>
        }
        intro="Operating from our engineering hub in India, we partner remotely with startups, growing businesses, and established organizations across the United States, United Kingdom, Canada, and India."
      >
        <Link href="/book-consultation" className={buttonVariants({ size: "lg" })}>
          Book a Consultation <ArrowUpRight aria-hidden />
        </Link>
        <Link href="/about" className={buttonVariants({ variant: "outline", size: "lg" })}>
          Back to About Us
        </Link>
      </PageHero>

      <section
        aria-labelledby="markets-title"
        className="border-t border-[#E7E2D4] bg-[#F3EFE4] py-16 md:py-24"
      >
        <div className="container-page">
          <SectionHeader
            id="markets-title"
            eyebrow="Markets We Serve"
            title="Remote-first collaboration aligned to your time zone."
            intro="Select your region to connect with our team with region context pre-filled."
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {globalMarkets.map((m) => {
              const href = regionHrefs[m.country] ?? "/contact"
              return (
                <article
                  key={m.country}
                  className="group relative flex flex-col justify-between rounded-2xl border border-[#E7E2D4] bg-white p-6 transition-colors hover:border-[#0F6B52]/45"
                >
                  <div>
                    <span className="grid size-10 place-items-center rounded-xl border border-[#D3E6DB] bg-[#E6F1EA] text-[#0F6B52]">
                      <Globe2 aria-hidden className="size-4.5" />
                    </span>
                    <h2 className="mt-4 text-lg font-bold text-[#0A2620]">{m.country}</h2>
                    <p className="mt-2 text-[0.9375rem] leading-relaxed text-[#4F5D57]">
                      {m.detail}
                    </p>
                  </div>
                  <Link
                    href={href}
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F6B52] group-hover:underline after:absolute after:inset-0"
                  >
                    Connect ({m.country}) <ArrowRight aria-hidden className="size-3.5" />
                  </Link>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <ExploreEcosystemLinks
        eyebrow="Regional Capabilities"
        title="Services & Industries Across Our Markets"
        surface="ivory"
      />

      <CtaPanel
        title={
          <>
            Let&apos;s build something <em className="font-normal">intelligent</em> together.
          </>
        }
        text="Share your goals and time zone. We'll coordinate a discovery session that fits your team."
        primary={{ label: "Book a Consultation", href: "/book-consultation" }}
        secondary={{ label: "Discuss Your Project", href: "/contact?intent=project" }}
      />
    </>
  )
}
