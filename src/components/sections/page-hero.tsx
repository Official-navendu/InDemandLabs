import Link from "next/link"

import { Kicker } from "@/components/brand/kicker"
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
  crumbs: Crumb[]
  eyebrow: string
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
export function PageHero({
  crumbs,
  eyebrow,
  title,
  intro,
  children,
  aside,
  className,
}: PageHeroProps) {
  const center = !aside
  return (
    <section className={cn("relative overflow-hidden", className)}>
      <div className="bg-dots pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <div className="pointer-events-none absolute -top-48 left-1/2 h-[30rem] w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(15_107_82/0.14),rgb(212_165_55/0.07)_60%,transparent)]" />
      <div className="container-page relative pt-8 pb-16 md:pt-12 md:pb-24">
        <Breadcrumbs
          items={crumbs}
          className={cn(
            "inline-flex rounded-full border bg-white/60 px-4 py-2 backdrop-blur",
            center && "mx-auto table",
          )}
        />
        <div
          className={cn(
            "mt-12 md:mt-16",
            center
              ? "mx-auto max-w-4xl text-center"
              : "grid gap-12 lg:grid-cols-12 lg:items-center",
          )}
        >
          <div className={aside ? "lg:col-span-7" : undefined}>
            <Kicker className="mb-6">{eyebrow}</Kicker>
            <h1 className="text-[2.125rem] leading-[1.12] sm:text-[2.65rem] lg:text-[3.25rem]">{title}</h1>
            {intro && (
              <p
                className={cn(
                  "mt-5 max-w-2xl text-base leading-[1.65] text-muted-foreground md:text-[1.0625rem]",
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
