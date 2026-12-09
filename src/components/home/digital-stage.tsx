"use client"

import { ArrowRight, ArrowUpRight } from "lucide-react"
import Link from "next/link"
import { useRef, useState } from "react"

import { SectionHeader } from "@/components/sections/section-header"
import { cn } from "@/lib/utils"

const stages = [
  {
    name: "Paper and spreadsheets",
    today: "Work lives in Excel, WhatsApp groups and notebooks.",
    next: "Move one core process, such as orders, bookings or invoices, into a simple web app your team can share.",
  },
  {
    name: "Basic tools",
    today: "You use a few apps, like accounts or a CRM, but they don't talk to each other.",
    next: "Connect your tools so information is entered once and flows everywhere it's needed.",
  },
  {
    name: "Connected systems",
    today: "Your core tools share data, but people still do the repetitive steps by hand.",
    next: "Automate the repetitive steps: approvals, reminders, follow-ups and reports.",
  },
  {
    name: "Automated operations",
    today: "Routine work runs on its own and your team handles the exceptions.",
    next: "Add AI that reads documents, answers customers and forecasts demand.",
  },
  {
    name: "AI-powered business",
    today: "AI agents and predictions support everyday decisions.",
    next: "Scale it: new products, new markets and continuous improvement, measured every month.",
  },
]

/** Where most growing businesses are today (shown as a marker). */
const TYPICAL = 1

/** "Where is your business today?" — pick a stage, see the next step. */
export function DigitalStage() {
  const [picked, setPicked] = useState(TYPICAL)
  const buttons = useRef<(HTMLButtonElement | null)[]>([])
  const move = (to: number) => {
    const n = Math.max(0, Math.min(to, stages.length - 1))
    setPicked(n)
    buttons.current[n]?.focus()
  }
  const stage = stages[picked]
  const nextStage = stages[Math.min(picked + 1, stages.length - 1)]

  return (
    <section aria-labelledby="stage-title" className="py-20 md:py-28">
      <div className="container-page">
        <SectionHeader
          id="stage-title"
          eyebrow="Where are you today?"
          title={
            <>
              Every business is somewhere on <em>this line</em>.
            </>
          }
          intro="Pick the stage that sounds most like you. We'll show the step that usually makes the biggest difference next."
        />

        <div className="mx-auto mt-14 max-w-5xl rounded-[2rem] border bg-surface p-6 md:p-10">
          <div
            role="radiogroup"
            aria-label="Your current stage"
            className="grid grid-cols-5 gap-1.5 md:gap-2"
          >
            {stages.map((s, i) => {
              const on = i === picked
              return (
                <button
                  key={s.name}
                  ref={(el) => {
                    buttons.current[i] = el
                  }}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  onClick={() => setPicked(i)}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
                      e.preventDefault()
                      move(i + 1)
                    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
                      e.preventDefault()
                      move(i - 1)
                    }
                  }}
                  tabIndex={on ? 0 : -1}
                  className="group relative flex flex-col gap-3 text-left focus-visible:outline-offset-4"
                >
                  {i === TYPICAL && (
                    <span className="absolute -top-8 left-0 hidden rounded-full bg-[var(--ink)] px-2.5 py-1 text-[0.65rem] font-bold whitespace-nowrap text-white md:inline">
                      Most growing businesses
                    </span>
                  )}
                  <span
                    className={cn(
                      "h-2 rounded-full transition-colors duration-300",
                      i <= picked
                        ? "bg-brand-gradient"
                        : "bg-[var(--tint-2)] group-hover:bg-[var(--tint-3)]",
                    )}
                  />
                  <span
                    className={cn(
                      "text-xs font-bold md:text-[0.65rem]",
                      on ? "text-accent-text" : "text-muted-foreground",
                    )}
                  >
                    0{i + 1}
                  </span>
                  {/* Names fit from md up; below that only the number shows (the name
                      appears in the card underneath, and screen readers hear it here) */}
                  <span
                    className={cn(
                      "sr-only -mt-2 text-sm leading-snug font-semibold md:not-sr-only",
                      on ? "text-accent-text" : "text-foreground",
                    )}
                  >
                    {s.name}
                  </span>
                </button>
              )
            })}
          </div>

          <div
            aria-live="polite"
            className="mt-10 grid gap-4 md:grid-cols-[1fr_auto_1fr] md:items-stretch"
          >
            <div className="rounded-[1.5rem] bg-sunken p-6">
              <p className="text-xs font-bold tracking-wider text-muted-foreground uppercase">
                Today · {stage.name}
              </p>
              <p className="mt-3 text-lg leading-snug">{stage.today}</p>
            </div>
            <span aria-hidden className="hidden place-items-center text-accent-text md:grid">
              <ArrowRight className="size-6" />
            </span>
            <div className="theme-ink rounded-[1.5rem] p-6">
              <p className="text-xs font-bold tracking-wider text-accent-text uppercase">
                {picked === stages.length - 1 ? "Keep going" : `Next step · ${nextStage.name}`}
              </p>
              <p className="mt-3 text-lg leading-snug">{stage.next}</p>
              <Link
                href="/contact"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-accent-text hover:underline"
              >
                Plan it on a free call <ArrowUpRight aria-hidden className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
