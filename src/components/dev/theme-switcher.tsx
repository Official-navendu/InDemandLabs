"use client"

import { useEffect, useState } from "react"

import { siteTheme, themes, type SiteTheme } from "@/config/theme"
import { cn } from "@/lib/utils"

const KEY = "idl-preview-theme"

const swatch: Record<SiteTheme, string> = {
  violet: "linear-gradient(115deg,#2563eb,#5b4bf5,#9333ea)",
  ember: "linear-gradient(115deg,#7c3aed,#e11d74,#ff6a2b)",
  burgundy: "linear-gradient(115deg,#6b1424,#a51d33,#e0533d)",
  teal: "linear-gradient(115deg,#0a5c45,#0e8a66,#1fb487)",
  emerald: "linear-gradient(115deg,#0b4a3a,#0f6b52,#c9972b)",
}

/** Development-only colour theme preview. Never rendered in production builds. */
export function ThemeSwitcher() {
  const [active, setActive] = useState<SiteTheme>(siteTheme)

  useEffect(() => {
    try {
      const saved = localStorage.getItem(KEY) as SiteTheme | null
      if (saved && themes.includes(saved)) apply(saved)
    } catch {}
  }, [])

  function apply(t: SiteTheme) {
    document.documentElement.dataset.theme = t
    setActive(t)
    try {
      localStorage.setItem(KEY, t)
    } catch {}
  }

  return (
    <div
      role="radiogroup"
      aria-label="Preview colour theme (development only)"
      className="fixed right-4 bottom-4 z-[70] flex items-center gap-1 rounded-full border border-black/10 bg-white/90 p-1 text-xs font-semibold text-neutral-800 shadow-lg backdrop-blur"
    >
      {themes.map((t) => (
        <button
          key={t}
          type="button"
          role="radio"
          aria-checked={active === t}
          onClick={() => apply(t)}
          className={cn(
            "flex items-center gap-1.5 rounded-full px-2.5 py-1.5 capitalize",
            active === t ? "bg-neutral-900 text-white" : "hover:bg-black/5",
          )}
        >
          <span aria-hidden className="size-3 rounded-full" style={{ background: swatch[t] }} />
          {t}
        </button>
      ))}
    </div>
  )
}
