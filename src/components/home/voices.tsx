import { SectionHeader } from "@/components/sections/section-header"
import { testimonials } from "@/data/proof"
import { visible } from "@/lib/samples"

import { VoicesSlider } from "./voices-slider"

/** Testimonials as floating glass cards in an auto-advancing loop. Hidden until there's at least one visible quote. */
export function Voices() {
  const items = visible(testimonials)
  if (items.length === 0) return null

  return (
    <section aria-labelledby="testimonials-title" className="py-20 md:py-28">
      <div className="container-page">
        <SectionHeader id="testimonials-title" eyebrow="Client voices" title="In their words." />
        <VoicesSlider items={items} />
      </div>
    </section>
  )
}
