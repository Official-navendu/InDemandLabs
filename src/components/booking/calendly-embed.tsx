"use client"

import { Calendar, Clock, Globe2, Loader2, Sparkles } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

/**
 * Reusable Calendly Inline Booking Widget.
 *
 * CONFIGURATION:
 * Set NEXT_PUBLIC_CALENDLY_URL in `.env.local` (or your hosting environment variables),
 * e.g.: NEXT_PUBLIC_CALENDLY_URL=https://calendly.com/indemandlabs/free-consultation
 *
 * When NEXT_PUBLIC_CALENDLY_URL is unset or uses a placeholder domain/path, this component
 * renders a clean interactive demo placeholder instead of a broken iframe.
 */
const RAW_CALENDLY_URL = process.env.NEXT_PUBLIC_CALENDLY_URL?.trim() ?? ""

function isRealCalendlyUrl(url: string): boolean {
  if (!url) return false
  if (
    url.includes("your-org") ||
    url.includes("placeholder") ||
    url.includes("example.com")
  ) {
    return false
  }
  try {
    const parsed = new URL(url)
    return parsed.protocol === "https:" && parsed.hostname.includes("calendly.com")
  } catch {
    return false
  }
}

const DEMO_DAYS = ["Tue, Dec 15", "Wed, Dec 16", "Thu, Dec 17"] as const
const DEMO_SLOTS = ["10:00 AM", "11:30 AM", "03:00 PM", "05:30 PM"] as const

export function CalendlyEmbed() {
  const isLive = isRealCalendlyUrl(RAW_CALENDLY_URL)
  const [iframeLoading, setIframeLoading] = useState(true)
  const [iframeError, setIframeError] = useState(false)
  const [selectedDay, setSelectedDay] = useState<string>(DEMO_DAYS[0])
  const [selectedSlot, setSelectedSlot] = useState<string>(DEMO_SLOTS[1])

  if (isLive && !iframeError) {
    const embedSrc = `${RAW_CALENDLY_URL}${RAW_CALENDLY_URL.includes("?") ? "&" : "?"}hide_gdpr_banner=1`
    return (
      <div className="relative overflow-hidden rounded-2xl border border-[#E7E2D4] bg-white shadow-[0_24px_60px_-34px_rgb(10_38_32/0.25)]">
        {iframeLoading && (
          <div className="flex h-[640px] flex-col items-center justify-center gap-3 bg-[#FAF8F2] text-sm text-[#4F5D57]">
            <Loader2 aria-hidden className="size-6 animate-spin text-[#0F6B52]" />
            <span>Loading available consultation times...</span>
          </div>
        )}
        <iframe
          title="Schedule a Free Consultation with InDemand Labs"
          src={embedSrc}
          onLoad={() => setIframeLoading(false)}
          onError={() => {
            setIframeLoading(false)
            setIframeError(true)
          }}
          className={cn("h-[660px] w-full border-0", iframeLoading && "hidden")}
        />
      </div>
    )
  }

  return (
    <div
      data-calendly-placeholder
      className="overflow-hidden rounded-[1.5rem] border border-[#E7E2D4] bg-white shadow-[0_24px_60px_-34px_rgb(10_38_32/0.22)]"
    >
      {/* Top status bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E7E2D4] bg-[#FAF8F2] px-6 py-4">
        <div className="flex items-center gap-2.5">
          <span className="grid size-8 place-items-center rounded-lg bg-[#E6F1EA] text-[#0F6B52]">
            <Calendar aria-hidden className="size-4" />
          </span>
          <div>
            <p className="text-sm font-bold text-[#0A2620]">
              {iframeError ? "Unable to load live calendar" : "Consultation Scheduler Preview"}
            </p>
            <p className="text-xs text-[#4F5D57]">
              30-minute discovery call · Video / Google Meet
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4A537]/50 bg-[#FAF8F2] px-3 py-1 font-mono text-[0.6875rem] font-semibold text-[#0B4A3A]">
          <Sparkles aria-hidden className="size-3 text-[#D4A537]" />
          Demo Booking Placeholder
        </span>
      </div>

      {/* Interactive Demo Placeholder Body */}
      <div className="grid gap-8 p-6 md:grid-cols-12 md:p-8">
        <div className="space-y-4 md:col-span-5 md:border-r md:border-[#E7E2D4] md:pr-8">
          <p className="font-mono text-xs font-semibold tracking-wider text-[#0F6B52] uppercase">
            InDemand Labs Discovery
          </p>
          <h3 className="text-xl font-bold text-[#0A2620]">Free Technology Consultation</h3>
          <ul className="space-y-2.5 text-sm text-[#4F5D57]">
            <li className="flex items-center gap-2">
              <Clock aria-hidden className="size-4 text-[#0F6B52]" /> 30 minutes
            </li>
            <li className="flex items-center gap-2">
              <Globe2 aria-hidden className="size-4 text-[#0F6B52]" /> Time-zone friendly (US, UK,
              Canada, India)
            </li>
          </ul>
          <p className="rounded-xl border border-[#E7E2D4] bg-[#FAF8F2] p-3.5 text-xs leading-relaxed text-[#4F5D57]">
            Live Calendly widget activates automatically once{" "}
            <code className="font-mono text-[#0A2620]">NEXT_PUBLIC_CALENDLY_URL</code> is set to
            your Calendly scheduling link.
          </p>
        </div>

        <div className="space-y-5 md:col-span-7">
          <div>
            <p className="text-xs font-bold tracking-wider text-[#0A2620] uppercase">
              Sample Date Selection
            </p>
            <div className="mt-2.5 grid grid-cols-3 gap-2">
              {DEMO_DAYS.map((day) => (
                <button
                  key={day}
                  type="button"
                  onClick={() => setSelectedDay(day)}
                  className={cn(
                    "cursor-pointer rounded-xl border px-3 py-2 text-xs font-semibold transition-colors",
                    selectedDay === day
                      ? "border-[#0F6B52] bg-[#0F6B52] text-white"
                      : "border-[#E7E2D4] bg-[#FAF8F2] text-[#0A2620] hover:border-[#0F6B52]/40",
                  )}
                >
                  {day}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-bold tracking-wider text-[#0A2620] uppercase">
              Sample Time Slots
            </p>
            <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {DEMO_SLOTS.map((slot) => (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setSelectedSlot(slot)}
                  className={cn(
                    "cursor-pointer rounded-xl border px-3 py-2 text-xs font-semibold transition-colors",
                    selectedSlot === slot
                      ? "border-[#0F6B52] bg-[#E6F1EA] text-[#0B4A3A]"
                      : "border-[#E7E2D4] bg-white text-[#4F5D57] hover:border-[#0F6B52]/40",
                  )}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E7E2D4] pt-4">
            <p className="text-xs text-[#4F5D57]">
              Selected preview:{" "}
              <span className="font-semibold text-[#0A2620]">
                {selectedDay} at {selectedSlot}
              </span>
            </p>
            <Link
              href={`/contact?intent=consultation&slot=${encodeURIComponent(`${selectedDay} ${selectedSlot}`)}`}
              className={buttonVariants({ size: "sm" })}
            >
              Confirm Request via Contact Form
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
