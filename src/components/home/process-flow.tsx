import { Compass, Hammer, LineChart, PenTool, Rocket } from "lucide-react"

import { SectionHeader } from "@/components/sections/section-header"
import { processSteps } from "@/data/home"
import { commitments } from "@/data/proof"
import { cn } from "@/lib/utils"

const stepIcons = [Compass, PenTool, Hammer, Rocket, LineChart]

/** How we work: a centred gradient spine with steps alternating either side. */
export function ProcessFlow() {
  return (
    <section aria-labelledby="process-title" className="relative overflow-hidden py-20 md:py-28">
      <div className="bg-dots pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent,black_30%,black_70%,transparent)]" />
      <div className="container-page relative">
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

        <ol className="relative mx-auto mt-16 max-w-5xl">
          {/* Track + a gradient fill that grows as you scroll through the steps */}
          <span
            aria-hidden
            className="absolute top-2 bottom-2 left-6 w-[3px] -translate-x-1/2 rounded-full bg-[#D3E6DB] md:left-1/2"
          />
          <span
            aria-hidden
            className="absolute top-2 bottom-2 left-6 w-[3px] -translate-x-1/2 md:left-1/2"
          >
            <span className="spine-fill block h-full w-full rounded-full bg-gradient-to-b from-[#0B4A3A] via-[#0F6B52] to-[#D4A537] shadow-[0_0_14px_rgb(15_107_82/0.35)]" />
          </span>
          {processSteps.map((step, i) => {
            const Icon = stepIcons[i] ?? Compass
            const right = i % 2 === 1
            return (
              <li
                key={step.name}
                className={cn(
                  "reveal relative pb-10 pl-20 last:pb-0 md:pl-0",
                  i > 0 && "md:-mt-32",
                )}
              >
                <span className="bg-[#0F6B52] absolute top-0 left-0 z-10 grid size-12 place-items-center rounded-2xl text-white shadow-[0_12px_28px_-10px_rgb(15_107_82/0.55)] ring-4 ring-background md:left-1/2 md:-translate-x-1/2">
                  <Icon aria-hidden className="size-5" />
                </span>
                <div
                  className={cn(
                    "rounded-[1.5rem] border border-border bg-surface p-6 shadow-[0_20px_50px_-35px_rgb(10_38_32/0.2)] transition-colors hover:border-[var(--signal)] md:w-[calc(50%-3.5rem)]",
                    right && "md:ml-auto",
                  )}
                >
                  <p className="flex items-center justify-between gap-3 text-sm">
                    <span className="font-bold text-accent-text">Step {i + 1}</span>
                    <span className="rounded-full bg-sunken px-3 py-0.5 text-xs font-semibold text-muted-foreground">
                      {step.duration}
                    </span>
                  </p>
                  <h3 className="mt-2 text-xl font-bold md:text-[1.375rem]">{step.name}</h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{step.summary}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {step.outputs.map((o) => (
                      <li
                        key={o}
                        className="rounded-full border border-[#D3E6DB] bg-signal-soft px-3 py-1 text-xs font-semibold text-[#0B5440]"
                      >
                        {o}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            )
          })}
        </ol>

        {/* Commitments as glowing stat tiles */}
        <div className="mt-24">
          <p className="text-center text-sm font-bold tracking-wider text-muted-foreground uppercase">
            Promises you can hold us to
          </p>
          <dl className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {commitments.map((c) => (
              <div
                key={c.label}
                className="glass pop-in flex flex-col-reverse justify-end rounded-[1.5rem] p-6 text-center"
              >
                <dt className="mt-3 text-sm leading-snug text-muted-foreground">{c.label}</dt>
                <dd className="text-gradient text-3xl font-extrabold tracking-[-0.03em] md:text-[2.25rem]">
                  {c.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
