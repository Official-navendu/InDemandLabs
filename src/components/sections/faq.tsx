import { Plus } from "lucide-react"

import { cn } from "@/lib/utils"

export type FaqItem = { q: string; a: string }

/**
 * Accessible FAQ using native <details>/<summary>: keyboard + screen reader
 * support for free, zero client JS. Pair with faqSchema() for JSON-LD.
 */
export function FaqList({ items, className }: { items: FaqItem[]; className?: string }) {
  return (
    <div className={cn("border-t", className)}>
      {items.map((item) => (
        <details key={item.q} className="group border-b">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden">
            <span className="font-display text-lg leading-snug font-bold md:text-[1.25rem]">
              {item.q}
            </span>
            <Plus
              aria-hidden
              className="mt-1 size-5 shrink-0 text-accent-text transition-transform duration-300 group-open:rotate-45"
            />
          </summary>
          <p className="-mt-1 max-w-3xl pb-7 leading-relaxed text-muted-foreground">{item.a}</p>
        </details>
      ))}
    </div>
  )
}
