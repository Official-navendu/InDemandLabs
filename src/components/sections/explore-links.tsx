import { ArrowRight } from "lucide-react"
import Link from "next/link"

import { serviceIcons } from "@/components/brand/service-icons"
import { industryIcons } from "@/components/industries/industry-visual"
import { headerServicesNav } from "@/config/navigation"
import { industries } from "@/data/industries"
import { cn } from "@/lib/utils"

/** Reusable cross-link directory connecting pages to all 4 flagship Services and 8 Industries. */
export function ExploreEcosystemLinks({
  eyebrow = "Explore Capabilities",
  title = "Services & Industries",
  surface = "ivory",
}: {
  eyebrow?: string
  title?: string
  surface?: "ivory" | "sand"
}) {
  return (
    <section
      aria-labelledby="explore-ecosystem-title"
      className={cn(
        "border-t border-[#E7E2D4] py-16 md:py-20",
        surface === "sand" ? "bg-[#F3EFE4]" : "bg-[#FAF8F2]",
      )}
    >
      <div className="container-page space-y-12">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h2
            id="explore-ecosystem-title"
            className="mt-2 text-[1.875rem] leading-[1.1] font-bold text-[#0A2620] md:text-[2.25rem] lg:text-[2.625rem]"
          >
            {title}
          </h2>
        </div>

        <div>
          <h3 className="mb-4 font-mono text-xs font-semibold tracking-wider text-[#0F6B52] uppercase">
            Core Services
          </h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {headerServicesNav.map((svc) => {
              const Icon = serviceIcons[svc.iconSlug]
              return (
                <Link
                  key={svc.href}
                  href={svc.href}
                  className="group flex flex-col justify-between rounded-2xl border border-[#E7E2D4] bg-white p-5 transition-colors hover:border-[#0F6B52]/45"
                >
                  <div>
                    <span className="grid size-9 place-items-center rounded-xl border border-[#D3E6DB] bg-[#E6F1EA] text-[#0F6B52]">
                      <Icon aria-hidden className="size-4" />
                    </span>
                    <span className="mt-3 block text-base font-bold text-[#0A2620] group-hover:text-[#0F6B52]">
                      {svc.label}
                    </span>
                    <span className="mt-1.5 block text-[0.9375rem] leading-relaxed text-[#4F5D57]">
                      {svc.description}
                    </span>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0F6B52]">
                    Explore Service <ArrowRight aria-hidden className="size-3.5" />
                  </span>
                </Link>
              )
            })}
          </div>
        </div>

        <div>
          <h3 className="mb-4 font-mono text-xs font-semibold tracking-wider text-[#0F6B52] uppercase">
            Industries We Empower
          </h3>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {industries.map((ind) => {
              const Icon = industryIcons[ind.slug]
              return (
                <Link
                  key={ind.slug}
                  href={`/industries/${ind.slug}`}
                  className="group flex items-center justify-between gap-3 rounded-xl border border-[#E7E2D4] bg-white px-4 py-3 text-sm font-semibold text-[#0A2620] transition-colors hover:border-[#0F6B52]/45 hover:text-[#0F6B52]"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Icon aria-hidden className="size-4 shrink-0 text-[#0F6B52]" />
                    {ind.name}
                  </span>
                  <ArrowRight
                    aria-hidden
                    className="size-3.5 shrink-0 text-[#4F5D57] transition-transform group-hover:translate-x-0.5 group-hover:text-[#0F6B52]"
                  />
                </Link>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
