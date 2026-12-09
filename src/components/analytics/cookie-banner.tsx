"use client"

import { Cookie, ShieldCheck, X } from "lucide-react"
import Link from "next/link"
import { useEffect, useRef, useState, useSyncExternalStore } from "react"

import { Button } from "@/components/ui/button"
import {
  OPEN_SETTINGS,
  readConsentPreferences,
  subscribeConsent,
  writeConsentPreferences,
  type CookieConsentPreferences,
} from "@/lib/analytics"
import { cn } from "@/lib/utils"

const SERVER_SNAPSHOT = "server" as const

function readClientSnapshot(): CookieConsentPreferences | typeof SERVER_SNAPSHOT | null {
  return readConsentPreferences()
}

function Toggle({
  id,
  label,
  checked,
  disabled,
  onChange,
}: {
  id: string
  label: string
  checked: boolean
  disabled?: boolean
  onChange?: (next: boolean) => void
}) {
  return (
    <button
      id={id}
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange?.(!checked)}
      className={cn(
        "relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors",
        disabled ? "cursor-not-allowed opacity-75" : "cursor-pointer",
        checked
          ? "border-[#0F6B52] bg-[#0F6B52]"
          : "border-[#D6CFBB] bg-[#E7E2D4]",
      )}
    >
      <span
        className={cn(
          "inline-block size-4.5 rounded-full bg-white shadow-xs transition-transform",
          checked ? "translate-x-5" : "translate-x-0.5",
        )}
      />
    </button>
  )
}

/**
 * First-visit Cookie Consent Popup + Customizable Preferences Modal.
 * Persists versioned category preferences in localStorage; optional scripts
 * never load until explicit consent is granted.
 */
export function CookieBanner() {
  const snapshot = useSyncExternalStore(
    subscribeConsent,
    readClientSnapshot,
    () => SERVER_SNAPSHOT,
  )
  const [modalOpen, setModalOpen] = useState(false)
  const [analytics, setAnalytics] = useState(false)
  const [marketing, setMarketing] = useState(false)
  const [functional, setFunctional] = useState(false)
  const dialogHeadingRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    const openPreferences = () => {
      const current = readConsentPreferences()
      setAnalytics(current?.analytics ?? false)
      setMarketing(current?.marketing ?? false)
      setFunctional(current?.functional ?? false)
      setModalOpen(true)
      window.requestAnimationFrame(() => dialogHeadingRef.current?.focus())
    }
    window.addEventListener(OPEN_SETTINGS, openPreferences)
    return () => window.removeEventListener(OPEN_SETTINGS, openPreferences)
  }, [])

  useEffect(() => {
    if (!modalOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [modalOpen])

  if (snapshot === SERVER_SNAPSHOT) return null

  const showBanner = snapshot === null && !modalOpen

  const acceptAll = () => {
    writeConsentPreferences({ analytics: true, marketing: true, functional: true })
    setModalOpen(false)
  }

  const rejectAll = () => {
    const hadAnalytics = snapshot?.analytics === true
    writeConsentPreferences({ analytics: false, marketing: false, functional: false })
    setModalOpen(false)
    if (hadAnalytics) window.location.reload()
  }

  const saveCustom = () => {
    const hadAnalytics = snapshot?.analytics === true
    writeConsentPreferences({ analytics, marketing, functional })
    setModalOpen(false)
    if (hadAnalytics && !analytics) window.location.reload()
  }

  const openCustomize = () => {
    setAnalytics(snapshot?.analytics ?? false)
    setMarketing(snapshot?.marketing ?? false)
    setFunctional(snapshot?.functional ?? false)
    setModalOpen(true)
    window.requestAnimationFrame(() => dialogHeadingRef.current?.focus())
  }

  return (
    <>
      {showBanner && (
        <aside
          aria-label="Cookie consent"
          className="fixed inset-x-3 bottom-3 z-50 rounded-2xl border border-[#E7E2D4] bg-white p-5 text-[#0A2620] shadow-[0_24px_60px_-18px_rgb(10_38_32/0.25)] sm:right-auto sm:bottom-5 sm:left-5 sm:max-w-md"
        >
          <div className="flex items-start gap-3">
            <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-[#D3E6DB] bg-[#E6F1EA] text-[#0F6B52]">
              <Cookie aria-hidden className="size-4.5" />
            </span>
            <div>
              <h2 className="text-base font-bold text-[#0A2620]">Your Privacy Matters</h2>
              <p className="mt-1.5 text-xs leading-relaxed text-[#4F5D57] sm:text-[0.8125rem]">
                We use cookies to improve your browsing experience, understand website usage and
                support essential website functionality. You can accept all cookies, reject optional
                cookies or customize your preferences.{" "}
                <Link
                  href="/cookie-policy"
                  className="font-semibold text-[#0F6B52] underline underline-offset-4 hover:text-[#0B4A3A]"
                >
                  Cookie Policy
                </Link>
              </p>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <Button
              size="sm"
              onClick={acceptAll}
              className="flex-1 bg-[#0F6B52] text-white hover:bg-[#0B4A3A]"
            >
              Accept All
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={rejectAll}
              className="flex-1 border-[#E7E2D4] text-[#0A2620] hover:bg-[#FAF8F2]"
            >
              Reject All
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={openCustomize}
              className="w-full border border-[#D4A537]/50 text-[#0A2620] hover:bg-[#FAF8F2] sm:w-auto"
            >
              Customize
            </Button>
          </div>
        </aside>
      )}

      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cookie-prefs-title"
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[#071C17]/60 p-4 backdrop-blur-[2px]"
        >
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-[#E7E2D4] bg-white p-6 text-[#0A2620] shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-[#E7E2D4] pb-4">
              <div className="flex items-center gap-2.5">
                <span className="grid size-9 place-items-center rounded-xl bg-[#E6F1EA] text-[#0F6B52]">
                  <ShieldCheck aria-hidden className="size-4.5" />
                </span>
                <div>
                  <h2
                    id="cookie-prefs-title"
                    ref={dialogHeadingRef}
                    tabIndex={-1}
                    className="text-lg font-bold text-[#0A2620] outline-none"
                  >
                    Cookie Preferences
                  </h2>
                  <p className="text-xs text-[#4F5D57]">
                    Manage how optional cookies are used on InDemand Labs.
                  </p>
                </div>
              </div>
              <button
                type="button"
                aria-label="Close cookie preferences"
                onClick={() => setModalOpen(false)}
                className="cursor-pointer rounded-lg p-1.5 text-[#4F5D57] transition-colors hover:bg-[#FAF8F2] hover:text-[#0A2620]"
              >
                <X aria-hidden className="size-4" />
              </button>
            </div>

            <div className="mt-4 space-y-3">
              <div className="flex items-start justify-between gap-4 rounded-xl border border-[#E7E2D4] bg-[#FAF8F2] p-4">
                <div>
                  <p className="text-sm font-bold text-[#0A2620]">Strictly Necessary Cookies</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#4F5D57]">
                    Always enabled and cannot be disabled. Required for core website functionality
                    and remembering your privacy choices.
                  </p>
                </div>
                <Toggle
                  id="cookie-necessary"
                  label="Strictly Necessary Cookies (always enabled)"
                  checked
                  disabled
                />
              </div>

              <div className="flex items-start justify-between gap-4 rounded-xl border border-[#E7E2D4] bg-white p-4">
                <div>
                  <label htmlFor="cookie-analytics" className="text-sm font-bold text-[#0A2620]">
                    Analytics Cookies
                  </label>
                  <p className="mt-1 text-xs leading-relaxed text-[#4F5D57]">
                    Optional. Used to understand website traffic, page performance, and general
                    usage patterns.
                  </p>
                </div>
                <Toggle
                  id="cookie-analytics"
                  label="Analytics Cookies"
                  checked={analytics}
                  onChange={setAnalytics}
                />
              </div>

              <div className="flex items-start justify-between gap-4 rounded-xl border border-[#E7E2D4] bg-white p-4">
                <div>
                  <label htmlFor="cookie-marketing" className="text-sm font-bold text-[#0A2620]">
                    Marketing Cookies
                  </label>
                  <p className="mt-1 text-xs leading-relaxed text-[#4F5D57]">
                    Optional. Used for advertising and marketing campaign measurement.
                  </p>
                </div>
                <Toggle
                  id="cookie-marketing"
                  label="Marketing Cookies"
                  checked={marketing}
                  onChange={setMarketing}
                />
              </div>

              <div className="flex items-start justify-between gap-4 rounded-xl border border-[#E7E2D4] bg-white p-4">
                <div>
                  <label htmlFor="cookie-functional" className="text-sm font-bold text-[#0A2620]">
                    Functional Cookies
                  </label>
                  <p className="mt-1 text-xs leading-relaxed text-[#4F5D57]">
                    Optional. Used for enhanced website functionality and remembering user
                    preferences.
                  </p>
                </div>
                <Toggle
                  id="cookie-functional"
                  label="Functional Cookies"
                  checked={functional}
                  onChange={setFunctional}
                />
              </div>
            </div>

            <div className="mt-5 flex flex-col gap-2 border-t border-[#E7E2D4] pt-4 sm:flex-row sm:justify-end">
              <Button
                variant="outline"
                size="sm"
                onClick={rejectAll}
                className="border-[#E7E2D4] text-[#0A2620] hover:bg-[#FAF8F2]"
              >
                Reject Optional Cookies
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={acceptAll}
                className="border-[#D4A537]/60 text-[#0A2620] hover:bg-[#FAF8F2]"
              >
                Accept All
              </Button>
              <Button
                size="sm"
                onClick={saveCustom}
                className="bg-[#0F6B52] text-white hover:bg-[#0B4A3A]"
              >
                Save My Preferences
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

/** Button that reopens the Cookie Preferences modal (for Footer & Cookie Policy). */
export function CookieSettingsButton({
  className,
  label = "Cookie Settings",
}: {
  className?: string
  label?: string
}) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.dispatchEvent(new Event(OPEN_SETTINGS))}
    >
      {label}
    </button>
  )
}
