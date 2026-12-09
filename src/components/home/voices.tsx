import { Quote } from "lucide-react"
import Link from "next/link"

import { SectionHeader } from "@/components/sections/section-header"
import { testimonials } from "@/data/proof"
import { visible } from "@/lib/samples"
import { cn } from "@/lib/utils"

const initials = (s: string) =>
  s
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")

/** Testimonials as floating glass cards. Hidden until there's at least one visible quote. */
export function Voices() {
  const items = visible(testimonials)
  if (items.length === 0) return null

  return (
    <section aria-labelledby="testimonials-title" className="py-20 md:py-28">
      <div className="container-page">
        <SectionHeader id="testimonials-title" eyebrow="Client voices" title="In their words." />
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {items.map((t, i) => (
            <figure
              key={t.company}
              className={cn(
                "reveal relative flex flex-col rounded-[1.75rem] border border-border bg-surface p-7 shadow-[0_24px_60px_-40px_rgb(10_38_32/0.2)] transition-colors hover:border-[var(--signal)]",
                i === 1 && "md:translate-y-8",
              )}
            >
              <Quote aria-hidden className="size-8 fill-[#E6F1EA] text-[#0F6B52]" />
              <blockquote className="mt-5 text-base leading-[1.65]">{t.quote}</blockquote>
              <figcaption className="mt-auto flex items-center gap-3 pt-7">
                <span className="bg-brand-gradient grid size-11 shrink-0 place-items-center rounded-full text-sm font-bold text-white">
                  {initials(t.company)}
                </span>
                <span className="min-w-0 text-sm">
                  <span className="block font-bold">{t.name}</span>
                  <span className="block text-muted-foreground">
                    {t.role}, {t.company}
                  </span>
                </span>
                {t.sample && (
                  <span className="ml-auto rounded-full border px-2 py-0.5 font-mono text-[0.7rem] text-muted-foreground uppercase">
                    Sample
                  </span>
                )}
              </figcaption>
              {t.caseStudy && (
                <Link
                  href={`/work/${t.caseStudy}`}
                  className="mt-4 text-sm font-semibold text-accent-text hover:underline"
                >
                  Read the case study →
                </Link>
              )}
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
