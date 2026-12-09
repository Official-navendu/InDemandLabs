import { Check, MessageSquareQuote } from "lucide-react"

import { SectionHeader } from "@/components/sections/section-header"
import { cn } from "@/lib/utils"

/* ── Small illustrative visuals (decorative) ─────────────────────── */

function PhasesVisual() {
  const phases = [
    ["Phase 1", "Fixed price"],
    ["Phase 2", "If it pays back"],
    ["Phase 3", "Scale up"],
  ]
  return (
    <div aria-hidden className="grid grid-cols-3 items-end gap-2">
      {phases.map(([p, d], i) => (
        <div
          key={p}
          style={{ height: `${4 + i * 1.6}rem` }}
          className={cn(
            "flex flex-col justify-end rounded-xl p-2.5 text-[0.7rem]",
            i === 0
              ? "bg-brand-gradient text-white shadow-[0_14px_28px_-14px_rgb(var(--glow)/0.9)]"
              : "border border-dashed border-[var(--border-strong)] text-muted-foreground",
          )}
        >
          <span className="font-bold">{p}</span>
          <span className={i === 0 ? "text-white/85" : ""}>{d}</span>
        </div>
      ))}
    </div>
  )
}

function HandledVisual() {
  return (
    <ul aria-hidden className="flex flex-wrap gap-2">
      {["Design", "Build", "Hosting", "Security", "Support", "Training"].map((t) => (
        <li
          key={t}
          className="flex items-center gap-1.5 rounded-full bg-surface px-3 py-1.5 text-xs font-semibold shadow-card"
        >
          <Check className="size-3.5 text-[#16a34a]" strokeWidth={3} />
          {t}
        </li>
      ))}
    </ul>
  )
}

function ConnectVisual() {
  const tools = ["Tally", "Zoho CRM", "Excel", "Shopify", "WhatsApp", "Gmail"]
  return (
    <div aria-hidden className="relative flex items-center justify-center">
      <ul className="grid w-full grid-cols-3 gap-2 text-center text-[0.7rem] font-semibold">
        {tools.map((t, i) => (
          <li
            key={t}
            className={cn(
              "rounded-lg bg-surface px-2 py-1.5 shadow-card",
              i === 1 && "mb-7",
              i === 4 && "mt-7",
            )}
          >
            {t}
          </li>
        ))}
      </ul>
      <span className="bg-brand-gradient absolute grid size-10 place-items-center rounded-xl text-xs font-extrabold text-white shadow-[0_12px_26px_-10px_rgb(var(--glow)/0.9)]">
        IDL
      </span>
    </div>
  )
}

function StartVisual() {
  const rows = [
    ["Invoice entry", 86, true],
    ["Customer replies", 64, false],
    ["Weekly reporting", 42, false],
  ] as const
  return (
    <div aria-hidden className="space-y-2.5">
      <p className="text-[0.65rem] font-bold tracking-wider text-muted-foreground uppercase">
        Where you save the most first
      </p>
      {rows.map(([label, w, top]) => (
        <div key={label} className="flex items-center gap-3 text-xs">
          <span className={cn("w-28 shrink-0", top && "font-bold")}>{label}</span>
          <span className="h-2 flex-1 overflow-hidden rounded-full bg-[var(--tint-2)]">
            <span
              style={{ width: `${w}%` }}
              className={cn(
                "block h-full rounded-full",
                top ? "bg-brand-gradient" : "bg-[var(--lilac)]",
              )}
            />
          </span>
          {top && (
            <span className="rounded-full bg-signal-soft px-2 py-0.5 text-[0.6rem] font-bold text-accent-text">
              Start here
            </span>
          )}
        </div>
      ))}
    </div>
  )
}

const worries = [
  {
    worry: "Custom software is too expensive for us.",
    answer: "Start small, at a fixed price.",
    detail:
      "We scope one problem, quote it upfront and deliver it in weeks. When it pays back, we take the next step together.",
    visual: PhasesVisual,
  },
  {
    worry: "We don't have a tech team.",
    answer: "You don't need one.",
    detail:
      "We handle design, build, hosting and support, explain every decision in plain language and train your people to use it.",
    visual: HandledVisual,
  },
  {
    worry: "We'd have to replace all our tools.",
    answer: "We build around what you use.",
    detail:
      "Keep your accounting, CRM, spreadsheets or store. We connect them and add only what's missing.",
    visual: ConnectVisual,
  },
  {
    worry: "We don't know where to start.",
    answer: "We'll show you first.",
    detail:
      "A free consultation maps where software or AI will save you the most time and money, before you spend anything.",
    visual: StartVisual,
  },
]

/** The four objections we hear most, each with a plain answer. */
export function Worries() {
  return (
    <section aria-labelledby="worries-title" className="py-20 md:py-28">
      <div className="container-page">
        <SectionHeader
          id="worries-title"
          eyebrow="Common worries"
          title={
            <>
              The usual worries, <em>answered</em>.
            </>
          }
          intro="Most businesses we meet have one of these four concerns before they start. Here's how we handle each one."
        />
        <ul className="mt-14 grid gap-5 md:grid-cols-2">
          {worries.map(({ worry, answer, detail, visual: Visual }, i) => (
            <li
              key={worry}
              className="reveal flex flex-col rounded-[1.75rem] border bg-surface p-6 shadow-card md:p-8"
            >
              <div className="flex min-h-36 items-center rounded-[1.25rem] bg-sunken p-5">
                <div className="w-full">
                  <Visual />
                </div>
              </div>
              <p className="mt-6 flex items-start gap-2 text-sm text-muted-foreground italic">
                <MessageSquareQuote
                  aria-hidden
                  className="mt-0.5 size-4 shrink-0 text-accent-text not-italic"
                />
                &ldquo;{worry}&rdquo;
              </p>
              <h3 className="mt-2 text-2xl font-bold">
                <span className="sr-only">Our answer: </span>
                {answer}
              </h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{detail}</p>
              <span aria-hidden className="mt-auto pt-5 text-xs font-bold text-accent-text">
                0{i + 1}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
