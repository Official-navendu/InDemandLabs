import { ArrowRight, Check, Layers, ShieldCheck, Workflow } from "lucide-react"

import { RevealBlock } from "@/components/motion/reveal"
import { cn } from "@/lib/utils"

/* ── 1. Asymmetric Business Challenge vs. InDemandLabs Solution Split ── */
export function ChallengeVsSolutionSplit({
  eyebrow,
  title,
  intro,
  challenges,
  solutionTitle,
  solutionSummary,
  solutionPillars,
  surface = "sand",
}: {
  eyebrow: string
  title: string
  intro?: string
  challenges: readonly { title: string; detail: string }[]
  solutionTitle: string
  solutionSummary: string
  solutionPillars: readonly string[]
  surface?: "ivory" | "sand"
}) {
  return (
    <section
      className={cn(
        "border-t border-[#E7E2D4] py-16 md:py-24",
        surface === "sand" ? "bg-[#F3EFE4]" : "bg-[#FAF8F2]",
      )}
    >
      <div className="container-page">
        <div className="max-w-2xl">
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="mt-3 text-[1.875rem] leading-[1.1] font-bold text-[#0A2620] md:text-[2.25rem] lg:text-[2.625rem]">
            {title}
          </h2>
          {intro && <p className="mt-3 text-lg leading-relaxed text-[#4F5D57]">{intro}</p>}
        </div>

        <RevealBlock className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Left 7 cols: Business Friction Points */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {challenges.map((ch, idx) => (
              <article
                key={ch.title}
                className="flex flex-col justify-between rounded-2xl border border-[#E7E2D4] bg-white p-5 transition-colors hover:border-[#0F6B52]/35"
              >
                <div>
                  <span className="font-mono text-xs font-semibold text-[#0F6B52]">
                    {String(idx + 1).padStart(2, "0")} · Challenge
                  </span>
                  <h3 className="mt-2 text-base font-bold text-[#0A2620]">{ch.title}</h3>
                  <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-[#4F5D57]">
                    {ch.detail}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Right 5 cols: Deep-Emerald Architectural Solution */}
          <aside className="flex flex-col justify-between rounded-[1.5rem] border border-[#1C4A3D] bg-[linear-gradient(155deg,#0A2620_0%,#0F3329_70%,#071C17_100%)] p-6 text-[#F7F5EE] lg:col-span-5 lg:p-8">
            <div>
              <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[#F0C75E] uppercase">
                <Layers aria-hidden className="size-4" />
                InDemandLabs Approach
              </span>
              <h3 className="mt-3 text-xl font-bold text-[#F7F5EE] md:text-2xl">{solutionTitle}</h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-[#B4C4BC]">
                {solutionSummary}
              </p>
            </div>

            <ul className="mt-6 space-y-2.5 border-t border-[#1C4A3D] pt-5">
              {solutionPillars.map((p) => (
                <li key={p} className="flex items-start gap-2.5 text-[0.9375rem] text-[#F7F5EE]">
                  <Check
                    aria-hidden
                    className="mt-0.5 size-4 shrink-0 text-[#8FE0BF]"
                    strokeWidth={2.5}
                  />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </aside>
        </RevealBlock>
      </div>
    </section>
  )
}

/* ── 2. Connected Workflow Pipeline Diagram ─────────────────────────── */
export function WorkflowPipelineDiagram({
  eyebrow,
  title,
  intro,
  steps,
  oversightNote,
  surface = "ivory",
}: {
  eyebrow: string
  title: string
  intro?: string
  steps: readonly { stage: string; title: string; detail: string }[]
  oversightNote?: string
  surface?: "ivory" | "sand"
}) {
  return (
    <section
      className={cn(
        "border-t border-[#E7E2D4] py-16 md:py-24",
        surface === "sand" ? "bg-[#F3EFE4]" : "bg-[#FAF8F2]",
      )}
    >
      <div className="container-page">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[#0F6B52] uppercase">
            <Workflow aria-hidden className="size-4" />
            {eyebrow}
          </p>
          <h2 className="mt-2 text-[1.875rem] leading-[1.1] font-bold text-[#0A2620] md:text-[2.25rem] lg:text-[2.625rem]">
            {title}
          </h2>
          {intro && <p className="mt-3 text-lg leading-relaxed text-[#4F5D57]">{intro}</p>}
        </div>

        <RevealBlock className="mt-10 rounded-[1.75rem] border border-[#1C4A3D] bg-[#0A2620] p-6 text-[#F7F5EE] md:p-8">
          <div className="grid gap-4 md:grid-cols-5">
            {steps.map((s, idx) => (
              <div key={s.title} className="relative flex flex-col">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex size-8 items-center justify-center rounded-lg border border-[#2A5E4E] bg-[#164336] font-mono text-xs font-bold text-[#F0C75E]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  {idx < steps.length - 1 && (
                    <ArrowRight aria-hidden className="hidden size-4 text-[#8FE0BF]/70 md:block" />
                  )}
                </div>
                <p className="mt-3 font-mono text-[0.65rem] tracking-wider text-[#8FE0BF] uppercase">
                  {s.stage}
                </p>
                <h3 className="mt-1 text-sm font-bold text-[#F7F5EE]">{s.title}</h3>
                <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-[#B4C4BC]">{s.detail}</p>
              </div>
            ))}
          </div>

          {oversightNote && (
            <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-[#2A5E4E] bg-[#071C17] px-4 py-3 text-[0.9375rem] leading-relaxed text-[#B4C4BC]">
              <ShieldCheck aria-hidden className="mt-0.5 size-4 shrink-0 text-[#F0C75E]" />
              <span>{oversightNote}</span>
            </div>
          )}
        </RevealBlock>
      </div>
    </section>
  )
}

/* ── 3. Multi-Device Interface Composition Showcase ─────────────────── */
export function MultiDeviceComposition({
  eyebrow,
  title,
  description,
  highlights,
  desktopUrl,
  desktopTitle,
  desktopMetrics,
  mobileLabel,
  mobileRows,
  surface = "sand",
}: {
  eyebrow: string
  title: string
  description: string
  highlights: readonly string[]
  desktopUrl: string
  desktopTitle: string
  desktopMetrics: readonly [string, string][]
  mobileLabel: string
  mobileRows: readonly string[]
  surface?: "ivory" | "sand"
}) {
  return (
    <section
      className={cn(
        "border-t border-[#E7E2D4] py-16 md:py-24",
        surface === "sand" ? "bg-[#F3EFE4]" : "bg-[#FAF8F2]",
      )}
    >
      <div className="container-page grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className="lg:col-span-5">
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="mt-3 text-[1.875rem] leading-[1.1] font-bold text-[#0A2620] md:text-[2.25rem] lg:text-[2.625rem]">
            {title}
          </h2>
          <p className="mt-3 text-lg leading-relaxed text-[#4F5D57]">{description}</p>
          <ul className="mt-6 space-y-2.5">
            {highlights.map((h) => (
              <li
                key={h}
                className="flex items-start gap-2.5 text-[0.9375rem] font-medium text-[#0A2620]"
              >
                <Check
                  aria-hidden
                  className="mt-0.5 size-4 shrink-0 text-[#0F6B52]"
                  strokeWidth={2.5}
                />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Desktop + Mobile Device Composition */}
        <RevealBlock aria-hidden className="relative lg:col-span-7">
          <div className="overflow-hidden rounded-2xl border border-[#E7E2D4] bg-white shadow-[0_24px_60px_-34px_rgb(10_38_32/0.3)]">
            <div className="flex items-center justify-between border-b border-[#E7E2D4] bg-[#FAF8F2] px-4 py-2.5">
              <div className="flex min-w-0 items-center gap-1.5">
                <span className="size-2.5 rounded-full bg-[#D6CFBB]" />
                <span className="size-2.5 rounded-full bg-[#D6CFBB]" />
                <span className="size-2.5 rounded-full bg-[#D6CFBB]" />
                <span className="ml-2 truncate font-mono text-[0.6875rem] text-[#4F5D57]">
                  {desktopUrl}
                </span>
              </div>
              <span className="rounded-full bg-[#E6F1EA] px-2.5 py-0.5 font-mono text-[0.65rem] font-semibold text-[#0F6B52]">
                Concept Interface
              </span>
            </div>

            <div className="grid gap-4 p-5 sm:grid-cols-12 sm:items-center">
              <div className="space-y-3 sm:col-span-7">
                <p className="text-base font-bold text-[#0A2620]">{desktopTitle}</p>
                <div className="grid gap-2">
                  {desktopMetrics.map(([k, v]) => (
                    <div
                      key={k}
                      className="flex items-center justify-between rounded-xl border border-[#E7E2D4] bg-[#FAF8F2] px-3 py-2 text-xs"
                    >
                      <span className="text-[#4F5D57]">{k}</span>
                      <span className="font-mono font-semibold text-[#0F6B52]">{v}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Embedded Mobile Companion Frame */}
              <div className="rounded-2xl border-2 border-[#0A2620] bg-[#0A2620] p-3 text-[#F7F5EE] sm:col-span-5">
                <div className="flex items-center justify-between border-b border-[#1C4A3D] pb-2">
                  <span className="font-mono text-[0.65rem] text-[#F0C75E]">{mobileLabel}</span>
                  <span className="size-1.5 rounded-full bg-[#8FE0BF]" />
                </div>
                <div className="mt-2.5 space-y-1.5">
                  {mobileRows.map((r) => (
                    <div
                      key={r}
                      className="rounded-lg border border-[#1C4A3D] bg-[#0F3329] px-2.5 py-1.5 text-[0.6875rem] text-[#F7F5EE]"
                    >
                      {r}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  )
}

/* ── 4. Connected Process Timeline ──────────────────────────────────── */
export function AnimatedProcessTimeline({
  id,
  eyebrow,
  title,
  intro,
  steps,
  surface = "ivory",
}: {
  id?: string
  eyebrow: string
  title: string
  intro?: string
  steps: readonly { name: string; detail: string }[]
  surface?: "ivory" | "sand"
}) {
  return (
    <section
      aria-labelledby={id}
      className={cn(
        "border-t border-[#E7E2D4] py-16 md:py-24",
        surface === "sand" ? "bg-[#F3EFE4]" : "bg-[#FAF8F2]",
      )}
    >
      <div className="container-page">
        <div className="max-w-2xl">
          <p className="eyebrow">{eyebrow}</p>
          <h2
            id={id}
            className="mt-3 text-[1.875rem] leading-[1.1] font-bold text-[#0A2620] md:text-[2.25rem] lg:text-[2.625rem]"
          >
            {title}
          </h2>
          {intro && <p className="mt-3 text-lg leading-relaxed text-[#4F5D57]">{intro}</p>}
        </div>

        <RevealBlock className="mt-12">
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <li
                key={step.name}
                className="relative flex flex-col rounded-2xl border border-[#E7E2D4] bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0F6B52]/40"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex size-8 items-center justify-center rounded-full bg-[#0F6B52] font-mono text-xs font-bold text-white">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="ml-3 h-px flex-1 bg-[#E7E2D4]" />
                </div>
                <h3 className="mt-4 text-base font-bold text-[#0A2620]">{step.name}</h3>
                <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-[#4F5D57]">
                  {step.detail}
                </p>
              </li>
            ))}
          </ol>
        </RevealBlock>
      </div>
    </section>
  )
}
