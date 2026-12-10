"use client"

import { useEffect, useState, type ReactNode } from "react"

import { cn } from "@/lib/utils"

/**
 * The sticky header element. Once the page is scrolled it swaps its hairline bottom
 * border for a thin, slowly drifting emerald → gold gradient line (see
 * `.header-gradient-line` in globals.css); back at the top it returns to normal.
 */
export function HeaderShell({ className, children }: { className?: string; children: ReactNode }) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      setScrolled(window.scrollY > 8)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <header
      data-scrolled={scrolled || undefined}
      className={cn(
        "transition-[border-color] duration-500 data-[scrolled]:border-b-transparent",
        className,
      )}
    >
      {children}
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-x-0 -bottom-px h-[1.5px] overflow-hidden opacity-0 transition-opacity duration-500",
          scrolled && "opacity-100",
        )}
      >
        <span className="header-gradient-line" />
      </span>
    </header>
  )
}
