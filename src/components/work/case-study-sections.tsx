import { ArrowRight } from "lucide-react"
import Image from "next/image"

import type { CaseStudy } from "@/lib/content"
import { cn } from "@/lib/utils"

/** Headline results, large. */
export function ResultsBand({ study }: { study: CaseStudy }) {
  if (study.metrics.length === 0) return null
  return (
    <section aria-label="Results" className="container-page pt-14 md:pt-20">
      <p className="eyebrow mb-8">The results</p>
      <dl
        className={cn(
          "grid gap-y-10 border-t pt-10",
          study.metrics.length >= 3 ? "sm:grid-cols-3" : "sm:grid-cols-2",
          study.metrics.length === 4 && "lg:grid-cols-4",
        )}
      >
        {study.metrics.map((m, i) => (
          <div
            key={m.label}
            className={cn("flex flex-col-reverse", i > 0 && "sm:border-l sm:pl-8")}
          >
            <dt className="mt-3 max-w-[16rem] text-muted-foreground">{m.label}</dt>
            <dd className="font-display text-4xl leading-none font-extrabold tracking-[-0.03em] md:text-5xl">
              {m.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

/** Before → after comparison rows. */
export function BeforeAfter({ study }: { study: CaseStudy }) {
  if (study.beforeAfter.length === 0) return null
  return (
    <section aria-labelledby="ba-title" className="bg-sunken py-16 md:py-24">
      <div className="container-page">
        <p className="eyebrow mb-4">What changed</p>
        <h2
          id="ba-title"
          className="text-[1.875rem] leading-[1.1] md:text-[2.25rem] lg:text-[2.625rem]"
        >
          Before and after.
        </h2>
        <div className="mt-12 overflow-hidden rounded-lg border bg-surface">
          <div className="hidden grid-cols-12 border-b px-6 py-3 font-mono text-xs text-muted-foreground uppercase md:grid">
            <span className="col-span-5">Measure</span>
            <span className="col-span-3">Before</span>
            <span className="col-span-4">After</span>
          </div>
          <ul>
            {study.beforeAfter.map((row) => (
              <li
                key={row.label}
                className="grid gap-2 border-b px-6 py-5 last:border-b-0 md:grid-cols-12 md:items-center md:gap-0"
              >
                <span className="font-medium md:col-span-5">{row.label}</span>
                <span className="text-muted-foreground line-through decoration-[var(--border-strong)] md:col-span-3">
                  {row.before}
                </span>
                <span className="flex items-center gap-3 md:col-span-4">
                  <ArrowRight aria-hidden className="size-4 shrink-0 text-accent-text" />
                  <span className="font-display text-2xl">{row.after}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

/** Static Gantt of how the project was delivered. */
export function DeliveryTimeline({ study }: { study: CaseStudy }) {
  if (study.timeline.length === 0) return null
  const total = Math.max(...study.timeline.map((t) => t.start + t.weeks))
  const ticks = Array.from({ length: total + 1 }, (_, i) => i).filter(
    (w) => total <= 12 || w % 2 === 0,
  )
  return (
    <section aria-labelledby="timeline-title" className="container-page py-16 md:py-24">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow mb-4">How it was delivered</p>
          <h2
            id="timeline-title"
            className="text-[1.875rem] leading-[1.1] md:text-[2.25rem] lg:text-[2.625rem]"
          >
            {total} weeks, start to launch.
          </h2>
        </div>
        <p className="font-mono text-sm text-muted-foreground">{study.duration} · weekly demos</p>
      </div>
      <div className="theme-ink mt-12 rounded-lg p-6 md:p-8">
        <div className="hidden grid-cols-[11rem_1fr] gap-4 sm:grid">
          <span />
          <div aria-hidden className="relative h-5 font-mono text-[0.7rem] text-muted-foreground">
            {ticks.map((t) => (
              <span
                key={t}
                className="absolute -translate-x-1/2 first:translate-x-0"
                style={{ left: `${(t / total) * 100}%` }}
              >
                {t === 0 ? "wk 0" : t}
              </span>
            ))}
          </div>
        </div>
        <ol className="space-y-3">
          {study.timeline.map((t, i) => (
            <li
              key={t.phase}
              className="grid gap-2 sm:grid-cols-[11rem_1fr] sm:items-center sm:gap-4"
            >
              <span className="flex justify-between text-sm font-medium">
                {t.phase}
                <span className="font-mono text-xs font-normal text-muted-foreground sm:hidden">
                  wk {t.start + 1}–{t.start + t.weeks}
                </span>
              </span>
              <div className="relative h-9 rounded-sm bg-sunken">
                <div
                  className={cn(
                    "bar-grow absolute inset-y-1 flex items-center rounded-[3px] px-2.5 font-mono text-[0.7rem]",
                    i === study.timeline.length - 1 || /build/i.test(t.phase)
                      ? "bg-signal text-white"
                      : "bg-foreground text-background",
                  )}
                  style={{
                    left: `${(t.start / total) * 100}%`,
                    width: `${(t.weeks / total) * 100}%`,
                  }}
                >
                  <span className="hidden truncate sm:inline">
                    {t.weeks} wk{t.weeks === 1 ? "" : "s"}
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/** Screenshot gallery — appears once you add `gallery` images to the case study. */
export function Gallery({ study }: { study: CaseStudy }) {
  if (study.gallery.length === 0) return null
  return (
    <section aria-label="Screenshots" className="container-page pb-16 md:pb-24">
      <div className="grid gap-6 md:grid-cols-2">
        {study.gallery.map((g, i) => (
          <figure
            key={g.src}
            className={cn(i === 0 && study.gallery.length % 2 === 1 && "md:col-span-2")}
          >
            <div className="relative aspect-[16/10] overflow-hidden rounded-lg border bg-sunken">
              <Image
                src={g.src}
                alt={g.alt}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            {g.caption && (
              <figcaption className="mt-3 text-sm text-muted-foreground">{g.caption}</figcaption>
            )}
          </figure>
        ))}
      </div>
    </section>
  )
}
