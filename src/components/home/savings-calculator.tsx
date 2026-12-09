"use client"

import { ArrowUpRight } from "lucide-react"
import Link from "next/link"
import { useId, useState } from "react"

import { SectionHeader } from "@/components/sections/section-header"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

/** Currencies with a sensible default hourly cost for office work in that market. */
const currencies = {
  INR: { locale: "en-IN", rate: 500, max: 5000, step: 50 },
  USD: { locale: "en-US", rate: 30, max: 200, step: 1 },
  AED: { locale: "en-AE", rate: 90, max: 600, step: 5 },
  GBP: { locale: "en-GB", rate: 25, max: 150, step: 1 },
  EUR: { locale: "de-DE", rate: 28, max: 150, step: 1 },
} as const
type Currency = keyof typeof currencies

const WEEKS = 48
const FTE_HOURS = 40 * WEEKS

function money(value: number, currency: Currency) {
  return new Intl.NumberFormat(currencies[currency].locale, {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(Math.round(value))
}
const num = (v: number) => new Intl.NumberFormat("en-IN").format(Math.round(v))

function Slider({
  label,
  value,
  display,
  min,
  max,
  step = 1,
  onChange,
}: {
  label: string
  value: number
  display: string
  min: number
  max: number
  step?: number
  onChange: (v: number) => void
}) {
  const id = useId()
  const pct = ((value - min) / (max - min)) * 100
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-sm font-semibold">
          {label}
        </label>
        <output htmlFor={id} className="shrink-0 text-lg font-bold whitespace-nowrap tabular-nums">
          {display}
        </output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ "--pct": `${pct}%` } as React.CSSProperties}
        className="savings-range mt-3 w-full"
      />
    </div>
  )
}

/** "How much time could automation give back?" — an interactive, honest estimate. */
export function SavingsCalculator() {
  const [currency, setCurrency] = useState<Currency>("INR")
  const [people, setPeople] = useState(10)
  const [hours, setHours] = useState(8)
  const [rate, setRate] = useState<number>(currencies.INR.rate)
  const [share, setShare] = useState(40)

  const manual = people * hours * WEEKS
  const saved = (manual * share) / 100
  const value = saved * rate
  const fte = saved / FTE_HOURS
  const c = currencies[currency]

  const pickCurrency = (next: Currency) => {
    setCurrency(next)
    setRate(currencies[next].rate)
  }

  return (
    <section aria-labelledby="savings-title" className="py-20 md:py-28">
      <div className="container-page">
        <SectionHeader
          id="savings-title"
          eyebrow="Savings estimate"
          title={
            <>
              How much time could automation <em>give back?</em>
            </>
          }
          intro="Move the sliders to match your team. The estimate updates instantly, and every assumption is yours to change."
        />

        <div className="mt-12 grid overflow-hidden rounded-[2rem] border bg-surface shadow-card lg:grid-cols-[1.1fr_1fr]">
          {/* Inputs */}
          <div className="space-y-7 p-6 md:p-10">
            <Slider
              label="People doing repetitive work"
              value={people}
              display={String(people)}
              min={1}
              max={100}
              onChange={setPeople}
            />
            <Slider
              label="Hours each spends on manual tasks, per week"
              value={hours}
              display={`${hours} h`}
              min={1}
              max={40}
              onChange={setHours}
            />
            <div>
              <Slider
                label="Average cost per hour"
                value={rate}
                display={money(rate, currency)}
                min={c.step}
                max={c.max}
                step={c.step}
                onChange={setRate}
              />
              <div role="group" aria-label="Currency" className="mt-3 flex flex-wrap gap-1.5">
                {(Object.keys(currencies) as Currency[]).map((code) => (
                  <button
                    key={code}
                    type="button"
                    aria-pressed={code === currency}
                    onClick={() => pickCurrency(code)}
                    className={cn(
                      "rounded-full border px-3 py-1 text-xs font-bold transition-colors",
                      code === currency
                        ? "border-transparent bg-[var(--ink)] text-white"
                        : "text-muted-foreground hover:bg-sunken",
                    )}
                  >
                    {code}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <Slider
                label="Share of that work that could be automated"
                value={share}
                display={`${share}%`}
                min={10}
                max={80}
                step={5}
                onChange={setShare}
              />
              <p className="mt-2 text-xs text-muted-foreground">
                An assumption. We confirm the real figure by mapping your processes on a free call.
              </p>
            </div>
          </div>

          {/* Results */}
          <div className="theme-ink relative isolate flex flex-col p-6 md:p-10">
            <div className="pointer-events-none absolute -top-24 -right-24 -z-10 size-72 rounded-full bg-[var(--g2)]/30 blur-3xl" />
            <p className="text-xs font-bold tracking-wider text-accent-text uppercase">
              Your estimate · per year
            </p>
            <dl aria-live="polite" className="mt-6 space-y-6">
              <div>
                <dt className="text-sm text-muted-foreground">Hours back for your team</dt>
                <dd className="mt-1 text-5xl font-extrabold tracking-[-0.04em] tabular-nums md:text-6xl">
                  {num(saved)}
                </dd>
                <dd className="mt-1 text-xs text-muted-foreground">
                  of {num(manual)} manual hours ({people} × {hours} h × {WEEKS} weeks)
                </dd>
              </div>
              <div className="grid grid-cols-2 gap-4 border-t pt-6">
                <div>
                  <dt className="text-sm text-muted-foreground">Estimated value</dt>
                  <dd className="mt-1 text-2xl font-bold tabular-nums md:text-3xl">
                    {money(value, currency)}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm text-muted-foreground">Equivalent to</dt>
                  <dd className="mt-1 text-2xl font-bold tabular-nums md:text-3xl">
                    {fte.toFixed(1)} FTE
                  </dd>
                </div>
              </div>
            </dl>
            <p className="mt-6 text-xs text-muted-foreground">
              An illustration based only on your inputs, not a quote or a guarantee.
            </p>
            <div className="mt-auto pt-8">
              <Link
                href="/contact"
                className={buttonVariants({
                  size: "lg",
                  className: "w-full justify-center sm:w-auto",
                })}
              >
                Validate it on a free call <ArrowUpRight aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
