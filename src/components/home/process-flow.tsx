"use client"

import { Compass, Gift, Hammer, LineChart, PenTool, Rocket } from "lucide-react"
import { useEffect, useRef, useState } from "react"

import { SectionHeader } from "@/components/sections/section-header"
import { processSteps } from "@/data/home"
import { cn } from "@/lib/utils"

import { processVisuals } from "./process-visuals"

const stepIcons = [Compass, PenTool, Hammer, Rocket, LineChart]

/** A product window showing what a step hands over. */
function StepWindow({ index, children }: { index: number; children: React.ReactNode }) {
  return (
    <div className="overflow-hidden rounded-[1.75rem] border bg-surface">
      <div className="flex items-center gap-1.5 border-b px-4 py-3">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 truncate text-xs text-muted-foreground">
          {processVisuals[index].label}
        </span>
      </div>
      <div className="p-5 md:p-7">{children}</div>
    </div>
  )
}

/**
 * How we work, told as a scroll story: on large screens the product window stays pinned
 * and changes as each step reaches the middle of the screen. Small screens show each
 * step's window inline.
 */
export function ProcessFlow() {
  const [active, setActive] = useState(0)
  const stepRefs = useRef<(HTMLLIElement | null)[]>([])

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.step))
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    )
    stepRefs.current.forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <section aria-labelledby="process-title" className="relative py-20 md:py-28">
      <div className="container-page">
        <SectionHeader
          id="process-title"
          eyebrow="How we work"
          title={
            <>
              From idea to <em>impact</em>, in five steps.
            </>
          }
          intro="Every Friday you get a working demo, a staging link you can click, and a one-page update with what shipped, what's next and what we need from you."
        />

        <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <ol>
            {processSteps.map((step, i) => {
              const Icon = stepIcons[i] ?? Compass
              const { Visual } = processVisuals[i]
              const on = i === active
              return (
                <li
                  key={step.name}
                  ref={(el) => {
                    stepRefs.current[i] = el
                  }}
                  data-step={i}
                  className="group relative pb-12 pl-16 last:pb-0 lg:flex lg:min-h-[21rem] lg:items-center lg:pb-0"
                >
                  {/* Rail */}
                  <span
                    aria-hidden
                    className="absolute top-0 bottom-0 left-6 w-[2px] -translate-x-1/2 bg-[var(--tint)] group-last:hidden"
                  />
                  <span
                    aria-hidden
                    className={cn(
                      "absolute top-0 left-6 w-[2px] -translate-x-1/2 bg-gradient-to-b from-[var(--g1)] to-[var(--g3)] transition-[height] duration-700",
                      i <= active ? "h-full" : "h-0",
                    )}
                  />
                  <div className="w-full lg:py-5">
                    <span
                      className={cn(
                        "absolute left-0 z-10 grid size-12 place-items-center rounded-2xl ring-4 ring-background transition-colors duration-500 lg:top-1/2 lg:-translate-y-1/2",
                        i <= active
                          ? "bg-brand-gradient text-white"
                          : "border bg-surface text-muted-foreground",
                      )}
                    >
                      <Icon aria-hidden className="size-5" />
                    </span>
                    <div
                      className={cn(
                        "transition-opacity duration-500",
                        on ? "lg:opacity-100" : "lg:opacity-55",
                      )}
                    >
                      <p className="flex items-center gap-3 text-sm">
                        <span className="font-bold text-accent-text">Step {i + 1}</span>
                        <span className="rounded-full bg-sunken px-3 py-0.5 text-xs font-semibold text-muted-foreground">
                          {step.duration}
                        </span>
                      </p>
                      <h3 className="mt-2 text-2xl font-bold md:text-3xl">{step.name}</h3>
                      <p className="mt-2 max-w-md leading-relaxed text-muted-foreground">
                        {step.summary}
                      </p>
                      <p className="mt-4 flex max-w-md items-start gap-2 rounded-xl bg-signal-soft/70 px-3.5 py-2.5 text-[0.9375rem]">
                        <Gift aria-hidden className="mt-0.5 size-4 shrink-0 text-accent-text" />
                        <span>
                          <span className="font-bold text-accent-text">You receive: </span>
                          {step.receive}
                        </span>
                      </p>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {step.outputs.map((o) => (
                          <li
                            key={o}
                            className="rounded-full border border-[var(--tint)] px-3 py-1 text-xs font-semibold text-[var(--chip-text)]"
                          >
                            {o}
                          </li>
                        ))}
                      </ul>
                    </div>
                    {/* Inline window on small screens */}
                    <div aria-hidden className="mt-6 lg:hidden">
                      <StepWindow index={i}>
                        <Visual />
                      </StepWindow>
                    </div>
                  </div>
                </li>
              )
            })}
          </ol>

          {/* Pinned window on large screens */}
          <div aria-hidden className="hidden lg:block">
            <div className="sticky top-[calc(50vh-13rem)]">
              <div className="relative">
                {processVisuals.map(({ Visual }, i) => (
                  <div
                    key={i}
                    className={cn(
                      "transition-[opacity,transform] duration-500 ease-out",
                      i === 0 ? "relative" : "absolute inset-x-0 top-0",
                      i === active
                        ? "translate-y-0 opacity-100"
                        : "pointer-events-none translate-y-3 opacity-0",
                    )}
                  >
                    <StepWindow index={i}>
                      <div className="min-h-[17rem]">
                        <Visual />
                      </div>
                    </StepWindow>
                  </div>
                ))}
              </div>
              <div className="mt-5 flex justify-center gap-2">
                {processSteps.map((s, i) => (
                  <span
                    key={s.name}
                    className={cn(
                      "h-1.5 rounded-full transition-all duration-500",
                      i === active ? "bg-brand-gradient w-8" : "w-1.5 bg-[var(--tint)]",
                    )}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
