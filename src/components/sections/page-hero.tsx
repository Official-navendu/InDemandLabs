import Link from "next/link"

import { JsonLd } from "@/components/seo/json-ld"
import { breadcrumbSchema } from "@/lib/seo"
import { cn } from "@/lib/utils"

export type Crumb = { name: string; path: string }

/** Visible breadcrumb trail + matching BreadcrumbList JSON-LD. Home is prepended. */
export function Breadcrumbs({ items, className }: { items: Crumb[]; className?: string }) {
  const all = [{ name: "Home", path: "/" }, ...items]
  return (
    <>
      <nav aria-label="Breadcrumb" className={cn("font-mono text-xs", className)}>
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-muted-foreground">
          {all.map((c, i) => {
            const last = i === all.length - 1
            return (
              <li key={c.path} className="flex items-center gap-2">
                {last ? (
                  <span aria-current="page" className="text-foreground">
                    {c.name}
                  </span>
                ) : (
                  <>
                    <Link href={c.path} className="transition-colors hover:text-foreground">
                      {c.name}
                    </Link>
                    <span aria-hidden>/</span>
                  </>
                )}
              </li>
            )
          })}
        </ol>
      </nav>
      <JsonLd data={breadcrumbSchema(all)} />
    </>
  )
}

/** Splits `text` and italicises the first occurrence of `accent` in the signal colour. */
export function AccentText({ text, accent }: { text: string; accent?: string }) {
  if (!accent || !text.includes(accent)) return <>{text}</>
  const [before, ...rest] = text.split(accent)
  return (
    <>
      {before}
      <em className="font-normal [font-variation-settings:'SOFT'_100]">{accent}</em>
      {rest.join(accent)}
    </>
  )
}

type PageHeroProps = {
  /** Not shown on the page; feeds the BreadcrumbList structured data for search results. */
  crumbs: Crumb[]
  /** Kept for callers; no longer rendered (the page title already says it). */
  eyebrow?: string
  title: React.ReactNode
  intro?: React.ReactNode
  children?: React.ReactNode
  aside?: React.ReactNode
  className?: string
}

/**
 * Inner-page hero. Without an aside it's centred over a soft gradient aurora;
 * with one it splits into copy + visual.
 */
export function PageHero({ crumbs, title, intro, children, aside, className }: PageHeroProps) {
  const center = !aside
  return (
    <section className={cn("relative overflow-hidden", className)}>
      <div className="bg-dots pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <div className="pointer-events-none absolute -top-48 left-1/2 h-[30rem] w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(var(--glow)/0.22),rgb(var(--glow-b)/0.08)_60%,transparent)]" />
      {/* Breadcrumb structured data only: the visible trail and kicker chip were removed */}
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, ...crumbs])} />
      <div className="container-page relative pt-14 pb-16 md:pt-20 md:pb-24">
        <div
          className={cn(
            center
              ? "mx-auto max-w-4xl text-center"
              : "grid gap-12 lg:grid-cols-12 lg:items-center",
          )}
        >
          <div className={aside ? "lg:col-span-7" : undefined}>
            <h1 className="text-[2.5rem] leading-[1.04] sm:text-6xl lg:text-[4.1rem]">{title}</h1>
            {intro && (
              <p
                className={cn(
                  "mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground",
                  center && "mx-auto",
                )}
              >
                {intro}
              </p>
            )}
            {children && (
              <div className={cn("mt-9 flex flex-wrap gap-3", center && "justify-center")}>
                {children}
              </div>
            )}
          </div>
          {aside && <div className="lg:col-span-5">{aside}</div>}
        </div>
      </div>
    </section>
  )
}
