"use client"

import Link from "next/link"
import { useEffect, useRef, useState, useSyncExternalStore } from "react"

import { Button } from "@/components/ui/button"
import {
  needsConsent,
  OPEN_SETTINGS,
  readConsent,
  subscribeConsent,
  writeConsent,
  type Consent,
} from "@/lib/analytics"

/**
 * Consent banner for analytics cookies. Equal-weight Accept / Decline (no dark
 * patterns), shown only when GA4 is configured. Reopen via "Cookie settings".
 */
export function CookieBanner() {
  const consent = useSyncExternalStore(subscribeConsent, readConsent, () => "unknown" as const)
  const [reopened, setReopened] = useState(false)
  const headingRef = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    const open = () => {
      setReopened(true)
      requestAnimationFrame(() => headingRef.current?.focus())
    }
    window.addEventListener(OPEN_SETTINGS, open)
    return () => window.removeEventListener(OPEN_SETTINGS, open)
  }, [])

  if (!needsConsent) return null
  const visible = reopened || consent === null
  if (!visible) return null

  const choose = (value: Consent) => {
    writeConsent(value)
    setReopened(false)
    // Turning analytics off after it loaded needs a reload to unload the scripts.
    if (value === "denied" && consent === "granted") window.location.reload()
  }

  return (
    <section
      aria-label="Cookie preferences"
      className="theme-ink fixed inset-x-3 bottom-3 z-50 rounded-lg border border-border p-5 shadow-[0_20px_50px_-15px_rgba(10,38,32,0.5)] sm:right-auto sm:bottom-5 sm:left-5 sm:max-w-sm"
    >
      <p ref={headingRef} tabIndex={-1} className="font-display text-lg outline-none">
        Analytics cookies?
      </p>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        We&apos;d like to use Google Analytics to understand how the site is used. No ads, no
        cross-site tracking. See our{" "}
        <Link
          href="/privacy#analytics-and-cookies"
          className="text-foreground underline underline-offset-4"
        >
          privacy policy
        </Link>
        .
      </p>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <Button variant="secondary" size="sm" onClick={() => choose("denied")}>
          Decline
        </Button>
        <Button variant="secondary" size="sm" onClick={() => choose("granted")}>
          Accept
        </Button>
      </div>
    </section>
  )
}

/** Footer link that reopens the banner. Hidden when no consent is needed. */
export function CookieSettingsButton({ className }: { className?: string }) {
  if (!needsConsent) return null
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.dispatchEvent(new Event(OPEN_SETTINGS))}
    >
      Cookie settings
    </button>
  )
}
