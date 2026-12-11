import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Layers,
  ShieldCheck,
  Sparkles,
  Workflow,
} from "lucide-react"
import Link from "next/link"

import { CtaPanel } from "@/components/sections/cta-panel"
import { FaqList } from "@/components/sections/faq"
import { AccentText, PageHero } from "@/components/sections/page-hero"
import { SectionHeader } from "@/components/sections/section-header"
import { ServiceVisual } from "@/components/services/service-visual"
import { buttonVariants } from "@/components/ui/button"
import { services, type ServiceSlug } from "@/data/services"
import { cn } from "@/lib/utils"

/* ── 1. ServiceHero ─────────────────────────────────────────────── */
export function ServiceHero({
  slug,
  serviceName,
  eyebrow,
  headline,
  accent,
  intro,
}: {
  slug: ServiceSlug
  serviceName: string
  eyebrow: string
  headline: string
  accent?: string
  intro: string
}) {
  const path = `/services/${slug}`
  return (
    <PageHero
      crumbs={[
        { name: "Services", path: "/services" },
        { name: serviceName, path },
      ]}
      eyebrow={eyebrow}
      title={<AccentText text={headline} accent={accent} />}
      intro={intro}
      aside={<ServiceVisual slug={slug} />}
    >
      <Link href={`/contact?service=${slug}`} className={buttonVariants({ size: "lg" })}>
        Book a Consultation <ArrowUpRight aria-hidden />
      </Link>
      <Link
        href={`/contact?service=${slug}&intent=project`}
        className={buttonVariants({ variant: "outline", size: "lg" })}
      >
        Discuss Your Project
      </Link>
    </PageHero>
  )
}

/* ── 2. ServiceIntro ────────────────────────────────────────────── */
export function ServiceIntro({
  eyebrow,
  title,
  description,
  points,
  surface = "ivory",
}: {
  eyebrow: string
  title: string
  description: string
  points: readonly { title: string; detail: string }[]
  surface?: "ivory" | "sand"
}) {
  return (
    <section
      className={cn(
        "border-y border-[#E7E2D4] py-16 md:py-24",
        surface === "sand" ? "bg-[#F3EFE4]" : "bg-[#FAF8F2]",
      )}
    >
      <div className="container-page grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="mt-3 text-[1.875rem] leading-[1.1] font-bold tracking-tight text-[#0A2620] md:text-[2.25rem] lg:text-[2.625rem]">
            {title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#4F5D57]">{description}</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          {points.map((pt) => (
            <div
              key={pt.title}
              className="rounded-2xl border border-[#E7E2D4] bg-white p-5 shadow-[0_12px_32px_-24px_rgb(10_38_32/0.18)]"
            >
              <h3 className="text-base font-bold text-[#0A2620]">{pt.title}</h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-[#4F5D57]">{pt.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── 3. ProblemSolutionSection ──────────────────────────────────── */
export function ProblemSolutionSection({
  id,
  eyebrow,
  title,
  intro,
  items,
  surface = "ivory",
}: {
  id?: string
  eyebrow: string
  title: string
  intro?: string
  items: readonly { problem: string; impact: string; solution?: string }[]
  surface?: "ivory" | "sand"
}) {
  return (
    <section
      aria-labelledby={id}
      className={cn("py-16 md:py-24", surface === "sand" ? "bg-[#F3EFE4]" : "bg-[#FAF8F2]")}
    >
      <div className="container-page">
        <SectionHeader id={id} eyebrow={eyebrow} title={title} intro={intro} />
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item, idx) => (
            <article
              key={item.problem}
              className="flex flex-col justify-between rounded-2xl border border-[#E7E2D4] bg-white p-6"
            >
              <div>
                <span className="font-mono text-xs font-semibold text-[#0F6B52]">0{idx + 1}</span>
                <h3 className="mt-2 text-lg font-bold text-[#0A2620]">{item.problem}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-[#4F5D57]">
                  {item.impact}
                </p>
              </div>
              {item.solution && (
                <p className="mt-4 border-t border-[#E7E2D4] pt-3 text-xs font-medium text-[#0B4A3A]">
                  {item.solution}
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── 4. CapabilitiesGrid ────────────────────────────────────────── */
export function CapabilitiesGrid({
  id,
  eyebrow,
  title,
  intro,
  items,
  columns = 3,
  surface = "sand",
}: {
  id?: string
  eyebrow: string
  title: string
  intro?: string
  items: readonly { title: string; description: string; tag?: string; scenario?: string }[]
  columns?: 2 | 3
  surface?: "ivory" | "sand"
}) {
  return (
    <section
      aria-labelledby={id}
      className={cn("py-16 md:py-24", surface === "sand" ? "bg-[#F3EFE4]" : "bg-[#FAF8F2]")}
    >
      <div className="container-page">
        <SectionHeader id={id} eyebrow={eyebrow} title={title} intro={intro} />
        <div
          className={cn(
            "mt-12 grid gap-5",
            columns === 2 ? "md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3",
          )}
        >
          {items.map((item) => (
            <article
              key={item.title}
              className="flex flex-col rounded-2xl border border-[#E7E2D4] bg-white p-6 transition-colors hover:border-[#0F6B52]/40"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-[#D3E6DB] bg-[#E6F1EA] text-[#0F6B52]">
                  <Layers aria-hidden className="size-4" />
                </span>
                {item.tag && (
                  <span className="rounded-full border border-[#E7E2D4] bg-[#FAF8F2] px-2.5 py-0.5 font-mono text-[0.6875rem] text-[#4F5D57]">
                    {item.tag}
                  </span>
                )}
              </div>
              <h3 className="mt-4 text-lg font-bold text-[#0A2620]">{item.title}</h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-[#4F5D57]">
                {item.description}
              </p>
              {item.scenario && (
                <p className="mt-auto pt-4 text-xs leading-relaxed text-[#0B4A3A]">
                  <span className="font-semibold">Scenario:</span> {item.scenario}
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── 5. FeatureSection ──────────────────────────────────────────── */
export function FeatureSection({
  id,
  eyebrow,
  title,
  intro,
  items,
  workflows,
  surface = "ivory",
}: {
  id?: string
  eyebrow: string
  title: string
  intro?: string
  items?: readonly { title: string; description: string }[]
  workflows?: readonly { title: string; trigger: string; action: string; outcome: string }[]
  surface?: "ivory" | "sand"
}) {
  return (
    <section
      aria-labelledby={id}
      className={cn("py-16 md:py-24", surface === "sand" ? "bg-[#F3EFE4]" : "bg-[#FAF8F2]")}
    >
      <div className="container-page">
        <SectionHeader id={id} eyebrow={eyebrow} title={title} intro={intro} />
        {items && (
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <div key={item.title} className="rounded-2xl border border-[#E7E2D4] bg-white p-5">
                <div className="flex items-center gap-2.5">
                  <Check aria-hidden className="size-4 shrink-0 text-[#0F6B52]" strokeWidth={2.5} />
                  <h3 className="text-base font-bold text-[#0A2620]">{item.title}</h3>
                </div>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-[#4F5D57]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        )}
        {workflows && (
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {workflows.map((wf) => (
              <article key={wf.title} className="rounded-2xl border border-[#E7E2D4] bg-white p-6">
                <div className="flex items-center gap-2.5">
                  <span className="grid size-8 place-items-center rounded-lg bg-[#E6F1EA] text-[#0F6B52]">
                    <Workflow aria-hidden className="size-4" />
                  </span>
                  <h3 className="text-base font-bold text-[#0A2620]">{wf.title}</h3>
                </div>
                <dl className="mt-4 space-y-2.5 text-[0.9375rem] leading-relaxed">
                  <div className="rounded-lg bg-[#FAF8F2] px-3 py-2">
                    <dt className="font-mono text-xs font-semibold tracking-wide text-[#0F6B52] uppercase">
                      Trigger
                    </dt>
                    <dd className="mt-0.5 text-[#0A2620]">{wf.trigger}</dd>
                  </div>
                  <div className="rounded-lg bg-[#FAF8F2] px-3 py-2">
                    <dt className="font-mono text-xs font-semibold tracking-wide text-[#0F6B52] uppercase">
                      Action
                    </dt>
                    <dd className="mt-0.5 text-[#4F5D57]">{wf.action}</dd>
                  </div>
                  <div className="rounded-lg border border-[#D3E6DB] bg-[#E6F1EA]/45 px-3 py-2">
                    <dt className="font-mono text-[0.6875rem] font-semibold text-[#0B4A3A] uppercase">
                      Outcome
                    </dt>
                    <dd className="mt-0.5 text-[#0A2620]">{wf.outcome}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

/* ── 6. UseCasesSection ─────────────────────────────────────────── */
export function UseCasesSection({
  id,
  eyebrow,
  title,
  intro,
  cases,
  surface = "sand",
}: {
  id?: string
  eyebrow: string
  title: string
  intro?: string
  cases: readonly { title: string; problem: string; solution: string; benefit: string }[]
  surface?: "ivory" | "sand"
}) {
  return (
    <section
      aria-labelledby={id}
      className={cn("py-16 md:py-24", surface === "sand" ? "bg-[#F3EFE4]" : "bg-[#FAF8F2]")}
    >
      <div className="container-page">
        <SectionHeader id={id} eyebrow={eyebrow} title={title} intro={intro} />
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {cases.map((uc) => (
            <article
              key={uc.title}
              className="rounded-2xl border border-[#E7E2D4] bg-white p-6 md:p-8"
            >
              <h3 className="text-xl font-bold text-[#0A2620] md:text-[1.375rem]">{uc.title}</h3>
              <div className="mt-5 space-y-4 text-base leading-relaxed">
                <div>
                  <span className="font-mono text-xs font-semibold tracking-wide text-[#4F5D57] uppercase">
                    Problem
                  </span>
                  <p className="mt-1 text-[#4F5D57]">{uc.problem}</p>
                </div>
                <div>
                  <span className="font-mono text-xs font-semibold tracking-wide text-[#0F6B52] uppercase">
                    Solution
                  </span>
                  <p className="mt-1 text-[#0A2620]">{uc.solution}</p>
                </div>
                <div className="border-t border-[#E7E2D4] pt-4">
                  <span className="font-mono text-xs font-semibold tracking-wide text-[#0B4A3A] uppercase">
                    Business Benefit
                  </span>
                  <p className="mt-1 text-[#0A2620]">{uc.benefit}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── 7. IndustriesSection ───────────────────────────────────────── */
export function IndustriesSection({
  id,
  eyebrow,
  title,
  intro,
  industries,
  surface = "ivory",
}: {
  id?: string
  eyebrow: string
  title: string
  intro?: string
  industries: readonly { name: string; description: string; href?: string }[]
  surface?: "ivory" | "sand"
}) {
  return (
    <section
      aria-labelledby={id}
      className={cn("py-16 md:py-24", surface === "sand" ? "bg-[#F3EFE4]" : "bg-[#FAF8F2]")}
    >
      <div className="container-page">
        <SectionHeader id={id} eyebrow={eyebrow} title={title} intro={intro} />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((ind) => (
            <article
              key={ind.name}
              className="flex flex-col justify-between rounded-2xl border border-[#E7E2D4] bg-white p-5"
            >
              <div>
                <h3 className="text-base font-bold text-[#0A2620]">{ind.name}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-[#4F5D57]">
                  {ind.description}
                </p>
              </div>
              {ind.href && (
                <Link
                  href={ind.href}
                  className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0F6B52] hover:underline"
                >
                  Explore industry <ArrowRight aria-hidden className="size-3.5" />
                </Link>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── 8. ProcessSection ──────────────────────────────────────────── */
export function ProcessSection({
  id,
  eyebrow,
  title,
  intro,
  steps,
  whyChoose,
}: {
  id?: string
  eyebrow: string
  title: string
  intro?: string
  steps: readonly { name: string; detail: string }[]
  whyChoose?: readonly { title: string; detail: string }[]
}) {
  return (
    <section aria-labelledby={id} className="bg-[#F3EFE4] py-16 md:py-24">
      <div className="container-page">
        <SectionHeader id={id} eyebrow={eyebrow} title={title} intro={intro} />
        <ol className="mt-12 border-t border-[#E7E2D4]">
          {steps.map((step, i) => (
            <li
              key={step.name}
              className="grid gap-2 border-b border-[#E7E2D4] py-6 md:grid-cols-12 md:items-baseline md:gap-6"
            >
              <span className="font-mono text-sm font-semibold text-[#0F6B52] md:col-span-1">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="text-lg font-bold text-[#0A2620] md:col-span-4 md:text-xl">
                {step.name}
              </h3>
              <p className="text-[0.9375rem] leading-relaxed text-[#4F5D57] md:col-span-7">
                {step.detail}
              </p>
            </li>
          ))}
        </ol>

        {whyChoose && (
          <div className="mt-14 rounded-2xl border border-[#E7E2D4] bg-white p-6 md:p-8">
            <p className="eyebrow">Why InDemand Labs</p>
            <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {whyChoose.map((item) => (
                <div key={item.title}>
                  <h3 className="text-sm font-bold text-[#0A2620]">{item.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#4F5D57]">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

/* ── 9. TechnologySection ───────────────────────────────────────── */
export function TechnologySection({
  id,
  eyebrow,
  title,
  intro,
  groups,
  surface = "ivory",
}: {
  id?: string
  eyebrow: string
  title: string
  intro?: string
  groups: readonly { category: string; items: readonly string[] }[]
  surface?: "ivory" | "sand"
}) {
  return (
    <section
      aria-labelledby={id}
      className={cn("py-16 md:py-24", surface === "sand" ? "bg-[#F3EFE4]" : "bg-[#FAF8F2]")}
    >
      <div className="container-page">
        <SectionHeader id={id} eyebrow={eyebrow} title={title} intro={intro} />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {groups.map((grp) => (
            <div key={grp.category} className="rounded-2xl border border-[#E7E2D4] bg-white p-6">
              <h3 className="text-base font-bold text-[#0A2620]">{grp.category}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {grp.items.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full border border-[#E7E2D4] bg-[#FAF8F2] px-3 py-1 font-mono text-xs text-[#0A2620]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── 10. IntegrationsSection ────────────────────────────────────── */
export function IntegrationsSection({
  id,
  eyebrow,
  title,
  intro,
  items,
  securityPillars,
  surface = "sand",
}: {
  id?: string
  eyebrow: string
  title: string
  intro?: string
  items: readonly { name: string; detail: string }[]
  securityPillars?: {
    eyebrow: string
    title: string
    items: readonly { title: string; detail: string }[]
  }
  surface?: "ivory" | "sand"
}) {
  return (
    <section
      aria-labelledby={id}
      className={cn("py-16 md:py-24", surface === "sand" ? "bg-[#F3EFE4]" : "bg-[#FAF8F2]")}
    >
      <div className="container-page">
        <SectionHeader id={id} eyebrow={eyebrow} title={title} intro={intro} />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it) => (
            <div key={it.name} className="rounded-2xl border border-[#E7E2D4] bg-white p-5">
              <h3 className="text-sm font-bold text-[#0A2620]">{it.name}</h3>
              <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-[#4F5D57]">{it.detail}</p>
            </div>
          ))}
        </div>

        {securityPillars && (
          <div className="mt-14 rounded-2xl border border-[#1C4A3D] bg-[#0A2620] p-6 text-[#F7F5EE] md:p-8">
            <div className="flex items-center gap-2 text-[#F0C75E]">
              <ShieldCheck aria-hidden className="size-5" />
              <p className="font-mono text-xs font-semibold tracking-wider uppercase">
                {securityPillars.eyebrow}
              </p>
            </div>
            <h3 className="mt-2 text-xl font-bold text-[#F7F5EE] md:text-2xl">
              {securityPillars.title}
            </h3>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {securityPillars.items.map((sec) => (
                <div
                  key={sec.title}
                  className="rounded-xl border border-[#1C4A3D] bg-[#0F3329] p-4"
                >
                  <h4 className="text-sm font-bold text-[#F7F5EE]">{sec.title}</h4>
                  <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-[#B4C4BC]">
                    {sec.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

/* ── 11. CaseStudiesSection ─────────────────────────────────────── */
export function CaseStudiesSection({
  id,
  eyebrow,
  title,
  intro,
  concepts,
  surface = "ivory",
}: {
  id?: string
  eyebrow: string
  title: string
  intro?: string
  concepts: readonly {
    badge: string
    title: string
    summary: string
    architecture: readonly string[]
  }[]
  surface?: "ivory" | "sand"
}) {
  return (
    <section
      aria-labelledby={id}
      className={cn("py-16 md:py-24", surface === "sand" ? "bg-[#F3EFE4]" : "bg-[#FAF8F2]")}
    >
      <div className="container-page">
        <SectionHeader id={id} eyebrow={eyebrow} title={title} intro={intro} />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {concepts.map((c) => (
            <article
              key={c.title}
              className="flex flex-col justify-between rounded-2xl border border-[#E7E2D4] bg-white p-6"
            >
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D3E6DB] bg-[#E6F1EA] px-2.5 py-0.5 font-mono text-[0.6875rem] font-semibold text-[#0B4A3A]">
                  <Sparkles aria-hidden className="size-3" />
                  {c.badge}
                </span>
                <h3 className="mt-4 text-lg font-bold text-[#0A2620]">{c.title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-[#4F5D57]">{c.summary}</p>
              </div>
              <ul className="mt-5 flex flex-wrap gap-1.5 border-t border-[#E7E2D4] pt-4">
                {c.architecture.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-md bg-[#FAF8F2] px-2 py-0.5 font-mono text-[0.6875rem] text-[#4F5D57]"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── 12. FAQSection ─────────────────────────────────────────────── */
export function FAQSection({
  id,
  eyebrow = "FAQ",
  title,
  items,
}: {
  id?: string
  eyebrow?: string
  title: string
  items: readonly { q: string; a: string }[]
}) {
  return (
    <section aria-labelledby={id} className="bg-[#F3EFE4] py-16 md:py-24">
      <div className="container-page grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="eyebrow mb-4">{eyebrow}</p>
          <h2
            id={id}
            className="text-[1.875rem] leading-[1.1] font-bold text-[#0A2620] md:text-[2.25rem] lg:text-[2.625rem]"
          >
            {title}
          </h2>
        </div>
        <FaqList items={[...items]} className="lg:col-span-8" />
      </div>
    </section>
  )
}

/* ── 13. RelatedServices ────────────────────────────────────────── */
export function RelatedServices({
  currentSlug,
  relatedSlugs,
}: {
  currentSlug: ServiceSlug
  relatedSlugs: readonly ServiceSlug[]
}) {
  const filtered = relatedSlugs.filter((s) => s !== currentSlug).slice(0, 3)
  return (
    <section aria-labelledby="related-services-title" className="container-page pt-16 md:pt-24">
      <h2 id="related-services-title" className="eyebrow mb-6">
        Related Services
      </h2>
      <ul className="grid border-t border-[#E7E2D4] md:grid-cols-3">
        {filtered.map((slug, i) => {
          const rel = services.find((s) => s.slug === slug)
          if (!rel) return null
          return (
            <li
              key={slug}
              className={cn("border-b border-[#E7E2D4] md:pr-8", i > 0 && "md:border-l md:pl-8")}
            >
              <Link href={`/services/${slug}`} className="group block py-6">
                <span className="flex items-center justify-between font-display text-xl font-bold text-[#0A2620] transition-colors group-hover:text-[#0F6B52] md:text-2xl">
                  {rel.name}
                  <ArrowRight
                    aria-hidden
                    className="size-4 text-[#0F6B52] transition-transform group-hover:translate-x-1"
                  />
                </span>
                <span className="mt-2 block text-[0.9375rem] leading-relaxed text-[#4F5D57]">
                  {rel.blurb}
                </span>
              </Link>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

/* ── 14. FinalConsultationCTA ───────────────────────────────────── */
export function FinalConsultationCTA({
  slug,
  title,
  text,
}: {
  slug: ServiceSlug
  title: React.ReactNode
  text: string
}) {
  return (
    <CtaPanel
      title={title}
      text={text}
      primary={{ label: "Book a Consultation", href: `/contact?service=${slug}` }}
      secondary={{ label: "Discuss Your Project", href: `/contact?service=${slug}&intent=project` }}
    />
  )
}
