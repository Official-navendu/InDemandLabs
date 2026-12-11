import { JsonLd } from "@/components/seo/json-ld"
import { breadcrumbSchema } from "@/lib/seo"
import { cn } from "@/lib/utils"

export type Crumb = { name: string; path: string }

/**
 * Breadcrumb trail for search engines only (BreadcrumbList JSON-LD). Home is prepended.
 * The visible trail was removed from the design; `className` is kept for callers.
 */
export function Breadcrumbs({ items }: { items: Crumb[]; className?: string }) {
  const all = [{ name: "Home", path: "/" }, ...items]
  return <JsonLd data={breadcrumbSchema(all)} />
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
  /** Kept for callers; the label chip above the title is no longer shown */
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
      <div className="pointer-events-none absolute -top-48 left-1/2 h-[30rem] w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(15_107_82/0.14),rgb(212_165_55/0.07)_60%,transparent)]" />
      <div className="container-page relative pt-14 pb-16 md:pt-20 md:pb-24">
        <Breadcrumbs items={crumbs} />
        <div
          className={cn(
            center
              ? "mx-auto max-w-4xl text-center"
              : "grid gap-12 lg:grid-cols-12 lg:items-center",
          )}
        >
          <div className={aside ? "lg:col-span-7" : undefined}>
            <h1 className="text-[2.25rem] leading-[1.06] sm:text-5xl lg:text-[3.25rem]">{title}</h1>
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
