/**
 * Analytics configuration and multi-category cookie consent store.
 *
 * - Optional analytics/marketing scripts never load before explicit user consent.
 * - Consent preferences persist in localStorage with category flags, timestamp, and version.
 */
const rawGaId = process.env.NEXT_PUBLIC_GA_ID || ""
/** Only accept a well-formed GA4 measurement ID (it's interpolated into an inline script). */
export const GA_ID = /^G-[A-Z0-9]{4,20}$/.test(rawGaId) ? rawGaId : ""
export const PLAUSIBLE_DOMAIN = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN || ""
export const needsConsent = Boolean(GA_ID)

export const CONSENT_VERSION = 1

export type CookieConsentPreferences = {
  version: number
  timestamp: string
  necessary: true
  analytics: boolean
  marketing: boolean
  functional: boolean
}

export type Consent = "granted" | "denied"

const KEY = "idl-cookie-consent-v2"
const CHANGE = "idl:consent-change"
export const OPEN_SETTINGS = "idl:open-cookie-settings"

// Memoized snapshot so useSyncExternalStore gets referentially stable values
let cachedRaw: string | null | undefined = undefined
let cachedParsed: CookieConsentPreferences | null = null

export function readConsentPreferences(): CookieConsentPreferences | null {
  if (typeof window === "undefined") return null
  try {
    const raw = window.localStorage.getItem(KEY)
    if (raw === cachedRaw) return cachedParsed
    cachedRaw = raw
    if (!raw) {
      cachedParsed = null
      return null
    }
    const parsed = JSON.parse(raw) as Partial<CookieConsentPreferences>
    if (
      parsed.version !== CONSENT_VERSION ||
      typeof parsed.analytics !== "boolean" ||
      typeof parsed.marketing !== "boolean" ||
      typeof parsed.functional !== "boolean" ||
      typeof parsed.timestamp !== "string"
    ) {
      cachedParsed = null
      return null
    }
    cachedParsed = {
      version: CONSENT_VERSION,
      timestamp: parsed.timestamp,
      necessary: true,
      analytics: parsed.analytics,
      marketing: parsed.marketing,
      functional: parsed.functional,
    }
    return cachedParsed
  } catch {
    return null
  }
}

export function writeConsentPreferences(prefs: {
  analytics: boolean
  marketing: boolean
  functional: boolean
}) {
  const payload: CookieConsentPreferences = {
    version: CONSENT_VERSION,
    timestamp: new Date().toISOString(),
    necessary: true,
    analytics: prefs.analytics,
    marketing: prefs.marketing,
    functional: prefs.functional,
  }
  const serialized = JSON.stringify(payload)
  cachedRaw = serialized
  cachedParsed = payload
  try {
    window.localStorage.setItem(KEY, serialized)
  } catch {
    // Storage blocked (private mode): choice lasts for this session view.
  }
  window.dispatchEvent(new Event(CHANGE))
}

export function readConsent(): Consent | null {
  const prefs = readConsentPreferences()
  if (!prefs) return null
  return prefs.analytics ? "granted" : "denied"
}

export function hasMarketingConsent(): boolean {
  return readConsentPreferences()?.marketing === true
}

export function hasFunctionalConsent(): boolean {
  return readConsentPreferences()?.functional === true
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

/** Fire a conversion/custom event to whichever analytics tool is active and consented. */
export function trackEvent(name: string, props?: Record<string, string>) {
  if (typeof window === "undefined") return
  const w = window as Win
  w.plausible?.(name, props ? { props } : undefined)
  if (readConsent() === "granted") {
    w.gtag?.("event", name, props)
  }
}
