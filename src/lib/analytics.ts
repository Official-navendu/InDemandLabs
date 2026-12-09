/**
 * Analytics configuration and consent store (client-safe — only NEXT_PUBLIC_ values).
 *
 * - Plausible is cookieless and collects no personal data, so it loads without consent.
 * - GA4 sets cookies, so it loads only after the visitor accepts in the cookie banner.
 * - The cookie banner is shown only when GA4 is configured.
 */
const rawGaId = process.env.NEXT_PUBLIC_GA_ID || ""
/** Only accept a well-formed GA4 measurement ID (it's interpolated into an inline script). */
export const GA_ID = /^G-[A-Z0-9]{4,20}$/.test(rawGaId) ? rawGaId : ""
export const PLAUSIBLE_DOMAIN = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN || ""
export const needsConsent = Boolean(GA_ID)

export type Consent = "granted" | "denied"

const KEY = "idl-consent-v1"
const CHANGE = "idl:consent-change"
export const OPEN_SETTINGS = "idl:open-cookie-settings"

export function readConsent(): Consent | null {
  try {
    const v = window.localStorage.getItem(KEY)
    return v === "granted" || v === "denied" ? v : null
  } catch {
    return null
  }
}

export function writeConsent(value: Consent) {
  try {
    window.localStorage.setItem(KEY, value)
  } catch {
    // Storage blocked (private mode): the choice lasts for this page view only.
  }
  window.dispatchEvent(new Event(CHANGE))
}

/** For useSyncExternalStore: re-read consent when it changes in this or another tab. */
export function subscribeConsent(callback: () => void) {
  window.addEventListener(CHANGE, callback)
  window.addEventListener("storage", callback)
  return () => {
    window.removeEventListener(CHANGE, callback)
    window.removeEventListener("storage", callback)
  }
}

type Win = Window & {
  plausible?: (event: string, opts?: { props?: Record<string, string> }) => void
  gtag?: (...args: unknown[]) => void
}

/** Fire a conversion/custom event to whichever analytics tool is active. */
export function trackEvent(name: string, props?: Record<string, string>) {
  if (typeof window === "undefined") return
  const w = window as Win
  w.plausible?.(name, props ? { props } : undefined)
  w.gtag?.("event", name, props)
}
