import { ArrowRight } from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"

import { PageHero } from "@/components/sections/page-hero"
import { SectionHeader } from "@/components/sections/section-header"
import { buttonVariants } from "@/components/ui/button"
import { siteConfig } from "@/config/site"
import { getOpenRoles, type Role } from "@/lib/content"
import { pageMetadata } from "@/lib/seo"

export const metadata: Metadata = pageMetadata({
  title: "Careers — Join InDemand Labs",
  description:
    "Join a senior, remote-first product engineering team in India. Open roles in engineering, AI and design, working with clients worldwide.",
  path: "/careers",
})

const perks = [
  {
    title: "Senior peers",
    detail: "Learn from experienced engineers and designers on every project.",
  },
  { title: "Real ownership", detail: "Work directly with clients and shape what gets built." },
  { title: "Remote-first", detail: "Flexible hours around a few hours of client overlap." },
  {
    title: "Grow on purpose",
    detail: "Learning budget, conference support and clear career paths.",
  },
]

export default function CareersPage() {
  const roles = getOpenRoles()
  const byDept = roles.reduce<Record<string, Role[]>>((acc, r) => {
    ;(acc[r.department] ??= []).push(r)
    return acc
  }, {})

  return (
    <>
      <PageHero
        crumbs={[{ name: "Careers", path: "/careers" }]}
        eyebrow="Careers"
        title={
          <>
            Do the best work of your career — and <em className="font-normal">ship</em> it.
          </>
        }
        intro="We're a senior team building products for clients around the world, from India. If you care about craft, clarity and outcomes, you'll fit right in."
      >
        <Link href="#open-roles" className={buttonVariants({ size: "lg" })}>
          See open roles ({roles.length})
        </Link>
      </PageHero>

      <section aria-labelledby="perks-title" className="py-20 md:py-28">
        <div className="container-page">
          <SectionHeader id="perks-title" eyebrow="Why join" title="What working here is like." />
          <ul className="mt-14 grid gap-px overflow-hidden rounded-lg border bg-[var(--border)] sm:grid-cols-2 lg:grid-cols-4">
            {perks.map((p) => (
              <li key={p.title} className="bg-surface p-6 md:p-7">
                <h3 className="text-2xl font-medium">{p.title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">
                  {p.detail}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="open-roles"
        aria-labelledby="roles-title"
        className="theme-ink scroll-mt-16 py-20 md:py-28"
      >
        <div className="container-page">
          <SectionHeader id="roles-title" eyebrow="Open roles" title="Current openings." />

          {roles.length === 0 ? (
            <p className="mt-12 text-muted-foreground">
              No open roles right now — but we&apos;re always happy to meet great people.
            </p>
          ) : (
            <div className="mt-14 space-y-12">
              {Object.entries(byDept).map(([dept, list]) => (
                <div key={dept}>
                  <h3 className="eyebrow mb-4">{dept}</h3>
                  <ul className="border-t">
                    {list.map((r) => (
                      <li key={r.slug} className="border-b">
                        <Link
                          href={`/careers/${r.slug}`}
                          className="group grid gap-2 py-6 md:grid-cols-12 md:items-center md:gap-6"
                        >
                          <span className="font-display text-xl font-bold transition-colors group-hover:text-accent-text md:col-span-6 md:text-2xl">
                            {r.title}
                          </span>
                          <span className="font-mono text-xs text-muted-foreground md:col-span-5">
                            {r.location} · {r.remote} · {r.type} · {r.experience}
                          </span>
                          <span className="hidden justify-end md:col-span-1 md:flex">
                            <ArrowRight
                              aria-hidden
                              className="size-5 text-accent-text transition-transform group-hover:translate-x-1"
                            />
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          <div className="mt-16 rounded-lg border p-6 md:flex md:items-center md:justify-between md:p-8">
            <div>
              <p className="font-display text-2xl">Don&apos;t see your role?</p>
              <p className="mt-1 text-muted-foreground">
                Send us your portfolio or GitHub and tell us what you&apos;d love to work on.
              </p>
            </div>
            <a
              href={`mailto:${siteConfig.contact.careersEmail}?subject=${encodeURIComponent("General application")}`}
              className={buttonVariants({ variant: "outline", className: "mt-5 md:mt-0" })}
            >
              {siteConfig.contact.careersEmail}
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
