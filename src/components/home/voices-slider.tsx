"use client"

import { Quote } from "lucide-react"
import Link from "next/link"
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react"

import type { Testimonial } from "@/data/proof"
import { cn } from "@/lib/utils"

const AUTOPLAY_MS = 5500
const GAP_PX = 20 // matches the original gap-5 grid

const initials = (s: string) =>
  s
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")

function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const update = () => setMatches(mq.matches)
    update()
    mq.addEventListener("change", update)
    return () => mq.removeEventListener("change", update)
  }, [query])
  return matches
}

/**
 * Auto-advancing, infinitely looping testimonial slider. The first `perView` cards are
 * cloned onto the end of the track; after sliding onto the clones the track snaps back
 * to the real start with the transition disabled, so the loop never shows a jump.
 * Pauses on hover, focus, touch and hidden tabs; no autoplay for reduced-motion users.
 */
export function VoicesSlider({ items }: { items: Testimonial[] }) {
  const isDesktop = useMediaQuery("(min-width: 768px)")
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)")
  const perView = isDesktop ? Math.min(3, items.length) : 1
  const count = items.length
  // Even when every card fits on screen, a loop of 2+ cards can still advance by one
  const canSlide = count > 1

  const [index, setIndex] = useState(0)
  const [animate, setAnimate] = useState(true)
  const [paused, setPaused] = useState(false)
  const pointerStart = useRef<number | null>(null)

  const slides = canSlide ? [...items, ...items.slice(0, perView)] : items

  // Re-centre (without animating) when the layout changes between 1 and 3 cards per view
  const [layout, setLayout] = useState(perView)
  if (layout !== perView) {
    setLayout(perView)
    setAnimate(false)
    setIndex(0)
  }

  // Re-enable the transition on the frame after an instant jump
  useEffect(() => {
    if (animate) return
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setAnimate(true)))
    return () => cancelAnimationFrame(id)
  }, [animate])

  const next = useCallback(() => {
    if (!canSlide) return
    setAnimate(true)
    setIndex((i) => Math.min(i + 1, count))
  }, [canSlide, count])

  const prev = useCallback(() => {
    if (!canSlide) return
    if (index > 0) {
      setAnimate(true)
      setIndex(index - 1)
      return
    }
    // At the real start: jump (unanimated) to the identical clone position, then slide back
    setAnimate(false)
    setIndex(count)
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        setAnimate(true)
        setIndex(count - 1)
      }),
    )
  }, [canSlide, count, index])

  const goTo = (i: number) => {
    setAnimate(true)
    setIndex(i)
  }

  // Autoplay
  useEffect(() => {
    if (!canSlide || paused || reducedMotion) return
    const id = window.setInterval(() => {
      if (!document.hidden) next()
    }, AUTOPLAY_MS)
    return () => window.clearInterval(id)
  }, [canSlide, paused, reducedMotion, next, index])

  // After landing on the clones, snap back to the real first slide
  const onTransitionEnd = (e: React.TransitionEvent) => {
    if (e.target !== e.currentTarget || e.propertyName !== "transform") return
    if (index >= count) {
      setAnimate(false)
      setIndex(index - count)
    }
  }

  const active = index % count
  const step = `calc((100% + ${GAP_PX}px) / ${perView})`
  const trackStyle: CSSProperties = {
    gap: GAP_PX,
    transform: `translate3d(calc(${step} * ${-index}), 0, 0)`,
    transition:
      animate && !reducedMotion ? "transform 700ms cubic-bezier(0.22, 1, 0.36, 1)" : "none",
  }

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Client testimonials"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setPaused(false)
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") next()
        if (e.key === "ArrowLeft") prev()
      }}
      className="mt-14"
    >
      {/* Horizontal clip only, so the raised middle card and shadows aren't cut off */}
      <div
        className="overflow-x-clip pb-2 md:pb-10"
        onPointerDown={(e) => {
          pointerStart.current = e.clientX
          setPaused(true)
        }}
        onPointerUp={(e) => {
          if (pointerStart.current !== null) {
            const dx = e.clientX - pointerStart.current
            if (dx < -40) next()
            else if (dx > 40) prev()
          }
          pointerStart.current = null
          if (e.pointerType !== "mouse") setPaused(false)
        }}
        onPointerCancel={() => {
          pointerStart.current = null
          setPaused(false)
        }}
      >
        <div className="flex touch-pan-y" style={trackStyle} onTransitionEnd={onTransitionEnd}>
          {slides.map((t, i) => {
            const slot = i - index // position within the visible window
            const isVisible = slot >= 0 && slot < perView
            return (
              <figure
                key={`${t.company}-${i}`}
                role="group"
                aria-roledescription="slide"
                aria-label={`${(i % count) + 1} of ${count}`}
                aria-hidden={!isVisible || undefined}
                inert={!isVisible}
                style={{ flex: `0 0 calc((100% - ${GAP_PX * (perView - 1)}px) / ${perView})` }}
                className={cn(
                  "group/card reveal relative flex flex-col rounded-[1.75rem] border border-border bg-surface p-7 shadow-[0_24px_60px_-40px_rgb(10_38_32/0.2)] transition-[background-color,border-color,box-shadow,translate] duration-300 ease-out",
                  // Hovered (or keyboard-focused) card turns deep emerald and lifts slightly
                  "hover:-translate-y-1 hover:border-[#1C4A3D] hover:bg-[#0A2620] hover:shadow-[0_32px_70px_-36px_rgb(10_38_32/0.7)] has-[:focus-visible]:-translate-y-1 has-[:focus-visible]:border-[#1C4A3D] has-[:focus-visible]:bg-[#0A2620]",
                  perView === 3 &&
                    slot === 1 &&
                    "md:translate-y-8 md:hover:translate-y-7 md:has-[:focus-visible]:translate-y-7",
                )}
              >
                <Quote
                  aria-hidden
                  className="size-8 fill-[#E6F1EA] text-[#0F6B52] transition-colors duration-300 group-hover/card:fill-[#F0C75E]/15 group-hover/card:text-[#F0C75E] group-has-[:focus-visible]/card:fill-[#F0C75E]/15 group-has-[:focus-visible]/card:text-[#F0C75E]"
                />
                <blockquote className="mt-5 text-base leading-[1.65] transition-colors duration-300 group-hover/card:text-[#F7F5EE] group-has-[:focus-visible]/card:text-[#F7F5EE]">
                  {t.quote}
                </blockquote>
                <figcaption className="mt-auto flex items-center gap-3 pt-7">
                  <span className="bg-brand-gradient grid size-11 shrink-0 place-items-center rounded-full text-sm font-bold text-white">
                    {initials(t.company)}
                  </span>
                  <span className="min-w-0 text-sm">
                    <span className="block font-bold transition-colors duration-300 group-hover/card:text-[#F7F5EE] group-has-[:focus-visible]/card:text-[#F7F5EE]">
                      {t.name}
                    </span>
                    <span className="block text-muted-foreground transition-colors duration-300 group-hover/card:text-[#B4C4BC] group-has-[:focus-visible]/card:text-[#B4C4BC]">
                      {t.role}, {t.company}
                    </span>
                  </span>
                  {t.sample && (
                    <span className="ml-auto rounded-full border px-2 py-0.5 font-mono text-[0.7rem] text-muted-foreground uppercase transition-colors duration-300 group-hover/card:border-[#2A5E4E] group-hover/card:text-[#B4C4BC] group-has-[:focus-visible]/card:border-[#2A5E4E] group-has-[:focus-visible]/card:text-[#B4C4BC]">
                      Sample
                    </span>
                  )}
                </figcaption>
                {t.caseStudy && (
                  <Link
                    href={`/work/${t.caseStudy}`}
                    className="mt-4 text-sm font-semibold text-accent-text transition-colors duration-300 group-hover/card:text-[#F0C75E] group-has-[:focus-visible]/card:text-[#F0C75E] hover:underline"
                  >
                    Read the case study →
                  </Link>
                )}
              </figure>
            )
          })}
        </div>
      </div>

      {canSlide && (
        <div className="mt-6 flex justify-center gap-2">
          {items.map((t, i) => (
            <button
              key={`${t.company}-dot`}
              type="button"
              aria-label={`Show testimonial ${i + 1} of ${count}`}
              aria-current={i === active || undefined}
              onClick={() => goTo(i)}
              className="grid h-6 place-items-center px-0.5"
            >
              <span
                className={cn(
                  "block h-1.5 rounded-full transition-all duration-500",
                  i === active ? "w-6 bg-[#0F6B52]" : "w-1.5 bg-[#CFC8B5] hover:bg-[#0F6B52]/60",
                )}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
