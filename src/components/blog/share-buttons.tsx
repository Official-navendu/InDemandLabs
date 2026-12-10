"use client"

import { Check, Link2 } from "lucide-react"
import { useEffect, useRef, useState } from "react"

import { cn } from "@/lib/utils"

/* Brand glyphs (lucide has no brand icons). 24×24, currentColor. */
const icons = {
  whatsapp: (
    <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.79-1.31l-.34-.2-3.56.93.95-3.47-.22-.36a9.38 9.38 0 0 1-1.44-5.01c0-5.19 4.23-9.42 9.43-9.42 2.52 0 4.88.98 6.66 2.76a9.36 9.36 0 0 1 2.76 6.67c0 5.2-4.23 9.42-9.43 9.42m8.02-17.44A11.26 11.26 0 0 0 12.05.75C5.8.75.72 5.83.72 12.08c0 2 .52 3.95 1.52 5.66L.63 23.25l5.65-1.48a11.3 11.3 0 0 0 5.77 1.47c6.25 0 11.33-5.08 11.33-11.33 0-3.03-1.18-5.87-3.32-8.01" />
  ),
  linkedin: (
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28M5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13M7.12 20.45H3.56V9h3.56v11.45M22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0" />
  ),
  facebook: (
    <path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.69.24 2.69.24v2.97h-1.51c-1.5 0-1.96.93-1.96 1.89v2.26h3.33l-.53 3.49h-2.8V24C19.62 23.1 24 18.1 24 12.07" />
  ),
  x: (
    <path d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.41l-5.8-7.58-6.64 7.58H.47l8.6-9.83L0 1.15h7.6l5.24 6.93 6.06-6.93Zm-1.29 19.5h2.04L6.48 3.24H4.3l13.31 17.41Z" />
  ),
}

const button =
  "inline-flex size-10 items-center justify-center rounded-full border border-[#E7E2D4] bg-white text-[#0B4A3A] transition-colors hover:border-[#0F6B52] hover:bg-[#0F6B52] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6B52]"

/**
 * Share links for an article. `url` must be the canonical article URL and `title` the
 * article title — both come from the page, so links are never hard-coded.
 */
export function ShareButtons({
  url,
  title,
  className,
  label = "Share this article",
}: {
  url: string
  title: string
  className?: string
  label?: string
}) {
  const [copied, setCopied] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])

  const u = encodeURIComponent(url)
  const t = encodeURIComponent(title)
  const links = [
    { key: "whatsapp", name: "WhatsApp", href: `https://wa.me/?text=${t}%20${u}` },
    { key: "linkedin", name: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}` },
    { key: "facebook", name: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${u}` },
    { key: "x", name: "X", href: `https://x.com/intent/post?text=${t}&url=${u}` },
  ] as const

  async function copy() {
    try {
      await navigator.clipboard.writeText(url)
    } catch {
      // Fallback for browsers without the async clipboard API (or without permission)
      const input = document.createElement("textarea")
      input.value = url
      input.setAttribute("readonly", "")
      input.style.cssText = "position:fixed;opacity:0"
      document.body.appendChild(input)
      input.select()
      document.execCommand("copy")
      input.remove()
    }
    setCopied(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 2500)
  }

  return (
    <div className={cn("flex flex-wrap items-center gap-3", className)}>
      <p className="text-sm font-semibold text-[#0A2620]">{label}</p>
      <ul className="flex flex-wrap items-center gap-2">
        {links.map((l) => (
          <li key={l.key}>
            <a
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Share on ${l.name} (opens in a new tab)`}
              title={`Share on ${l.name}`}
              className={button}
            >
              <svg viewBox="0 0 24 24" aria-hidden className="size-[1.05rem] fill-current">
                {icons[l.key]}
              </svg>
            </a>
          </li>
        ))}
        <li>
          <button
            type="button"
            onClick={copy}
            aria-label={copied ? "Link copied" : "Copy link to this article"}
            title="Copy link"
            className={cn(button, copied && "border-[#0F6B52] bg-[#0F6B52] text-white")}
          >
            {copied ? <Check aria-hidden className="size-4" /> : <Link2 aria-hidden className="size-4" />}
          </button>
        </li>
      </ul>
      <span role="status" aria-live="polite" className={cn("text-sm font-medium text-[#0F6B52]", !copied && "sr-only")}>
        {copied ? "Link copied" : ""}
      </span>
    </div>
  )
}
