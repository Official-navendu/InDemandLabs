"use client"

import { useId, useState } from "react"

import type { FaqItem } from "@/components/sections/faq"
import { cn } from "@/lib/utils"

/**
 * Single-open accordion with a smooth height transition (grid 0fr → 1fr), a plus that
 * folds into a minus, and proper button/region semantics for keyboard and screen readers.
 */
export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const uid = useId()
  const [open, setOpen] = useState<number | null>(0)

  return (
    <div className="border-t border-[#E7E2D4]">
      {items.map((item, i) => {
        const isOpen = open === i
        const buttonId = `${uid}-q${i}`
        const panelId = `${uid}-a${i}`
        return (
          <div key={item.q} className="border-b border-[#E7E2D4]">
            <h3 className="m-0">
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group flex w-full items-start justify-between gap-6 rounded-md py-5 text-left transition-colors duration-200 hover:text-[#0F6B52] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6B52] md:py-6"
              >
                <span
                  className={cn(
                    "font-display text-[1.0625rem] leading-snug font-bold md:text-[1.1875rem]",
                    isOpen ? "text-[#0A2620]" : "text-[#0A2620]/90 group-hover:text-[#0F6B52]",
                  )}
                >
                  {item.q}
                </span>
                <span
                  aria-hidden
                  className={cn(
                    "relative mt-0.5 grid size-7 shrink-0 place-items-center rounded-full border transition-colors duration-300",
                    isOpen
                      ? "border-[#0F6B52] bg-[#0F6B52] text-white"
                      : "border-[#DCD5C3] text-[#0F6B52] group-hover:border-[#0F6B52]",
                  )}
                >
                  {/* horizontal bar */}
                  <span className="absolute h-[1.5px] w-3 rounded-full bg-current" />
                  {/* vertical bar folds flat to turn the plus into a minus */}
                  <span
                    className={cn(
                      "absolute h-3 w-[1.5px] rounded-full bg-current transition-transform duration-300",
                      isOpen && "scale-y-0",
                    )}
                  />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              inert={!isOpen}
              className={cn(
                "grid transition-[grid-template-rows,opacity] duration-300 ease-out",
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
              )}
            >
              <div className="overflow-hidden">
                <p className="max-w-2xl pr-12 pb-6 text-[0.9375rem] leading-relaxed text-[#4F5D57] md:text-base">
                  {item.a}
                </p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
