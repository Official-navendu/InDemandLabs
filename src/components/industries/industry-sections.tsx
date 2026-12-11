import { ArrowRight, ArrowUpRight, Bot, Check, Layers, ShieldCheck, Workflow } from "lucide-react"
import Link from "next/link"

import { serviceIcons } from "@/components/brand/service-icons"
import { CtaPanel } from "@/components/sections/cta-panel"
import { FaqList } from "@/components/sections/faq"
import { AccentText, PageHero } from "@/components/sections/page-hero"
import { SectionHeader } from "@/components/sections/section-header"
import { buttonVariants } from "@/components/ui/button"
import { industries, type IndustrySlug } from "@/data/industries"
import { services, type ServiceSlug } from "@/data/services"
import { cn } from "@/lib/utils"

import { IndustryVisual, industryIcons } from "./industry-visual"

/* ── 1. IndustryHero ────────────────────────────────────────────── */
export function IndustryHero({
  slug,
  industryName,
  headline,
  accent,
  description,
}: {
  slug: IndustrySlug
  industryName: string
  headline: string
  accent?: string
  description: string
}) {
  const path = `/industries/${slug}`
  return (
    <PageHero
      crumbs={[
        { name: "Industries", path: "/industries" },
        { name: industryName, path },
      ]}
      eyebrow={industryName}
      title={<AccentText text={headline} accent={accent} />}
      intro={description}
      aside={<IndustryVisual slug={slug} />}
    >
      <Link href={`/contact?industry=${slug}`} className={buttonVariants({ size: "lg" })}>
        Book a Consultation <ArrowUpRight aria-hidden />
      </Link>
      <Link
        href={`/contact?industry=${slug}&intent=project`}
        className={buttonVariants({ variant: "outline", size: "lg" })}
      >
        Discuss Your Project
      </Link>
    </PageHero>
  )
}

/* ── 2. IndustryOverview ────────────────────────────────────────── */
export function IndustryOverview({
  eyebrow,
  title,
  description,
  highlights,
}: {
  eyebrow: string
  title: string
  description: string
  highlights: readonly { title: string; detail: string }[]
}) {
  return (
    <section className="border-y border-[#E7E2D4] bg-[#F3EFE4] py-16 md:py-22">
      <div className="container-page grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="mt-3 text-[1.875rem] leading-[1.1] font-bold tracking-tight text-[#0A2620] md:text-[2.25rem] lg:text-[2.625rem]">
            {title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#4F5D57]">{description}</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-3 lg:col-span-7">
          {highlights.map((h) => (
            <div
              key={h.title}
              className="rounded-2xl border border-[#E7E2D4] bg-white p-5 shadow-[0_12px_28px_-24px_rgb(10_38_32/0.16)]"
            >
              <h3 className="text-base font-bold text-[#0A2620]">{h.title}</h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-[#4F5D57]">{h.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── 3. IndustryChallenges ──────────────────────────────────────── */
export function IndustryChallenges({
  id,
  eyebrow = "Challenges",
  title,
  intro,
  items,
}: {
  id?: string
  eyebrow?: string
  title: string
  intro?: string
  items: readonly { title: string; detail: string }[]
}) {
  return (
    <section aria-labelledby={id} className="bg-[#FAF8F2] py-16 md:py-24">
      <div className="container-page">
        <SectionHeader id={id} eyebrow={eyebrow} title={title} intro={intro} />
        <ol className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => (
            <li key={item.title} className="rounded-2xl border border-[#E7E2D4] bg-white p-6">
              <span className="font-mono text-xs font-semibold text-[#0F6B52]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 text-lg font-bold text-[#0A2620]">{item.title}</h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-[#4F5D57]">{item.detail}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ── 4. IndustrySolutions ───────────────────────────────────────── */
export function IndustrySolutions({
  id,
  slug,
  eyebrow,
  title,
  intro,
  items,
}: {
  id?: string
  slug: IndustrySlug
  eyebrow: string
  title: string
  intro?: string
  items: readonly { title: string; detail: string }[]
}) {
  return (
    <section aria-labelledby={id} className="bg-[#F3EFE4] py-16 md:py-24">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader id={id} eyebrow={eyebrow} title={title} intro={intro} />
          <div className="flex shrink-0 flex-wrap gap-2.5">
            <Link href={`/contact?industry=${slug}`} className={buttonVariants({ size: "sm" })}>
              Book a Consultation <ArrowUpRight aria-hidden />
            </Link>
            <Link
              href={`/contact?industry=${slug}&intent=project`}
              className={buttonVariants({ variant: "outline", size: "sm" })}
            >
              Discuss Your Project
            </Link>
          </div>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <article
              key={item.title}
              className="rounded-2xl border border-[#E7E2D4] bg-white p-6 transition-colors hover:border-[#0F6B52]/40"
            >
              <span className="grid size-9 place-items-center rounded-xl border border-[#D3E6DB] bg-[#E6F1EA] text-[#0F6B52]">
                <Layers aria-hidden className="size-4" />
              </span>
              <h3 className="mt-4 text-lg font-bold text-[#0A2620]">{item.title}</h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-[#4F5D57]">{item.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── 5. AIIndustrySolutions ─────────────────────────────────────── */
export function AIIndustrySolutions({
  id,
  eyebrow,
  title,
  intro,
  guardrailNote,
  items,
}: {
  id?: string
  eyebrow: string
  title: string
  intro?: string
  guardrailNote?: string
  items: readonly { title: string; detail: string }[]
}) {
  return (
    <section aria-labelledby={id} className="bg-[#FAF8F2] py-16 md:py-24">
      <div className="container-page">
        <div className="rounded-[1.75rem] border border-[#1C4A3D] bg-[#0A2620] p-6 text-[#F7F5EE] md:p-10">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[#F0C75E] uppercase">
              <Bot aria-hidden className="size-4" />
              {eyebrow}
            </p>
            <h2
              id={id}
              className="mt-3 text-[1.875rem] leading-[1.1] font-bold text-[#F7F5EE] md:text-[2.25rem] lg:text-[2.625rem]"
            >
              {title}
            </h2>
            {intro && <p className="mt-3 text-lg leading-relaxed text-[#B4C4BC]">{intro}</p>}
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {items.map((item) => (
              <div key={item.title} className="rounded-xl border border-[#1C4A3D] bg-[#0F3329] p-5">
                <h3 className="text-base font-bold text-[#F7F5EE]">{item.title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-[#B4C4BC]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          {guardrailNote && (
            <p className="mt-6 rounded-xl border border-[#2A5E4E] bg-[#071C17] px-4 py-3 text-[0.9375rem] leading-relaxed text-[#B4C4BC]">
              <span className="font-semibold text-[#F0C75E]">Operational scope:</span>{" "}
              {guardrailNote}
            </p>
          )}
        </div>
      </div>
    </section>
  )
}

/* ── 6. SoftwarePlatforms (Platforms, Workflows & Systems) ──────── */
export function SoftwarePlatforms({
  id,
  eyebrow,
  title,
  intro,
  groups,
}: {
  id?: string
  eyebrow: string
  title: string
  intro?: string
  groups: readonly {
    title: string
    subtitle: string
    items: readonly string[]
  }[]
}) {
  return (
    <section aria-labelledby={id} className="bg-[#F3EFE4] py-16 md:py-24">
      <div className="container-page">
        <SectionHeader id={id} eyebrow={eyebrow} title={title} intro={intro} />
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {groups.map((grp) => (
            <article key={grp.title} className="rounded-2xl border border-[#E7E2D4] bg-white p-6">
              <h3 className="text-lg font-bold text-[#0A2620]">{grp.title}</h3>
              <p className="mt-1.5 text-[0.9375rem] text-[#4F5D57]">{grp.subtitle}</p>
              <ul className="mt-5 space-y-2.5 border-t border-[#E7E2D4] pt-4 text-[0.9375rem] text-[#0A2620]">
                {grp.items.map((it) => (
                  <li key={it} className="flex items-start gap-2.5">
                    <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-[#0F6B52]" />
                    <span>{it}</span>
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

/* ── 7. BusinessFunctions ───────────────────────────────────────── */
export function BusinessFunctions({
  id,
  eyebrow,
  title,
  intro,
  items,
}: {
  id?: string
  eyebrow: string
  title: string
  intro?: string
  items: readonly { fn: string; detail: string }[]
}) {
  return (
    <section aria-labelledby={id} className="bg-[#FAF8F2] py-16 md:py-24">
      <div className="container-page">
        <SectionHeader id={id} eyebrow={eyebrow} title={title} intro={intro} />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <div key={item.fn} className="rounded-2xl border border-[#E7E2D4] bg-white p-5">
              <p className="font-mono text-xs font-semibold text-[#0F6B52] uppercase">{item.fn}</p>
              <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-[#4F5D57]">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── 8. IndustryUseCases ────────────────────────────────────────── */
export function IndustryUseCases({
  id,
  eyebrow,
  title,
  intro,
  cases,
}: {
  id?: string
  eyebrow: string
  title: string
  intro?: string
  cases: readonly {
    title: string
    steps: readonly string[]
    benefit: string
  }[]
}) {
  return (
    <section aria-labelledby={id} className="bg-[#F3EFE4] py-16 md:py-24">
      <div className="container-page">
        <SectionHeader id={id} eyebrow={eyebrow} title={title} intro={intro} />
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {cases.map((uc) => (
            <article
              key={uc.title}
              className="flex flex-col justify-between rounded-2xl border border-[#E7E2D4] bg-white p-6"
            >
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D3E6DB] bg-[#E6F1EA] px-2.5 py-0.5 font-mono text-[0.6875rem] font-semibold text-[#0B4A3A]">
                  <Workflow aria-hidden className="size-3" />
                  Illustrative Workflow
                </span>
                <h3 className="mt-3 text-lg font-bold text-[#0A2620]">{uc.title}</h3>
                <ol className="mt-4 space-y-2 text-[0.9375rem] leading-relaxed text-[#4F5D57]">
                  {uc.steps.map((s, idx) => (
                    <li key={s} className="flex gap-2.5">
                      <span className="font-mono text-xs font-semibold text-[#0F6B52]">
                        {idx + 1}.
                      </span>
                      <span>{s}</span>
                    </li>
                  ))}
                </ol>
              </div>
              <p className="mt-5 border-t border-[#E7E2D4] pt-3 text-[0.9375rem] leading-relaxed text-[#0B4A3A]">
                <span className="font-semibold">Expected benefit:</span> {uc.benefit}
              </p>
            </article>
          ))}
        </div>
        <p className="mt-6 text-sm text-[#4F5D57]">
          Note: Workflows shown above are illustrative concept examples; actual integrations and
          automations are configured to match your project requirements.
        </p>
      </div>
    </section>
  )
}

/* ── 9. IntegrationSection ──────────────────────────────────────── */
export function IntegrationSection({
  id,
  eyebrow,
  title,
  intro,
  items,
}: {
  id?: string
  eyebrow: string
  title: string
  intro?: string
  items: readonly { name: string; detail: string }[]
}) {
  return (
    <section aria-labelledby={id} className="bg-[#FAF8F2] py-16 md:py-24">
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
      </div>
    </section>
  )
}

/* ── 10. SecuritySection ────────────────────────────────────────── */
export function SecuritySection({
  id,
  eyebrow,
  title,
  intro,
  note,
  items,
}: {
  id?: string
  eyebrow: string
  title: string
  intro?: string
  note?: string
  items: readonly { title: string; detail: string }[]
}) {
  return (
    <section aria-labelledby={id} className="bg-[#F3EFE4] py-16 md:py-24">
      <div className="container-page">
        <div className="rounded-2xl border border-[#1C4A3D] bg-[#0A2620] p-6 text-[#F7F5EE] md:p-10">
          <div className="flex items-center gap-2 text-[#F0C75E]">
            <ShieldCheck aria-hidden className="size-5" />
            <p className="font-mono text-xs font-semibold tracking-wider uppercase">{eyebrow}</p>
          </div>
          <h2
            id={id}
            className="mt-2 text-[1.875rem] leading-[1.1] font-bold text-[#F7F5EE] md:text-[2.25rem] lg:text-[2.625rem]"
          >
            {title}
          </h2>
          {intro && (
            <p className="mt-3 max-w-3xl text-[0.9375rem] leading-relaxed text-[#B4C4BC]">
              {intro}
            </p>
          )}
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {items.map((sec) => (
              <div key={sec.title} className="rounded-xl border border-[#1C4A3D] bg-[#0F3329] p-4">
                <h3 className="text-sm font-bold text-[#F7F5EE]">{sec.title}</h3>
                <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-[#B4C4BC]">
                  {sec.detail}
                </p>
              </div>
            ))}
          </div>
          {note && (
            <p className="mt-6 border-t border-[#1C4A3D] pt-4 text-[0.9375rem] leading-relaxed text-[#B4C4BC]">
              {note}
            </p>
          )}
        </div>
      </div>
    </section>
  )
}

/* ── 11. ImplementationProcess ──────────────────────────────────── */
export function ImplementationProcess({
  id,
  eyebrow = "How We Deliver",
  title,
  steps,
}: {
  id?: string
  eyebrow?: string
  title: string
  steps: readonly { name: string; detail: string }[]
}) {
  return (
    <section aria-labelledby={id} className="bg-[#FAF8F2] py-16 md:py-24">
      <div className="container-page">
        <SectionHeader id={id} eyebrow={eyebrow} title={title} />
        <ol className="mt-12 border-t border-[#E7E2D4]">
          {steps.map((step, i) => (
            <li
              key={step.name}
              className="grid gap-2 border-b border-[#E7E2D4] py-6 md:grid-cols-12 md:items-baseline md:gap-6"
            >
              <span className="font-mono text-sm font-semibold text-[#0F6B52] md:col-span-1">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="text-lg font-bold text-[#0A2620] md:col-span-4">{step.name}</h3>
              <p className="text-[0.9375rem] leading-relaxed text-[#4F5D57] md:col-span-7">
                {step.detail}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ── 12. TechnologyStack ────────────────────────────────────────── */
export function TechnologyStack({
  id,
  eyebrow = "Technology & Infrastructure",
  title,
  groups,
}: {
  id?: string
  eyebrow?: string
  title: string
  groups: readonly { category: string; items: readonly string[] }[]
}) {
  return (
    <section aria-labelledby={id} className="bg-[#F3EFE4] py-16 md:py-24">
      <div className="container-page">
        <SectionHeader id={id} eyebrow={eyebrow} title={title} />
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

/* ── 13. IndustryFAQs ───────────────────────────────────────────── */
export function IndustryFAQs({
  id,
  title,
  items,
}: {
  id?: string
  title: string
  items: readonly { q: string; a: string }[]
}) {
  return (
    <section aria-labelledby={id} className="bg-[#FAF8F2] py-16 md:py-24">
      <div className="container-page grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="eyebrow mb-4">FAQ</p>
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

/* ── 14. RelatedServices & RelatedIndustries ────────────────────── */
export function RelatedServices({
  items,
}: {
  items: readonly { slug: ServiceSlug; explanation: string }[]
}) {
  return (
    <section
      aria-labelledby="industry-related-services-title"
      className="bg-[#F3EFE4] py-16 md:py-20"
    >
      <div className="container-page">
        <h2 id="industry-related-services-title" className="eyebrow mb-6">
          Related Services
        </h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => {
            const svc = services.find((s) => s.slug === item.slug)
            if (!svc) return null
            const Icon = serviceIcons[item.slug]
            return (
              <article
                key={item.slug}
                className="group relative flex flex-col justify-between rounded-2xl border border-[#E7E2D4] bg-white p-5 transition-colors hover:border-[#0F6B52]/50"
              >
                <div>
                  <span className="grid size-9 place-items-center rounded-xl border border-[#D3E6DB] bg-[#E6F1EA] text-[#0F6B52]">
                    <Icon aria-hidden className="size-4" />
                  </span>
                  <h3 className="mt-4 text-base font-bold text-[#0A2620]">{svc.name}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-[#4F5D57]">
                    {item.explanation}
                  </p>
                </div>
                <Link
                  href={`/services/${item.slug}`}
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F6B52] group-hover:underline after:absolute after:inset-0"
                >
                  Explore Service <ArrowRight aria-hidden className="size-3.5" />
                </Link>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function RelatedIndustries({
  currentSlug,
  relatedSlugs,
}: {
  currentSlug: IndustrySlug
  relatedSlugs: readonly IndustrySlug[]
}) {
  const filtered = relatedSlugs.filter((s) => s !== currentSlug).slice(0, 3)
  return (
    <section aria-labelledby="related-industries-title" className="container-page pt-16 md:pt-20">
      <h2 id="related-industries-title" className="eyebrow mb-6">
        Related Industries
      </h2>
      <ul className="grid border-t border-[#E7E2D4] md:grid-cols-3">
        {filtered.map((slug, i) => {
          const ind = industries.find((x) => x.slug === slug)
          if (!ind) return null
          const Icon = industryIcons[slug]
          return (
            <li
              key={slug}
              className={cn("border-b border-[#E7E2D4] md:pr-8", i > 0 && "md:border-l md:pl-8")}
            >
              <Link href={`/industries/${slug}`} className="group block py-6">
                <span className="flex items-center justify-between text-lg font-bold text-[#0A2620] transition-colors group-hover:text-[#0F6B52]">
                  <span className="inline-flex items-center gap-2.5">
                    <Icon aria-hidden className="size-4 text-[#0F6B52]" />
                    {ind.name}
                  </span>
                  <ArrowRight
                    aria-hidden
                    className="size-4 text-[#0F6B52] transition-transform group-hover:translate-x-1"
                  />
                </span>
                <span className="mt-2 block text-[0.9375rem] leading-relaxed text-[#4F5D57]">
                  {ind.blurb}
                </span>
              </Link>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

/* ── 15. IndustryCTA ────────────────────────────────────────────── */
export function IndustryCTA({
  slug,
  title,
  text,
}: {
  slug: IndustrySlug
  title: React.ReactNode
  text: string
}) {
  return (
    <CtaPanel
      title={title}
      text={text}
      primary={{ label: "Book a Consultation", href: `/contact?industry=${slug}` }}
      secondary={{
        label: "Discuss Your Project",
        href: `/contact?industry=${slug}&intent=project`,
      }}
    />
  )
}
