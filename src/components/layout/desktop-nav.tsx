"use client"

import {
  ArrowRight,
  BookOpen,
  Bot,
  Briefcase,
  Building2,
  ChevronDown,
  Globe,
  Globe2,
  GraduationCap,
  HeartPulse,
  Landmark,
  MapPin,
  Plane,
  Scale,
  ShoppingBag,
  Smartphone,
  TrendingUp,
  Truck,
  Users,
  type LucideIcon,
} from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"

import { NeuralCanvas } from "@/components/brand/neural-canvas"
import {
  headerCompanyNav,
  headerIndustriesNav,
  headerServicesNav,
} from "@/config/navigation"
import { cn } from "@/lib/utils"

type MenuKey = "services" | "industries" | "company" | null

const serviceIconMap: Record<string, LucideIcon> = {
  "ai-automation": Bot,
  websites: Globe,
  "mobile-apps": Smartphone,
  "web-apps-saas": TrendingUp,
}

const industryIconMap: Record<string, LucideIcon> = {
  Healthcare: HeartPulse,
  Education: GraduationCap,
  "Real Estate": Building2,
  Fintech: Landmark,
  "Travel & Hospitality": Plane,
  Logistics: Truck,
  "Retail & D2C eCommerce": ShoppingBag,
  "Legal Services": Scale,
}

const companyIconMap: Record<string, LucideIcon> = {
  "About Us": Users,
  "Portfolio & Case Studies": Briefcase,
  "Global Presence": Globe2,
  "Insights & Blogs": BookOpen,
}

const navTriggerClass =
  "inline-flex h-10 items-center gap-1 rounded-lg px-3 text-[0.9375rem] font-semibold text-[#0A2620] transition-colors hover:bg-[#E6F1EA]/70 hover:text-[#0F6B52] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6B52]"

/* ── Restrained dark-emerald abstract visuals for each mega-menu left panel ── */

function ServicesPanelVisual() {
  return (
    <div
      aria-hidden
      className="mt-4 rounded-[10px] border border-[#1C4A3D] bg-[#071C17]/90 p-3 shadow-[inset_0_1px_0_rgb(255_255_255/0.04)]"
    >
      <div className="flex items-center justify-between border-b border-[#1C4A3D] pb-2">
        <span className="font-mono text-[0.6875rem] text-[#B4C4BC]">agent.workflow</span>
        <span className="inline-flex items-center gap-1.5 rounded-md bg-[#164336] px-2 py-0.5 text-[0.625rem] font-semibold text-[#8FE0BF]">
          <span className="size-1.5 rounded-full bg-[#8FE0BF]" /> Active
        </span>
      </div>
      <div className="mt-2 space-y-1.5">
        <div className="flex items-center justify-between rounded-lg bg-[#0F3329] px-2.5 py-1.5 text-xs">
          <span className="text-[#F7F5EE]">Lead triage &amp; routing</span>
          <span className="font-mono text-[0.6875rem] text-[#F0C75E]">98.4%</span>
        </div>
        <div className="flex items-center justify-between rounded-lg bg-[#164336]/75 px-2.5 py-1.5 text-xs">
          <span className="text-[#B4C4BC]">ERP sync · automated</span>
          <span className="font-mono text-[0.6875rem] text-[#8FE0BF]">1.2s</span>
        </div>
      </div>
    </div>
  )
}

function IndustriesPanelVisual() {
  return (
    <div
      aria-hidden
      className="mt-4 rounded-[10px] border border-[#1C4A3D] bg-[#071C17]/90 p-3 shadow-[inset_0_1px_0_rgb(255_255_255/0.04)]"
    >
      <div className="flex items-center justify-between border-b border-[#1C4A3D] pb-2">
        <span className="font-mono text-[0.6875rem] text-[#B4C4BC]">architecture.domain</span>
        <span className="text-[0.625rem] font-semibold text-[#F0C75E]">8+ Verticals</span>
      </div>
      <div className="mt-2.5 space-y-2">
        {[
          ["Compliance & Security", "w-[92%]", "bg-[#0F6B52]"],
          ["Workflow Automation", "w-[84%]", "bg-[#8FE0BF]"],
          ["Scalable Infrastructure", "w-[96%]", "bg-[#D4A537]"],
        ].map(([label, width, barColor]) => (
          <div key={label} className="space-y-1">
            <div className="flex justify-between text-[0.6875rem] text-[#B4C4BC]">
              <span>{label}</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#0F3329]">
              <div className={cn("h-full rounded-full", width, barColor)} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function CompanyPanelVisual() {
  return (
    <div
      aria-hidden
      className="mt-4 rounded-[10px] border border-[#1C4A3D] bg-[#071C17]/90 p-3 shadow-[inset_0_1px_0_rgb(255_255_255/0.04)]"
    >
      <div className="flex items-center justify-between border-b border-[#1C4A3D] pb-1.5">
        <span className="font-mono text-[0.6875rem] text-[#B4C4BC]">network.global</span>
        <span className="text-[0.625rem] font-semibold text-[#F0C75E]">4 Regions</span>
      </div>
      <svg viewBox="0 0 240 64" className="mt-2 h-14 w-full" fill="none">
        <path
          d="M28 42 Q 82 12, 126 30 T 212 22"
          stroke="#1C4A3D"
          strokeWidth="1.5"
          strokeDasharray="3 3"
        />
        <path d="M28 42 Q 110 54, 174 40" stroke="#0F6B52" strokeWidth="1.2" />
        {[
          { cx: 28, cy: 42, label: "USA", gold: false },
          { cx: 88, cy: 23, label: "CAN", gold: false },
          { cx: 148, cy: 29, label: "UK", gold: false },
          { cx: 212, cy: 22, label: "IND", gold: true },
        ].map((n) => (
          <g key={n.label}>
            <circle
              cx={n.cx}
              cy={n.cy}
              r="4.5"
              fill={n.gold ? "#F0C75E" : "#0F6B52"}
              stroke="#071C17"
              strokeWidth="2"
            />
            <text
              x={n.cx}
              y={n.cy + 14}
              textAnchor="middle"
              className="fill-[#B4C4BC] font-mono text-[8px]"
            >
              {n.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  )
}

function BottomStrip({
  heading,
  text,
}: {
  heading: string
  text: string
}) {
  return (
    <div className="relative border-t border-[#1C4A3D] bg-[linear-gradient(90deg,rgb(7_28_23/0.9)_0%,rgb(15_51_41/0.86)_55%,rgb(11_74_58/0.86)_100%)] px-6 py-3 lg:px-8">
      <div className="flex flex-col justify-between gap-1.5 sm:flex-row sm:items-center">
        <div className="flex items-center gap-2.5">
          <span className="h-3.5 w-1 rounded-full bg-[#F0C75E]" aria-hidden />
          <p className="text-sm font-semibold text-[#F7F5EE]">{heading}</p>
        </div>
        <p className="text-xs text-[#B4C4BC] sm:text-[0.8125rem]">{text}</p>
      </div>
    </div>
  )
}

export function DesktopNav() {
  const pathname = usePathname()
  const [openMenu, setOpenMenu] = useState<MenuKey>(null)
  const navRef = useRef<HTMLElement>(null)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const clearTimer = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current)
      closeTimer.current = null
    }
  }

  const closeAll = () => {
    clearTimer()
    setOpenMenu(null)
  }

  const handleEnter = (key: Exclude<MenuKey, null>) => {
    clearTimer()
    setOpenMenu(key)
  }

  const handleLeave = () => {
    clearTimer()
    closeTimer.current = setTimeout(() => {
      setOpenMenu(null)
    }, 120)
  }

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        closeAll()
      }
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeAll()
    }
    document.addEventListener("mousedown", onPointerDown)
    document.addEventListener("keydown", onKeyDown)
    return () => {
      clearTimer()
      document.removeEventListener("mousedown", onPointerDown)
      document.removeEventListener("keydown", onKeyDown)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const isServicesActive = pathname === "/services" || pathname.startsWith("/services/")
  const isIndustriesActive = pathname === "/industries" || pathname.startsWith("/industries/")
  const isCompanyActive =
    pathname === "/about" || pathname.startsWith("/work") || pathname.startsWith("/blog")
  const isContactActive = pathname === "/contact"

  return (
    <nav ref={navRef} aria-label="Main" className="hidden items-center gap-1 lg:flex xl:gap-2">
      {/* 1. Services Mega Menu */}
      <div onMouseEnter={() => handleEnter("services")} onMouseLeave={handleLeave}>
        <button
          type="button"
          aria-expanded={openMenu === "services"}
          aria-haspopup="menu"
          onClick={() => setOpenMenu((m) => (m === "services" ? null : "services"))}
          className={cn(
            navTriggerClass,
            (openMenu === "services" || isServicesActive) && "bg-[#E6F1EA]/80 text-[#0F6B52]",
          )}
        >
          Services
          <ChevronDown
            aria-hidden
            className={cn(
              "size-3.5 text-[#4F5D57] transition-transform duration-200",
              openMenu === "services" && "rotate-180 text-[#0F6B52]",
            )}
          />
        </button>

        {openMenu === "services" && (
          <div
            role="menu"
            className="mega-menu absolute top-full left-1/2 z-50 w-[88vw] max-w-[75rem] -translate-x-1/2 before:absolute before:-top-2 before:inset-x-0 before:h-2 sm:w-[86vw] lg:w-[84vw]"
          >
            <div className="relative isolate overflow-hidden rounded-[14px] border border-[#1C4A3D] bg-[#0A2620] text-[#F7F5EE] shadow-[0_32px_80px_-20px_rgb(7_28_23/0.85)]">
              <NeuralCanvas
                density={0.55}
                className="pointer-events-none -z-10 [mask-image:radial-gradient(ellipse_at_center,black_45%,transparent_100%)] opacity-45"
              />
              <div className="grid lg:grid-cols-[31%_69%]">
                {/* Left Panel: Brand Introduction */}
                <div className="flex flex-col justify-between border-b border-[#1C4A3D] bg-[#0F3329]/65 px-6 py-5 lg:border-r lg:border-b-0 lg:px-8 lg:py-6">
                  <div>
                    <p className="text-[0.6875rem] font-semibold tracking-[0.12em] text-[#F0C75E] uppercase">
                      INDEMANDLABS · SERVICES
                    </p>
                    <h3 className="mt-2 text-lg leading-snug font-bold text-[#F7F5EE] lg:text-xl">
                      Intelligent Solutions. Real Business Impact.
                    </h3>
                    <p className="mt-2 text-[0.8125rem] leading-relaxed text-[#B4C4BC]">
                      AI, automation and digital technologies engineered to help businesses operate
                      smarter and grow faster.
                    </p>
                    <ServicesPanelVisual />
                  </div>

                  <div className="mt-4">
                    <Link
                      href="/services"
                      role="menuitem"
                      onClick={closeAll}
                      className="group inline-flex items-center gap-2 text-sm font-semibold text-[#F0C75E] transition-colors hover:text-[#F7F5EE]"
                    >
                      Discover Our Services
                      <ArrowRight
                        aria-hidden
                        className="size-4 transition-transform duration-150 group-hover:translate-x-1"
                      />
                    </Link>
                  </div>
                </div>

                {/* Right Panel: 2-Column Capabilities */}
                <div className="px-5 py-5 lg:px-6 lg:py-6">
                  <p className="mb-3.5 text-[0.6875rem] font-semibold tracking-[0.12em] text-[#B4C4BC] uppercase">
                    OUR CAPABILITIES
                  </p>
                  <ul className="grid gap-x-6 gap-y-2.5 md:grid-cols-2">
                    {headerServicesNav.map((item) => {
                      const Icon = serviceIconMap[item.iconSlug] ?? Bot
                      return (
                        <li key={item.label} role="none">
                          <Link
                            href={item.href}
                            role="menuitem"
                            onClick={closeAll}
                            className="group flex items-start gap-3 rounded-lg px-3 py-2.5 transition-colors duration-150 hover:bg-[#0F3329]/85"
                          >
                            <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg border border-[#1C4A3D] bg-[#164336] text-[#8FE0BF] transition-colors duration-150 group-hover:border-[#0F6B52] group-hover:bg-[#0F6B52] group-hover:text-white">
                              <Icon aria-hidden className="size-4" strokeWidth={2} />
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="flex items-center gap-1.5 text-[0.9375rem] font-semibold text-[#F7F5EE] transition-colors group-hover:text-[#F0C75E]">
                                <span>{item.label}</span>
                                <ArrowRight
                                  aria-hidden
                                  className="size-3.5 -translate-x-1 opacity-0 transition-all duration-150 group-hover:translate-x-0 group-hover:opacity-100"
                                />
                              </span>
                              <span className="mt-0.5 block text-[0.8125rem] leading-snug text-[#B4C4BC]">
                                {item.description}
                              </span>
                            </span>
                          </Link>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              </div>

              <BottomStrip
                heading="Intelligence at the core of everything we build."
                text="Helping businesses simplify operations, improve efficiency and accelerate growth."
              />
            </div>
          </div>
        )}
      </div>

      {/* 2. Industries Mega Menu */}
      <div onMouseEnter={() => handleEnter("industries")} onMouseLeave={handleLeave}>
        <button
          type="button"
          aria-expanded={openMenu === "industries"}
          aria-haspopup="menu"
          onClick={() => setOpenMenu((m) => (m === "industries" ? null : "industries"))}
          className={cn(
            navTriggerClass,
            (openMenu === "industries" || isIndustriesActive) &&
              "bg-[#E6F1EA]/80 text-[#0F6B52]",
          )}
        >
          Industries
          <ChevronDown
            aria-hidden
            className={cn(
              "size-3.5 text-[#4F5D57] transition-transform duration-200",
              openMenu === "industries" && "rotate-180 text-[#0F6B52]",
            )}
          />
        </button>

        {openMenu === "industries" && (
          <div
            role="menu"
            className="mega-menu absolute top-full left-1/2 z-50 w-[88vw] max-w-[75rem] -translate-x-1/2 before:absolute before:-top-2 before:inset-x-0 before:h-2 sm:w-[86vw] lg:w-[84vw]"
          >
            <div className="relative isolate overflow-hidden rounded-[14px] border border-[#1C4A3D] bg-[#0A2620] text-[#F7F5EE] shadow-[0_32px_80px_-20px_rgb(7_28_23/0.85)]">
              <NeuralCanvas
                density={0.55}
                className="pointer-events-none -z-10 [mask-image:radial-gradient(ellipse_at_center,black_45%,transparent_100%)] opacity-45"
              />
              <div className="grid lg:grid-cols-[31%_69%]">
                {/* Left Panel */}
                <div className="flex flex-col justify-between border-b border-[#1C4A3D] bg-[#0F3329]/65 px-6 py-5 lg:border-r lg:border-b-0 lg:px-8 lg:py-6">
                  <div>
                    <p className="text-[0.6875rem] font-semibold tracking-[0.12em] text-[#F0C75E] uppercase">
                      INDEMANDLABS · INDUSTRIES
                    </p>
                    <h3 className="mt-2 text-lg leading-snug font-bold text-[#F7F5EE] lg:text-xl">
                      Technology Built Around Your Industry.
                    </h3>
                    <p className="mt-2 text-[0.8125rem] leading-relaxed text-[#B4C4BC]">
                      Purpose-driven digital solutions designed around the unique challenges of
                      different industries.
                    </p>
                    <IndustriesPanelVisual />
                  </div>

                  <div className="mt-4">
                    <Link
                      href="/industries"
                      role="menuitem"
                      onClick={closeAll}
                      className="group inline-flex items-center gap-2 text-sm font-semibold text-[#F0C75E] transition-colors hover:text-[#F7F5EE]"
                    >
                      Explore Our Industries
                      <ArrowRight
                        aria-hidden
                        className="size-4 transition-transform duration-150 group-hover:translate-x-1"
                      />
                    </Link>
                  </div>
                </div>

                {/* Right Panel: 8 Industries Grid */}
                <div className="px-5 py-5 lg:px-6 lg:py-6">
                  <p className="mb-3.5 text-[0.6875rem] font-semibold tracking-[0.12em] text-[#B4C4BC] uppercase">
                    INDUSTRIES WE EMPOWER
                  </p>
                  <ul className="grid gap-x-5 gap-y-2 sm:grid-cols-2 xl:grid-cols-4">
                    {headerIndustriesNav.map((item) => {
                      const Icon = industryIconMap[item.label] ?? Building2
                      return (
                        <li key={item.label} role="none">
                          <Link
                            href={item.href}
                            role="menuitem"
                            onClick={closeAll}
                            className="group flex h-full flex-col justify-start rounded-lg px-2.5 py-2.5 transition-colors duration-150 hover:bg-[#0F3329]/85"
                          >
                            <div className="flex items-center gap-2.5">
                              <span className="grid size-8 shrink-0 place-items-center rounded-lg border border-[#1C4A3D] bg-[#164336] text-[#8FE0BF] transition-colors duration-150 group-hover:border-[#0F6B52] group-hover:bg-[#0F6B52] group-hover:text-white">
                                <Icon aria-hidden className="size-4" strokeWidth={2} />
                              </span>
                              <span className="text-[0.875rem] font-semibold text-[#F7F5EE] transition-colors group-hover:text-[#F0C75E]">
                                {item.label}
                              </span>
                            </div>
                            <span className="mt-1.5 block text-xs leading-snug text-[#B4C4BC]">
                              {item.description}
                            </span>
                          </Link>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              </div>

              <BottomStrip
                heading="Industry knowledge meets intelligent technology."
                text="Building digital experiences that solve real-world business challenges."
              />
            </div>
          </div>
        )}
      </div>

      {/* 3. Company Mega Menu */}
      <div onMouseEnter={() => handleEnter("company")} onMouseLeave={handleLeave}>
        <button
          type="button"
          aria-expanded={openMenu === "company"}
          aria-haspopup="menu"
          onClick={() => setOpenMenu((m) => (m === "company" ? null : "company"))}
          className={cn(
            navTriggerClass,
            (openMenu === "company" || isCompanyActive) && "bg-[#E6F1EA]/80 text-[#0F6B52]",
          )}
        >
          Company
          <ChevronDown
            aria-hidden
            className={cn(
              "size-3.5 text-[#4F5D57] transition-transform duration-200",
              openMenu === "company" && "rotate-180 text-[#0F6B52]",
            )}
          />
        </button>

        {openMenu === "company" && (
          <div
            role="menu"
            className="mega-menu absolute top-full left-1/2 z-50 w-[88vw] max-w-[75rem] -translate-x-1/2 before:absolute before:-top-2 before:inset-x-0 before:h-2 sm:w-[86vw] lg:w-[84vw]"
          >
            <div className="relative isolate overflow-hidden rounded-[14px] border border-[#1C4A3D] bg-[#0A2620] text-[#F7F5EE] shadow-[0_32px_80px_-20px_rgb(7_28_23/0.85)]">
              <NeuralCanvas
                density={0.55}
                className="pointer-events-none -z-10 [mask-image:radial-gradient(ellipse_at_center,black_45%,transparent_100%)] opacity-45"
              />
              <div className="grid lg:grid-cols-[31%_69%]">
                {/* Left Panel */}
                <div className="flex flex-col justify-between border-b border-[#1C4A3D] bg-[#0F3329]/65 px-6 py-5 lg:border-r lg:border-b-0 lg:px-8 lg:py-6">
                  <div>
                    <p className="text-[0.6875rem] font-semibold tracking-[0.12em] text-[#F0C75E] uppercase">
                      INDEMANDLABS · COMPANY
                    </p>
                    <h3 className="mt-2 text-lg leading-snug font-bold text-[#F7F5EE] lg:text-xl">
                      Meet the People and Vision Behind the Technology.
                    </h3>
                    <p className="mt-2 text-[0.8125rem] leading-relaxed text-[#B4C4BC]">
                      Discover our approach, explore our work and learn how we create meaningful
                      digital impact.
                    </p>
                    <CompanyPanelVisual />
                  </div>

                  <div className="mt-4">
                    <Link
                      href="/about"
                      role="menuitem"
                      onClick={closeAll}
                      className="group inline-flex items-center gap-2 text-sm font-semibold text-[#F0C75E] transition-colors hover:text-[#F7F5EE]"
                    >
                      Discover InDemandLabs
                      <ArrowRight
                        aria-hidden
                        className="size-4 transition-transform duration-150 group-hover:translate-x-1"
                      />
                    </Link>
                  </div>
                </div>

                {/* Right Panel: Company Links + Integrated Global Presence Selector */}
                <div className="px-5 py-5 lg:px-6 lg:py-6">
                  <p className="mb-3.5 text-[0.6875rem] font-semibold tracking-[0.12em] text-[#B4C4BC] uppercase">
                    GET TO KNOW US
                  </p>
                  <ul className="grid gap-x-6 gap-y-2.5 md:grid-cols-2">
                    {headerCompanyNav.map((item) => {
                      const Icon = companyIconMap[item.label] ?? Users
                      return (
                        <li key={item.label} role="none">
                          <div className="rounded-lg px-3 py-2.5 transition-colors duration-150 hover:bg-[#0F3329]/85">
                            <Link
                              href={item.href}
                              role="menuitem"
                              onClick={closeAll}
                              className="group flex items-start gap-3"
                            >
                              <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg border border-[#1C4A3D] bg-[#164336] text-[#8FE0BF] transition-colors duration-150 group-hover:border-[#0F6B52] group-hover:bg-[#0F6B52] group-hover:text-white">
                                <Icon aria-hidden className="size-4" strokeWidth={2} />
                              </span>
                              <span className="min-w-0 flex-1">
                                <span className="flex items-center gap-1.5 text-[0.9375rem] font-semibold text-[#F7F5EE] transition-colors group-hover:text-[#F0C75E]">
                                  <span>{item.label}</span>
                                  <ArrowRight
                                    aria-hidden
                                    className="size-3.5 -translate-x-1 opacity-0 transition-all duration-150 group-hover:translate-x-0 group-hover:opacity-100"
                                  />
                                </span>
                                <span className="mt-0.5 block text-[0.8125rem] leading-snug text-[#B4C4BC]">
                                  {item.description}
                                </span>
                              </span>
                            </Link>

                            {/* Integrated Global Presence Country Selector */}
                            {item.children && (
                              <div className="mt-2.5 ml-11 flex flex-wrap gap-1.5 border-t border-[#1C4A3D] pt-2">
                                {item.children.map((country) => (
                                  <Link
                                    key={country.label}
                                    href={country.href}
                                    role="menuitem"
                                    onClick={closeAll}
                                    className="inline-flex items-center gap-1.5 rounded-md border border-[#1C4A3D] bg-[#071C17] px-2.5 py-1 text-xs font-medium text-[#F7F5EE] transition-colors hover:border-[#F0C75E] hover:bg-[#164336] hover:text-[#F0C75E]"
                                  >
                                    <MapPin aria-hidden className="size-3 text-[#F0C75E]" />
                                    {country.label}
                                  </Link>
                                ))}
                              </div>
                            )}
                          </div>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              </div>

              <BottomStrip
                heading="Building Intelligence. Creating Impact."
                text="Driven by innovation, powered by technology and focused on business outcomes."
              />
            </div>
          </div>
        )}
      </div>

      {/* 4. Contact Us */}
      <Link
        href="/contact"
        aria-current={isContactActive ? "page" : undefined}
        className={cn(
          navTriggerClass,
          isContactActive && "bg-[#E6F1EA]/80 text-[#0F6B52]",
        )}
      >
        Contact Us
      </Link>
    </nav>
  )
}
