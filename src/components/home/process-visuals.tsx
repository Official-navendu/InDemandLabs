import { Check, MousePointer2 } from "lucide-react"

import { cn } from "@/lib/utils"

/* Decorative "product window" contents, one per process step. */

export function ReportVisual() {
  const rows = [
    ["Order intake", 14],
    ["Customer questions", 11],
    ["Invoicing", 9],
    ["Reporting", 4],
  ] as const
  return (
    <div className="space-y-5">
      <div>
        <p className="text-xs text-muted-foreground">Time spent on manual work</p>
        <p className="text-gradient text-5xl font-extrabold tracking-[-0.04em]">
          38 h<span className="text-2xl"> / week</span>
        </p>
      </div>
      <ul className="space-y-3 text-sm">
        {rows.map(([label, h], i) => (
          <li key={label} className="grid grid-cols-[8.5rem_1fr_2.5rem] items-center gap-3">
            <span className={i === 0 ? "font-bold" : ""}>{label}</span>
            <span className="h-2 overflow-hidden rounded-full bg-[var(--tint-2)]">
              <span
                style={{ width: `${(h / 14) * 100}%` }}
                className={cn(
                  "block h-full rounded-full",
                  i === 0 ? "bg-brand-gradient" : "bg-[var(--lilac)]",
                )}
              />
            </span>
            <span className="text-right font-semibold tabular-nums">{h} h</span>
          </li>
        ))}
      </ul>
      <p className="rounded-xl bg-sunken px-4 py-3 text-sm">
        <span className="font-bold">Quick win:</span> automate order intake first, saving about 10
        hours a week.
      </p>
    </div>
  )
}

export function PrototypeVisual() {
  return (
    <div className="flex gap-4">
      <ul className="hidden w-28 shrink-0 space-y-1.5 text-xs text-muted-foreground sm:block">
        <li className="mb-2 font-bold text-foreground">Screens</li>
        {["Sign in", "Dashboard", "Orders", "Settings"].map((s, i) => (
          <li
            key={s}
            className={cn("rounded-md px-2 py-1", i === 1 && "bg-signal-soft text-accent-text")}
          >
            {s}
          </li>
        ))}
      </ul>
      <div className="relative flex-1 rounded-xl bg-sunken p-4">
        <div className="mx-auto w-40 rounded-[1.25rem] border-4 border-[var(--ink)] bg-white p-2.5">
          <div className="mx-auto mb-2 h-1.5 w-8 rounded-full bg-[var(--ink)]" />
          <div className="bg-brand-gradient h-14 rounded-lg" />
          <div className="mt-2 grid grid-cols-2 gap-1.5">
            <div className="h-10 rounded-md bg-[var(--signal-soft)]" />
            <div className="h-10 rounded-md bg-[var(--signal-soft)]" />
          </div>
          <div className="mt-2 h-2 w-3/4 rounded-full bg-[var(--tint)]" />
          <div className="mt-1.5 h-2 w-1/2 rounded-full bg-[var(--tint)]" />
          <div className="mt-3 rounded-md bg-[var(--g2)] py-1.5 text-center text-[0.6rem] font-bold text-white">
            Continue
          </div>
        </div>
        <div className="absolute right-3 bottom-6 flex items-start gap-1">
          <MousePointer2 className="size-4 fill-[var(--g2)] text-[var(--g2)]" />
          <span className="rounded-lg bg-[var(--ink)] px-2.5 py-1.5 text-[0.65rem] font-semibold text-white">
            Looks great, approved ✓
          </span>
        </div>
      </div>
    </div>
  )
}

export function StagingVisual() {
  const cols = [
    ["To do", ["Export to CSV"]],
    ["In progress", ["Payment reminders", "Admin roles"]],
    ["Done", ["Login & SSO", "Orders list", "Invoice PDF"]],
  ] as const
  return (
    <div className="space-y-4">
      <p className="flex items-center justify-between rounded-xl bg-[var(--ink)] px-4 py-2.5 text-xs font-semibold text-white">
        <span>Friday demo · Sprint 4</span>
        <span className="rounded-full bg-white/15 px-2 py-0.5 font-mono">staging.yourapp.com</span>
      </p>
      <div className="grid grid-cols-3 gap-2.5 text-xs">
        {cols.map(([title, items]) => (
          <div key={title} className="rounded-xl bg-sunken p-2.5">
            <p className="mb-2 font-bold text-muted-foreground">{title}</p>
            <ul className="space-y-1.5">
              {items.map((it) => (
                <li
                  key={it}
                  className={cn(
                    "rounded-lg bg-surface px-2 py-1.5 font-medium shadow-[0_1px_2px_rgb(11_16_51/0.06)]",
                    title === "Done" && "text-[#11663f]",
                  )}
                >
                  {title === "Done" && "✓ "}
                  {it}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}

export function LaunchVisual() {
  const checks = [
    "Security scan passed",
    "Performance score 98",
    "Accessibility checked",
    "Backups and monitoring on",
  ]
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <span className="relative flex size-3">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#22c55e] opacity-60 motion-reduce:hidden" />
          <span className="relative inline-flex size-3 rounded-full bg-[#16a34a]" />
        </span>
        <span className="text-2xl font-extrabold">Live in production</span>
      </div>
      <ul className="space-y-2 text-sm">
        {checks.map((c) => (
          <li key={c} className="flex items-center gap-2.5 rounded-xl bg-sunken px-3.5 py-2.5">
            <Check className="size-4 text-[#16a34a]" strokeWidth={3} />
            {c}
          </li>
        ))}
      </ul>
      <p className="text-xs text-muted-foreground">
        Handover: source code, docs and a recorded walkthrough
      </p>
    </div>
  )
}

export function GrowVisual() {
  const kpis = [
    ["Uptime", "99.98%"],
    ["Releases", "6"],
    ["Avg. load", "0.9 s"],
  ]
  return (
    <div className="space-y-4">
      <p className="text-xs font-bold text-muted-foreground">Monthly report · example</p>
      <svg viewBox="0 0 300 90" className="h-28 w-full" preserveAspectRatio="none">
        <defs>
          <linearGradient id="grow-line" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" style={{ stopColor: "var(--g1)" }} />
            <stop offset="1" style={{ stopColor: "var(--g3)" }} />
          </linearGradient>
          <linearGradient id="grow-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" style={{ stopColor: "var(--g2)" }} stopOpacity=".25" />
            <stop offset="1" style={{ stopColor: "var(--g2)" }} stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0 75 C 40 70, 60 62, 100 58 S 160 40, 200 34 S 260 14, 300 8 V 90 H 0 Z"
          fill="url(#grow-fill)"
        />
        <path
          d="M0 75 C 40 70, 60 62, 100 58 S 160 40, 200 34 S 260 14, 300 8"
          fill="none"
          stroke="url(#grow-line)"
          strokeWidth="3"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <dl className="grid grid-cols-3 gap-2.5">
        {kpis.map(([k, v]) => (
          <div key={k} className="rounded-xl bg-sunken p-3">
            <dt className="text-[0.7rem] text-muted-foreground">{k}</dt>
            <dd className="text-lg font-bold">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

export const processVisuals = [
  { label: "discovery-report.pdf", Visual: ReportVisual },
  { label: "prototype · Figma", Visual: PrototypeVisual },
  { label: "staging.yourapp.com", Visual: StagingVisual },
  { label: "deploy · production", Visual: LaunchVisual },
  { label: "monthly-report", Visual: GrowVisual },
]
