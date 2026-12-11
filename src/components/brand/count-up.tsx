"use client"

import { useEffect, useLayoutEffect, useRef, useState } from "react"

// useLayoutEffect warns on the server; fall back to useEffect there.
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect

/**
 * Counts the number inside `value` up from 0 when it scrolls into view ("10 days",
 * "< 24h", "100%"). Values without a number ("Free") are shown as they are. The final
 * value is rendered on the server, so search engines, screen readers and reduced-motion
 * visitors always get the real figure.
 */
export function CountUp({ value, duration = 1400 }: { value: string; duration?: number }) {
  const match = value.match(/^(\D*)(\d[\d,]*)(.*)$/)
  const target = match ? Number(match[2].replace(/,/g, "")) : 0
  const ref = useRef<HTMLSpanElement>(null)
  const [shown, setShown] = useState<number | null>(null)

  useIsoLayoutEffect(() => {
    const el = ref.current
    if (!match || !el) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    // Already on screen at load: leave the final value in place
    const r = el.getBoundingClientRect()
    if (r.top < window.innerHeight && r.bottom > 0) return

    setShown(0)
    let raf = 0
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        io.disconnect()
        const start = performance.now()
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration)
          const eased = 1 - Math.pow(1 - t, 3)
          setShown(Math.round(target * eased))
          if (t < 1) raf = requestAnimationFrame(tick)
          else setShown(null)
        }
        raf = requestAnimationFrame(tick)
      },
      { threshold: 0.6 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [value])

  if (!match) return <span ref={ref}>{value}</span>
  return (
    <span ref={ref} className="tabular-nums">
      {/* Screen readers read the final value once, not every frame */}
      <span className="sr-only">{value}</span>
      <span aria-hidden>
        {shown === null ? value : `${match[1]}${shown.toLocaleString("en-IN")}${match[3]}`}
      </span>
    </span>
  )
}
