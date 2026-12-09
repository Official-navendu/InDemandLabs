"use client"

import { Check, Sparkles } from "lucide-react"
import { useId, useState } from "react"

import { cn } from "@/lib/utils"

export type InteractiveTabItem = {
  id: string
  label: string
  headline: string
  description: string
  bullets: readonly string[]
  mockupChrome: string
  mockupStatus: string
  mockupRows: readonly [string, string][]
}

/** Interactive tabbed showcase combining capability details with a live dark-emerald UI mockup. */
export function InteractiveSolutionTabs({
  eyebrow,
  title,
  intro,
  items,
  surface = "ivory",
}: {
  eyebrow: string
  title: string
  intro?: string
  items: readonly InteractiveTabItem[]
  surface?: "ivory" | "sand"
}) {
  const uid = useId()
  const [activeId, setActiveId] = useState(items[0]?.id ?? "")
  const active = items.find((i) => i.id === activeId) ?? items[0]
  if (!active) return null

  return (
    <section
      aria-labelledby={`${uid}-heading`}
      className={cn(
        "border-t border-[#E7E2D4] py-16 md:py-24",
        surface === "sand" ? "bg-[#F3EFE4]" : "bg-[#FAF8F2]",
      )}
    >
      <div className="container-page">
        <div className="max-w-2xl">
          <p className="eyebrow">{eyebrow}</p>
          <h2
            id={`${uid}-heading`}
            className="mt-3 text-[2.1rem] leading-[1.08] font-bold text-[#0A2620] md:text-[2.7rem] lg:text-[3.1rem]"
          >
            {title}
          </h2>
          {intro && (
            <p className="mt-3 text-base leading-relaxed text-[#4F5D57] md:text-lg">{intro}</p>
          )}
        </div>

        {/* Interactive Tab Selector */}
        <div
          role="tablist"
          aria-label={title}
          className="mt-8 flex flex-wrap gap-2 rounded-2xl border border-[#E7E2D4] bg-white p-1.5"
        >
          {items.map((item) => {
            const isSelected = item.id === active.id
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                id={`${uid}-tab-${item.id}`}
                aria-selected={isSelected}
                aria-controls={`${uid}-panel`}
                onClick={() => setActiveId(item.id)}
                className={cn(
                  "cursor-pointer rounded-xl px-4 py-2 text-sm font-semibold transition-all duration-200",
                  isSelected
                    ? "bg-[#0F6B52] text-white shadow-[0_8px_20px_-10px_rgb(15_107_82/0.55)]"
                    : "text-[#4F5D57] hover:bg-[#FAF8F2] hover:text-[#0A2620]",
                )}
              >
                {item.label}
              </button>
            )
          })}
        </div>

        {/* Asymmetric 2-Column Interactive Panel */}
        <div
          id={`${uid}-panel`}
          role="tabpanel"
          aria-labelledby={`${uid}-tab-${active.id}`}
          className="mt-6 grid gap-6 rounded-[1.5rem] border border-[#E7E2D4] bg-white p-6 shadow-[0_20px_50px_-34px_rgb(10_38_32/0.2)] lg:grid-cols-12 lg:items-center lg:p-8"
        >
          <div key={active.id} className="ticker-in lg:col-span-6">
            <h3 className="text-xl font-bold text-[#0A2620] md:text-2xl">{active.headline}</h3>
            <p className="mt-3 text-sm leading-relaxed text-[#4F5D57] md:text-base">
              {active.description}
            </p>
            <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
              {active.bullets.map((b) => (
                <li
                  key={b}
                  className="flex items-start gap-2 rounded-xl border border-[#E7E2D4] bg-[#FAF8F2] px-3 py-2.5 text-xs font-medium text-[#0A2620]"
                >
                  <Check
                    aria-hidden
                    className="mt-0.5 size-3.5 shrink-0 text-[#0F6B52]"
                    strokeWidth={2.5}
                  />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Dark-Emerald Interface Composition */}
          <div
            aria-hidden
            className="relative overflow-hidden rounded-2xl border border-[#1C4A3D] bg-[linear-gradient(155deg,#0A2620_0%,#0F3329_70%,#071C17_100%)] p-5 text-[#F7F5EE] lg:col-span-6"
          >
            <div className="flex items-center justify-between border-b border-[#1C4A3D] pb-3">
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-[#8FE0BF]" />
                <span className="font-mono text-[0.6875rem] text-[#B4C4BC]">
                  {active.mockupChrome}
                </span>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full border border-[#2A5E4E] bg-[#164336] px-2.5 py-0.5 font-mono text-[0.65rem] text-[#F0C75E]">
                <Sparkles className="size-3" />
                {active.mockupStatus}
              </span>
            </div>

            <div className="mt-4 space-y-2.5">
              {active.mockupRows.map(([k, v]) => (
                <div
                  key={k}
                  className="flex items-center justify-between rounded-xl border border-[#1C4A3D] bg-[#071C17]/90 px-3.5 py-2.5 text-xs"
                >
                  <span className="text-[#B4C4BC]">{k}</span>
                  <span className="font-mono font-semibold text-[#8FE0BF]">{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
