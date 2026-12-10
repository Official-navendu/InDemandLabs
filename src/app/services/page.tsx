import { ArrowRight, ArrowUpRight } from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"

import { IconTile } from "@/components/brand/ai-visuals"
import { serviceIcons } from "@/components/brand/service-icons"
import { CtaPanel } from "@/components/sections/cta-panel"
import { PageHero } from "@/components/sections/page-hero"
import { JsonLd } from "@/components/seo/json-ld"
import { buttonVariants } from "@/components/ui/button"
import { serviceDetails } from "@/data/service-details"
import { services } from "@/data/services"
import { pageMetadata, serviceSchema } from "@/lib/seo"
import { cn } from "@/lib/utils"

export const metadata: Metadata = pageMetadata({
  title: "Software Development Services",
  description:
    "Web app and SaaS development, AI and automation, websites, mobile apps, UI/UX design and cloud/DevOps support — delivered by one senior team from India.",
  path: "/services",
})

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Services", path: "/services" }]}
        eyebrow="Services"
        title={
          <>
            Everything it takes to ship a <em className="font-normal">product</em> — under one roof.
          </>
        }
        intro="We lead with web apps, SaaS and AI engineering, and bring the design, mobile, website and cloud expertise around them, so one accountable team owns the outcome."
      >
        <Link href="/contact" className={buttonVariants({ size: "lg" })}>
          Start a project <ArrowUpRight aria-hidden />
        </Link>
        <Link href="/contact#planner" className={buttonVariants({ variant: "outline", size: "lg" })}>
          Plan your timeline
        </Link>
      </PageHero>

      <section aria-label="All services" className="container-page pb-8 md:pb-12">
        <ol className="grid gap-5 md:grid-cols-2">
          {services.map((s, i) => {
            const d = serviceDetails[s.slug]
            const lead = i === 0 || s.slug === "ai-automation"
            return (
              <li key={s.slug} className="reveal">
                <article
                  className={cn(
                    "group relative flex h-full flex-col rounded-[1.75rem] border p-7 transition-[transform,box-shadow,border-color] duration-300 ease-out-expo hover:-translate-y-1 md:p-9",
                    lead
                      ? "theme-ink border-[#1C4A3D] shadow-[0_40px_80px_-40px_rgb(10_38_32/0.75)]"
                      : "border-border bg-surface shadow-[0_20px_50px_-35px_rgb(10_38_32/0.2)] hover:border-[var(--signal)]",
                  )}
                >
                  <div className="flex items-start justify-between gap-4">
                    <IconTile icon={serviceIcons[s.slug]} />
                    <span className="rounded-full border px-3 py-1 font-mono text-xs text-muted-foreground">
                      {s.stack}
                    </span>
                  </div>
                  <h2 className="mt-6 text-2xl font-bold md:text-[1.625rem]">
                    <Link href={`/services/${s.slug}`} className="after:absolute after:inset-0">
                      {s.name}
                    </Link>
                  </h2>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{d.intro}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {d.included
                      .flatMap((g) => g.items)
                      .slice(0, 6)
                      .map((it) => (
                        <li
                          key={it}
                          className={cn(
                            "rounded-full px-3 py-1 text-sm",
                            lead ? "border border-white/15 bg-white/[0.05]" : "bg-sunken",
                          )}
                        >
                          {it}
                        </li>
                      ))}
                  </ul>
                  <span className="mt-auto inline-flex items-center gap-2 pt-8 text-sm font-bold">
                    Explore {s.name}
                    <ArrowRight
                      aria-hidden
                      className="size-4 text-accent-text transition-transform group-hover:translate-x-1"
                    />
                  </span>
                </article>
              </li>
            )
          })}
        </ol>
      </section>

      <CtaPanel
        title={
          <>
            Not sure which service you need? <em className="font-normal">Start with a call.</em>
          </>
        }
        text="Tell us the problem, not the solution. We'll recommend the leanest path to a result — even if that's a smaller project than you expected."
      />

      <JsonLd
        data={services.map((s) =>
          serviceSchema({
            name: s.name,
            description: serviceDetails[s.slug].metaDescription,
            path: `/services/${s.slug}`,
          }),
        )}
      />
    </>
  )
}
