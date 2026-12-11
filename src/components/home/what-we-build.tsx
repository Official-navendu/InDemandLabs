"use client"

import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Globe,
  Smartphone,
  Sparkles,
  TrendingUp,
  Workflow,
  type LucideIcon,
} from "lucide-react"
import Link from "next/link"
import { useCallback, useEffect, useId, useRef, useState } from "react"

import { SectionHeader } from "@/components/sections/section-header"
import { buttonVariants } from "@/components/ui/button"
import {
  buildCategories,
  type BuildCategory,
  type BuildCategoryId,
  type BuildFeature,
} from "@/data/what-we-build"
import { cn } from "@/lib/utils"

const categoryIcons: Record<BuildCategoryId, LucideIcon> = {
  "ai-automation": Workflow,
  "website-development": Globe,
  "app-development": Smartphone,
  "digital-marketing": TrendingUp,
}

const FEATURE_DURATION_MS = 4500
const HEADER_OFFSET_PX = 85
const FEATURES_PER_SERVICE = 4
const TOTAL_STEPS = buildCategories.length * FEATURES_PER_SERVICE
const SCROLL_PAUSE_MS = 180

function clamp(val: number, min: number, max: number) {
  return Math.min(max, Math.max(min, val))
}

/** Category-specific interactive dark-emerald visual showcase. */
function CategoryShowcase({
  category,
  feature,
}: {
  category: BuildCategory
  feature: BuildFeature
}) {
  const Icon = categoryIcons[category.id]
  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#1C4A3D] bg-[linear-gradient(155deg,#0A2620_0%,#0F3329_65%,#071C17_100%)] p-4 text-[#F7F5EE] shadow-[0_20px_50px_-24px_rgb(7_28_23/0.75)] sm:p-5">
      {/* Subtle architectural grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 [background-image:linear-gradient(to_right,#1C4A3D_1px,transparent_1px),linear-gradient(to_bottom,#1C4A3D_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_at_top_right,black_30%,transparent_80%)] [background-size:36px_36px] opacity-20"
      />

      {/* Top chrome bar */}
      <div className="relative flex flex-wrap items-center justify-between gap-2 border-b border-[#1C4A3D] pb-3">
        <div className="flex items-center gap-2.5">
          <span className="grid size-8 place-items-center rounded-lg border border-[#2A5E4E] bg-[#164336] text-[#8FE0BF]">
            <Icon aria-hidden className="size-4" />
          </span>
          <div>
            <p className="font-mono text-[0.6875rem] text-[#B4C4BC]">
              indemandlabs / {category.id}
            </p>
            <p className="text-xs font-semibold text-[#F0C75E]">{feature.badge}</p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#2A5E4E] bg-[#164336] px-2.5 py-0.5 text-[0.6875rem] font-semibold text-[#8FE0BF]">
          <span className="size-1.5 rounded-full bg-[#8FE0BF]" />
          Production Ready
        </span>
      </div>

      {/* Main animated showcase body */}
      <div
        key={`${category.id}-${feature.id}`}
        className="ticker-in relative mt-3.5 grid gap-4 md:grid-cols-[1.3fr_1fr] md:items-center"
      >
        <div>
          <p className="text-[0.6875rem] font-semibold tracking-[0.1em] text-[#F0C75E] uppercase">
            Active Capability
          </p>
          <h4 className="mt-1 text-lg font-bold text-[#F7F5EE] sm:text-xl">{feature.title}</h4>
          <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-[#B4C4BC]">
            {feature.description}
          </p>
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {feature.highlights.map((h) => (
              <li
                key={h}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#1C4A3D] bg-[#071C17]/80 px-2.5 py-1 text-xs font-medium text-[#F7F5EE]"
              >
                <Check aria-hidden className="size-3 text-[#8FE0BF]" strokeWidth={2.5} />
                {h}
              </li>
            ))}
          </ul>
        </div>

        {/* Right visual card inside showcase */}
        <div className="rounded-xl border border-[#1C4A3D] bg-[#071C17]/90 p-3.5">
          <div className="flex items-center justify-between border-b border-[#1C4A3D] pb-2">
            <span className="text-xs text-[#B4C4BC]">{feature.metricLabel}</span>
            <Sparkles aria-hidden className="size-3.5 text-[#F0C75E]" />
          </div>
          <p className="mt-2 bg-[linear-gradient(115deg,#8FE0BF_0%,#F4C96B_100%)] bg-clip-text text-2xl font-extrabold tracking-tight text-transparent sm:text-3xl">
            {feature.metricValue}
          </p>

          {/* Category-tailored mini visualization */}
          {category.id === "website-development" ? (
            <div className="mt-3 flex gap-2">
              {["Perf", "SEO", "A11y"].map((k) => (
                <div
                  key={k}
                  className="flex-1 rounded-lg border border-[#1C4A3D] bg-[#0F3329] py-1.5 text-center"
                >
                  <span className="block font-mono text-xs font-bold text-[#8FE0BF]">100</span>
                  <span className="text-[0.65rem] text-[#B4C4BC]">{k}</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-3 flex h-8 items-end gap-1.5">
              {[42, 58, 50, 74, 68, 86, 95].map((h, i) => (
                <span
                  key={i}
                  style={{ height: `${h}%` }}
                  className={cn(
                    "flex-1 rounded-t",
                    i === 6
                      ? "bg-[linear-gradient(180deg,#F0C75E,#0F6B52)]"
                      : "border-t border-[#2A5E4E] bg-[#164336]",
                  )}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export function WhatWeBuild() {
  const uid = useId()
  const [globalStep, setGlobalStep] = useState(0)
  const [progress, setProgress] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [inView, setInView] = useState(false)
  const [mobileOpenId, setMobileOpenId] = useState<BuildCategoryId | null>(buildCategories[0].id)
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const stickyRef = useRef<HTMLDivElement>(null)
  const lastScrollTimeRef = useRef(0)

  // Manual click lock so small scroll jitter doesn't immediately overwrite user selection,
  // while subsequent intentional scrolling continues sequentially from the selected step.
  const manualLockRef = useRef<{ active: boolean; anchorScrollY: number; baseStep: number }>({
    active: false,
    anchorScrollY: 0,
    baseStep: 0,
  })

  const activeServiceIdx = Math.floor(globalStep / FEATURES_PER_SERVICE)
  const activeFeatureIdx = globalStep % FEATURES_PER_SERVICE
  const activeCategory = buildCategories[activeServiceIdx] ?? buildCategories[0]
  const activeCatId = activeCategory.id
  const activeFeature = activeCategory.features[activeFeatureIdx] ?? activeCategory.features[0]
  const ActiveIcon = categoryIcons[activeCategory.id]

  // Track section visibility
  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.05,
    })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // Desktop scroll-pinned sequential progression (0..15 across all 4 services x 4 features)
  useEffect(() => {
    let rafId = 0

    const handleScroll = () => {
      if (rafId) return
      rafId = window.requestAnimationFrame(() => {
        rafId = 0
        if (window.innerWidth < 1024) return
        const trackEl = trackRef.current
        const stickyEl = stickyRef.current
        if (!trackEl || !stickyEl) return

        const trackRect = trackEl.getBoundingClientRect()
        const maxScroll = Math.max(1, trackEl.offsetHeight - stickyEl.offsetHeight)
        const scrolledPx = HEADER_OFFSET_PX - trackRect.top

        // Outside active viewport region
        if (trackRect.bottom < HEADER_OFFSET_PX || trackRect.top > window.innerHeight) return

        lastScrollTimeRef.current = performance.now()

        let nextContinuous = 0
        if (scrolledPx <= 0) {
          manualLockRef.current.active = false
          nextContinuous = 0
        } else if (scrolledPx >= maxScroll) {
          manualLockRef.current.active = false
          nextContinuous = TOTAL_STEPS - 0.0001
        } else if (manualLockRef.current.active) {
          const deltaY = window.scrollY - manualLockRef.current.anchorScrollY
          if (Math.abs(deltaY) < 24) return
          const pxPerStep = maxScroll / TOTAL_STEPS
          nextContinuous = clamp(
            manualLockRef.current.baseStep + deltaY / pxPerStep,
            0,
            TOTAL_STEPS - 0.0001,
          )
        } else {
          const ratio = clamp(scrolledPx / maxScroll, 0, 0.999999)
          nextContinuous = ratio * TOTAL_STEPS
        }

        const nextStep = clamp(Math.floor(nextContinuous), 0, TOTAL_STEPS - 1)
        const nextPct = (nextContinuous - nextStep) * 100

        setGlobalStep(nextStep)
        setProgress(nextPct)
      })
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", handleScroll)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [])

  // Strict-Mode-safe automatic sequential progression across all 4 services x 4 features
  const [resetTick, setResetTick] = useState(0)
  const elapsedRef = useRef(0)
  const prevCycleKeyRef = useRef(`${globalStep}:0`)

  useEffect(() => {
    const cycleKey = `${globalStep}:${resetTick}`
    if (prevCycleKeyRef.current !== cycleKey) {
      prevCycleKeyRef.current = cycleKey
      elapsedRef.current = 0
    }

    if (!inView || isPaused) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    let lastTime = performance.now()
    let rafId = 0

    const tick = (now: number) => {
      // Yield to active user scrolling without fighting
      if (now - lastScrollTimeRef.current < SCROLL_PAUSE_MS) {
        lastTime = now
        rafId = window.requestAnimationFrame(tick)
        return
      }

      const dt = now - lastTime
      lastTime = now
      elapsedRef.current += dt

      const pct = clamp((elapsedRef.current / FEATURE_DURATION_MS) * 100, 0, 100)
      setProgress(pct)

      if (elapsedRef.current >= FEATURE_DURATION_MS) {
        elapsedRef.current = 0
        setProgress(0)

        if (globalStep < TOTAL_STEPS - 1) {
          const nextStep = globalStep + 1
          setGlobalStep(nextStep)
          if (window.innerWidth < 1024) {
            const nextCat = buildCategories[Math.floor(nextStep / FEATURES_PER_SERVICE)]
            if (nextCat) setMobileOpenId(nextCat.id)
          }
        } else if (window.innerWidth >= 1024) {
          // 4th feature of 4th service completed: release the pinned section if still inside it
          const trackEl = trackRef.current
          const stickyEl = stickyRef.current
          if (trackEl && stickyEl) {
            const trackRect = trackEl.getBoundingClientRect()
            const maxScroll = Math.max(1, trackEl.offsetHeight - stickyEl.offsetHeight)
            const scrolledPx = HEADER_OFFSET_PX - trackRect.top
            if (scrolledPx >= 0 && scrolledPx < maxScroll) {
              const targetY = window.scrollY + (maxScroll - scrolledPx) + 4
              window.scrollTo({ top: targetY, behavior: "smooth" })
            }
          }
        } else {
          setGlobalStep(0)
          setMobileOpenId(buildCategories[0].id)
        }
        return
      }

      rafId = window.requestAnimationFrame(tick)
    }

    rafId = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(rafId)
  }, [inView, isPaused, globalStep, resetTick])

  // Tab click switches to that service's first feature immediately WITHOUT scrolling the page
  const handleTabClick = useCallback((id: BuildCategoryId) => {
    const serviceIdx = buildCategories.findIndex((c) => c.id === id)
    const targetStep = (serviceIdx >= 0 ? serviceIdx : 0) * FEATURES_PER_SERVICE
    manualLockRef.current = {
      active: true,
      anchorScrollY: window.scrollY,
      baseStep: targetStep,
    }
    setGlobalStep(targetStep)
    setProgress(0)
    setResetTick((t) => t + 1)
  }, [])

  const selectFeature = useCallback(
    (idx: number) => {
      const targetStep = activeServiceIdx * FEATURES_PER_SERVICE + idx
      manualLockRef.current = {
        active: true,
        anchorScrollY: window.scrollY,
        baseStep: targetStep,
      }
      setGlobalStep(targetStep)
      setProgress(0)
      setResetTick((t) => t + 1)
    },
    [activeServiceIdx],
  )

  return (
    <section
      ref={sectionRef}
      aria-labelledby="services-title"
      className="bg-[#FAF8F2] py-12 md:py-16"
    >
      <div className="container-page">
        <SectionHeader
          id="services-title"
          eyebrow="WHAT WE BUILD"
          title={
            <>
              AI at the core. <em>Great products</em> around it.
            </>
          }
          intro="Explore our end-to-end engineering capabilities — from autonomous AI workflows and web platforms to mobile apps and digital growth."
        />

        {/* ── DESKTOP: Scroll-Pinned 4-Service Sequential Track ── */}
        <div
          ref={trackRef}
          data-what-we-build-track
          className="relative mt-7 hidden min-h-[3000px] lg:block"
        >
          <div ref={stickyRef} className="sticky top-[5.25rem] z-20 bg-[#FAF8F2] py-2">
            {/* Fixed 4-Service Tab Navigation */}
            <div
              role="tablist"
              aria-label="What we build services"
              onKeyDown={(e) => {
                if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return
                const idx = buildCategories.findIndex((c) => c.id === activeCatId)
                const nextIdx =
                  (idx + (e.key === "ArrowRight" ? 1 : -1) + buildCategories.length) %
                  buildCategories.length
                const next = buildCategories[nextIdx]
                handleTabClick(next.id)
                document.getElementById(`${uid}-tab-${next.id}`)?.focus()
              }}
              className="grid grid-cols-4 gap-2 rounded-2xl border border-[#E7E2D4] bg-[#F3EFE4]/95 p-1.5 shadow-[0_14px_34px_-18px_rgb(10_38_32/0.16)] backdrop-blur-md"
            >
              {buildCategories.map((cat) => {
                const Icon = categoryIcons[cat.id]
                const isActive = cat.id === activeCatId
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    id={`${uid}-tab-${cat.id}`}
                    aria-selected={isActive}
                    tabIndex={isActive ? 0 : -1}
                    aria-controls={`${uid}-panel`}
                    onClick={() => handleTabClick(cat.id)}
                    className={cn(
                      "flex cursor-pointer items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold transition-all duration-200",
                      isActive
                        ? "bg-[#0F6B52] text-white shadow-[0_8px_20px_-8px_rgb(15_107_82/0.55)]"
                        : "bg-white/75 text-[#0A2620] hover:bg-white hover:text-[#0F6B52]",
                    )}
                  >
                    <Icon
                      aria-hidden
                      className={cn(
                        "size-4 shrink-0",
                        isActive ? "text-[#F0C75E]" : "text-[#0F6B52]",
                      )}
                    />
                    <span className="truncate">{cat.label}</span>
                  </button>
                )
              })}
            </div>

            {/* 2-Column Content Panel */}
            <div
              id={`${uid}-panel`}
              role="tabpanel"
              aria-labelledby={`${uid}-tab-${activeCategory.id}`}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              className="mt-4 grid items-start gap-6 rounded-[1.5rem] border border-[#E7E2D4] bg-[#F3EFE4]/55 p-5 lg:grid-cols-12 xl:p-6"
            >
              {/* Left Column (~33%): Service Overview + CTAs + Mini Widget */}
              <div
                key={activeCategory.id}
                className="ticker-in flex flex-col justify-between lg:col-span-4"
              >
                <div>
                  <span className="grid size-10 place-items-center rounded-full border border-[#D3E6DB] bg-[#E6F1EA] text-[#0F6B52]">
                    <ActiveIcon aria-hidden className="size-4.5" strokeWidth={2} />
                  </span>
                  <h3 className="mt-3.5 text-xl font-bold text-[#0A2620] xl:text-2xl">
                    {activeCategory.title}
                  </h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-[#4F5D57]">
                    {activeCategory.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <Link
                      href={activeCategory.exploreHref}
                      className={buttonVariants({ size: "sm" })}
                    >
                      Explore Solutions <ArrowUpRight aria-hidden />
                    </Link>
                    <Link
                      href="/contact"
                      className={buttonVariants({ variant: "outline", size: "sm" })}
                    >
                      Book Appointment
                    </Link>
                  </div>
                </div>

                {/* Small illustrative UI widget */}
                <div className="mt-5 rounded-xl border border-[#1C4A3D] bg-[#0A2620] p-3.5 text-[#F7F5EE]">
                  <div className="flex items-center justify-between border-b border-[#1C4A3D] pb-2">
                    <span className="font-mono text-[0.6875rem] text-[#B4C4BC]">
                      {activeCategory.miniWidget.label}
                    </span>
                    <span className="text-[0.6875rem] font-semibold text-[#F0C75E]">
                      {activeCategory.miniWidget.status}
                    </span>
                  </div>
                  <div className="mt-2.5 space-y-1.5">
                    {activeCategory.miniWidget.rows.map(([k, v]) => (
                      <div
                        key={k}
                        className="flex items-center justify-between rounded-lg bg-[#0F3329] px-2.5 py-1.5 text-xs"
                      >
                        <span className="text-[#B4C4BC]">{k}</span>
                        <span className="font-mono font-semibold text-[#8FE0BF]">{v}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column (~67%): Large Visual + 4-Item Feature Grid */}
              <div className="lg:col-span-8">
                <CategoryShowcase category={activeCategory} feature={activeFeature} />

                <div className="mt-3.5 grid grid-cols-2 gap-2.5 xl:grid-cols-4">
                  {activeCategory.features.map((feat, idx) => {
                    const isSelected = idx === activeFeatureIdx
                    return (
                      <button
                        key={feat.id}
                        type="button"
                        onClick={() => selectFeature(idx)}
                        className={cn(
                          "group flex cursor-pointer flex-col rounded-xl border p-3 text-left transition-all duration-200",
                          isSelected
                            ? "border-[#0F6B52]/40 bg-white opacity-100 shadow-sm"
                            : "border-[#E7E2D4]/70 bg-white/55 opacity-60 hover:bg-white/90 hover:opacity-90",
                        )}
                      >
                        {/* Thin horizontal progress bar */}
                        <div className="mb-2 h-[3px] w-full overflow-hidden rounded-full bg-[#E7E2D4]">
                          {isSelected && (
                            <div
                              style={{ transform: `scaleX(${progress / 100})` }}
                              className="h-full w-full origin-left bg-[linear-gradient(90deg,#0F6B52_0%,#D4A537_100%)] transition-transform duration-75 ease-linear motion-reduce:!scale-x-100"
                            />
                          )}
                        </div>
                        <span
                          className={cn(
                            "text-sm leading-snug font-bold transition-colors",
                            isSelected
                              ? "text-[#0F6B52]"
                              : "text-[#0A2620] group-hover:text-[#0F6B52]",
                          )}
                        >
                          {feat.title}
                        </span>
                        <span className="mt-1 line-clamp-2 block text-[0.75rem] leading-snug text-[#4F5D57]">
                          {feat.description}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── MOBILE / TABLET: Expandable Accordion Services ── */}
        <div className="mt-7 space-y-2.5 lg:hidden">
          {buildCategories.map((cat) => {
            const Icon = categoryIcons[cat.id]
            const isOpen = mobileOpenId === cat.id
            const mobileFeature =
              cat.id === activeCatId
                ? (cat.features[activeFeatureIdx] ?? cat.features[0])
                : cat.features[0]

            return (
              <div
                key={cat.id}
                className="overflow-hidden rounded-2xl border border-[#E7E2D4] bg-white"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => {
                    if (isOpen) {
                      setMobileOpenId(null)
                    } else {
                      setMobileOpenId(cat.id)
                      handleTabClick(cat.id)
                    }
                  }}
                  className={cn(
                    "flex w-full items-center justify-between gap-4 px-4 py-3.5 text-left transition-colors",
                    isOpen ? "bg-[#0F6B52] text-white" : "bg-white text-[#0A2620]",
                  )}
                >
                  <span className="flex items-center gap-3">
                    <span
                      className={cn(
                        "grid size-8 shrink-0 place-items-center rounded-full",
                        isOpen ? "bg-white/15 text-[#F0C75E]" : "bg-[#E6F1EA] text-[#0F6B52]",
                      )}
                    >
                      <Icon aria-hidden className="size-4" />
                    </span>
                    <span className="text-[0.9375rem] font-bold">{cat.label}</span>
                  </span>
                  <ChevronDown
                    aria-hidden
                    className={cn(
                      "size-5 shrink-0 transition-transform duration-200",
                      isOpen ? "rotate-180 text-white" : "text-[#4F5D57]",
                    )}
                  />
                </button>

                {isOpen && (
                  <div
                    className="space-y-4 bg-[#FAF8F2] p-4"
                    onMouseEnter={() => setIsPaused(true)}
                    onMouseLeave={() => setIsPaused(false)}
                  >
                    <p className="text-[0.9375rem] leading-relaxed text-[#4F5D57]">
                      {cat.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      <Link href={cat.exploreHref} className={buttonVariants({ size: "sm" })}>
                        Explore Solutions <ArrowUpRight aria-hidden />
                      </Link>
                      <Link
                        href="/contact"
                        className={buttonVariants({ variant: "outline", size: "sm" })}
                      >
                        Book Appointment
                      </Link>
                    </div>

                    <CategoryShowcase category={cat} feature={mobileFeature} />

                    <div className="grid gap-2.5 sm:grid-cols-2">
                      {cat.features.map((feat, idx) => {
                        const isSelected = cat.id === activeCatId && idx === activeFeatureIdx
                        return (
                          <button
                            key={feat.id}
                            type="button"
                            onClick={() => selectFeature(idx)}
                            className={cn(
                              "flex flex-col rounded-xl border p-3 text-left transition-all",
                              isSelected
                                ? "border-[#0F6B52]/40 bg-white opacity-100 shadow-sm"
                                : "border-[#E7E2D4] bg-white/70 opacity-70",
                            )}
                          >
                            <div className="mb-2 h-[3px] w-full overflow-hidden rounded-full bg-[#E7E2D4]">
                              {isSelected && (
                                <div
                                  style={{ transform: `scaleX(${progress / 100})` }}
                                  className="h-full w-full origin-left bg-[linear-gradient(90deg,#0F6B52_0%,#D4A537_100%)] transition-transform duration-75 ease-linear"
                                />
                              )}
                            </div>
                            <span className="text-sm font-bold text-[#0A2620]">{feat.title}</span>
                            <span className="mt-1 block text-xs leading-snug text-[#4F5D57]">
                              {feat.description}
                            </span>
                          </button>
                        )
                      })}
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
