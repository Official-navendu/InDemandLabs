"use client"

import { ArrowUpRight } from "lucide-react"
import Link from "next/link"
import { useId, useMemo, useState } from "react"

import { buttonVariants } from "@/components/ui/button"
import { projectTypes, scopeLevels, type ScopeLevel } from "@/data/planner"
import { formatINRShort, formatUSDShort } from "@/lib/format"
import { cn } from "@/lib/utils"

const roundTo = (n: number, step: number) => Math.max(step, Math.round(n / step) * step)

export function ProjectPlanner() {
  const uid = useId()
  const [typeId, setTypeId] = useState(projectTypes[0].id)
  const [scopeId, setScopeId] = useState<ScopeLevel["id"]>("standard")

  const type = projectTypes.find((t) => t.id === typeId) ?? projectTypes[0]
  const scope = scopeLevels.find((s) => s.id === scopeId) ?? scopeLevels[1]

  const plan = useMemo(() => {
    const f = scope.factor
    const phases = type.phases.map((p) => ({
      ...p,
      start: Math.round(p.start * f),
      weeks: Math.max(1, Math.round(p.weeks * f)),
    }))
    const total = Math.max(...phases.map((p) => p.start + p.weeks))
    return {
      phases,
      total,
      inr: type.budget.inr.map((v) => roundTo(v * f, 50_000)) as [number, number],
      usd: type.budget.usd.map((v) => roundTo(v * f, 500)) as [number, number],
    }
  }, [type, scope])

  const tickStep = plan.total > 12 ? 2 : 1
  const ticks = Array.from(
    { length: Math.floor(plan.total / tickStep) + 1 },
    (_, i) => i * tickStep,
  )

  return (
    <>
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
        {/* ── Controls ─────────────────────────────── */}
        <div className="space-y-8 lg:col-span-4">
          <fieldset>
            <legend className="eyebrow mb-3">1 · What are you building?</legend>
            <div className="space-y-1.5">
              {projectTypes.map((t) => (
                <label
                  key={t.id}
                  className={cn(
                    "flex cursor-pointer items-center justify-between rounded-md border px-4 py-3 transition-colors",
                    "has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ring",
                    t.id === typeId
                      ? "border-signal bg-[rgba(15,107,82,0.08)]"
                      : "hover:border-border-strong hover:bg-white/[0.03]",
                  )}
                >
                  <input
                    type="radio"
                    name={`${uid}-type`}
                    value={t.id}
                    checked={t.id === typeId}
                    onChange={() => setTypeId(t.id)}
                    className="sr-only"
                  />
                  <span className="text-[0.95rem]">{t.label}</span>
                  <span
                    aria-hidden
                    className={cn(
                      "size-2 rounded-full transition-colors",
                      t.id === typeId ? "bg-signal" : "bg-[var(--border-strong)]",
                    )}
                  />
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="eyebrow mb-3">2 · How big is v1?</legend>
            <div className="grid grid-cols-3 gap-1 rounded-md border p-1">
              {scopeLevels.map((s) => (
                <label
                  key={s.id}
                  className={cn(
                    "cursor-pointer rounded-[5px] px-2 py-2 text-center text-sm transition-colors",
                    "has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-ring",
                    s.id === scopeId
                      ? "bg-foreground text-background"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  <input
                    type="radio"
                    name={`${uid}-scope`}
                    value={s.id}
                    checked={s.id === scopeId}
                    onChange={() => setScopeId(s.id)}
                    className="sr-only"
                  />
                  {s.label}
                </label>
              ))}
            </div>
            <p className="mt-2 text-sm text-muted-foreground">{scope.hint}</p>
          </fieldset>
        </div>

        {/* ── Output ──────────────────────────────── */}
        <div className="rounded-lg border bg-surface lg:col-span-8">
          <div className="flex flex-wrap items-start justify-between gap-6 border-b p-6 md:p-8">
            <div className="max-w-md">
              <p className="font-display text-xl font-bold md:text-2xl">{type.label}</p>
              <p className="mt-2 text-[0.9375rem] text-muted-foreground">{type.summary}</p>
            </div>
            <div className="sm:text-right">
              <p className="font-display text-4xl leading-none font-extrabold md:text-5xl">
                <span className="tabular-nums">{plan.total}</span>
                <span className="ml-1.5 font-sans text-base text-muted-foreground">weeks</span>
              </p>
              <p className="mt-2 font-mono text-xs text-muted-foreground">typical timeline</p>
            </div>
          </div>

          {/* Gantt */}
          <div className="p-6 md:p-8">
            <div className="hidden grid-cols-[13rem_1fr] gap-4 sm:grid">
              <span />
              <div
                className="relative h-5 font-mono text-[0.65rem] text-muted-foreground"
                aria-hidden
              >
                {ticks.map((t) => (
                  <span
                    key={t}
                    className="absolute -translate-x-1/2 first:translate-x-0"
                    style={{ left: `${(t / plan.total) * 100}%` }}
                  >
                    {t === 0 ? "wk 0" : t}
                  </span>
                ))}
              </div>
            </div>

            <ol className="space-y-4 sm:space-y-3">
              {plan.phases.map((p, i) => (
                <li
                  key={p.name}
                  className="grid gap-2 sm:grid-cols-[13rem_1fr] sm:items-center sm:gap-4"
                >
                  <div>
                    <span className="flex items-baseline justify-between gap-3 text-sm font-medium">
                      {p.name}
                      <span className="font-mono text-xs font-normal text-muted-foreground sm:hidden">
                        {p.weeks > 1
                          ? `wk ${p.start + 1}–${p.start + p.weeks}`
                          : `wk ${p.start + 1}`}
                      </span>
                    </span>
                    <span className="block text-xs leading-snug text-muted-foreground">
                      {p.output}
                    </span>
                  </div>
                  <div className="relative h-9 rounded-sm bg-sunken">
                    {/* grid lines */}
                    <div className="pointer-events-none absolute inset-0" aria-hidden>
                      {ticks.slice(1, -1).map((t) => (
                        <span
                          key={t}
                          className="absolute inset-y-0 w-px bg-[var(--border)]"
                          style={{ left: `${(t / plan.total) * 100}%` }}
                        />
                      ))}
                    </div>
                    <div
                      style={{
                        left: `${(p.start / plan.total) * 100}%`,
                        width: `${(p.weeks / plan.total) * 100}%`,
                        transitionDelay: `${i * 40}ms`,
                      }}
                      className={cn(
                        "bar-grow absolute inset-y-1 flex items-center overflow-hidden rounded-[3px] px-2.5 transition-[left,width] duration-500 ease-out-expo",
                        p.name === "Build"
                          ? "bg-signal text-white"
                          : "bg-foreground text-background",
                      )}
                    >
                      <span className="hidden truncate font-mono text-[0.68rem] sm:inline">
                        {p.weeks > 1
                          ? `wk ${p.start + 1}–${p.start + p.weeks}`
                          : `wk ${p.start + 1}`}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Totals */}
          <div className="grid border-t sm:grid-cols-2">
            <dl className="contents">
              <div className="border-b p-6 sm:border-r md:px-8">
                <dt className="eyebrow">Typical team</dt>
                <dd className="mt-2 text-[0.9375rem] leading-relaxed">{type.team.join(" · ")}</dd>
              </div>
              <div className="border-b p-6 md:px-8">
                <dt className="eyebrow">Indicative budget</dt>
                <dd className="mt-2">
                  <span className="font-display text-xl tabular-nums">
                    {formatUSDShort(plan.usd[0])}–{formatUSDShort(plan.usd[1])}
                  </span>
                  <span className="block font-mono text-xs text-muted-foreground tabular-nums">
                    {formatINRShort(plan.inr[0])}–{formatINRShort(plan.inr[1])}
                  </span>
                </dd>
              </div>
            </dl>
            <div className="flex flex-col items-stretch gap-3 p-6 sm:col-span-2 sm:flex-row-reverse sm:items-center sm:justify-between md:px-8">
              <Link
                href={`/contact?project=${type.id}&scope=${scope.id}#contact-form`}
                className={buttonVariants({ className: "h-11 w-full sm:w-auto sm:px-6" })}
              >
                Get a detailed estimate <ArrowUpRight aria-hidden />
              </Link>
              <Link
                href={`/services/${type.serviceSlug}`}
                className="text-center text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
              >
                How we build this
              </Link>
            </div>
          </div>

          <p aria-live="polite" className="sr-only">
            {type.label}, {scope.label} scope: about {plan.total} weeks, indicative budget{" "}
            {formatUSDShort(plan.usd[0])} to {formatUSDShort(plan.usd[1])}.
          </p>
        </div>
      </div>
      <p className="mt-6 text-sm text-muted-foreground">
        Timelines and budgets are indicative for a typical project. Your fixed quote comes after a
        free discovery call.
      </p>
    </>
  )
}
