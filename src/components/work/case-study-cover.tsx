import { ViewTransition } from "react"

import { industries } from "@/data/industries"
import type { CaseStudy } from "@/lib/content"
import { cn } from "@/lib/utils"

import { ProductMockup } from "./product-mockup"

/**
 * Case-study cover: an illustrative product mockup rising from the bottom of an ink
 * panel, with the project's headline metric. Swap the mockup for a real screenshot
 * (next/image) once you have client-approved visuals.
 */
export function CaseStudyCover({
  study,
  size = "md",
  className,
}: {
  study: CaseStudy
  size?: "md" | "lg"
  className?: string
}) {
  const industry = industries.find((i) => i.slug === study.industry)?.name
  const lead = study.metrics[0]
  const lg = size === "lg"

  return (
    // Same name on the list and the detail page, so the cover morphs between them
    <ViewTransition name={`cover-${study.slug}`} share="morph" default="none">
      <div
        className={cn(
          "theme-ink relative isolate overflow-hidden rounded-lg",
          lg ? "aspect-[4/3] sm:aspect-[16/10]" : "aspect-[4/3]",
          className,
        )}
      >
        {/* Soft glow + grid for depth */}
        <div className="bg-grid pointer-events-none absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black,transparent_80%)] opacity-25" />
        <div className="pointer-events-none absolute -right-24 -bottom-24 -z-10 size-80 rounded-full bg-[var(--g2)]/20 blur-3xl" />

        <div
          className={cn(
            "relative z-20 flex items-start justify-between gap-4",
            lg ? "p-6 md:p-8" : "p-5",
          )}
        >
          <span className="font-mono text-xs text-muted-foreground">
            {industry} · {study.year}
          </span>
          {study.sample && (
            <span className="rounded-full bg-signal px-2.5 py-0.5 font-mono text-[0.7rem] tracking-wide text-white uppercase">
              Sample
            </span>
          )}
        </div>

        {lead && (
          <div
            className={cn(
              "absolute z-10",
              lg ? "top-20 left-6 md:top-24 md:left-8" : "top-14 left-5",
            )}
          >
            <p
              className={cn(
                "font-display leading-none text-accent-text",
                lg ? "text-5xl md:text-7xl" : "text-4xl",
              )}
            >
              {lead.value}
            </p>
            <p className="mt-2 hidden max-w-[12rem] text-xs text-muted-foreground sm:block">
              {lead.label}
            </p>
          </div>
        )}

        <ProductMockup
          variant={study.cover}
          className={cn(
            // Anchored from the top and cropped by the panel at the bottom, like a product shot
            "absolute transition-transform duration-500 ease-out-expo group-hover:-translate-y-2",
            lg ? "top-[15%]" : "top-[22%]",
            lg ? "right-6 left-[38%] md:right-10" : "right-5 left-[34%]",
            study.cover === "mobile" && (lg ? "left-[42%]" : "left-[40%]"),
          )}
        />
      </div>
    </ViewTransition>
  )
}
