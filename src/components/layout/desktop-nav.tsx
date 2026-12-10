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
import { useEffect, useRef, useState, type ReactNode } from "react"

import { NeuralCanvas } from "@/components/brand/neural-canvas"
import {
  headerCompanyNav,
  headerIndustriesNav,
  headerServicesNav,
  type NavLink,
} from "@/config/navigation"
import { cn } from "@/lib/utils"

type MenuKey = "services" | "industries" | "company"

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

/* ── Shared mega-menu building blocks (Services, Industries, Company) ── */

type MenuItem = {
  label: string
  href: string
  description: string
  icon: LucideIcon
  children?: readonly NavLink[]
}

type MenuPanel = {
  eyebrow: string
  heading: string
  text?: string
  cta: { label: string; href: string }
  link: { label: string; href: string }
}

/** Left panel: two-column list of icon + title + description links. */
function MenuItems({ items, onNavigate }: { items: MenuItem[]; onNavigate: () => void }) {
  return (
    <ul className="grid gap-1.5 p-3 md:grid-cols-2 lg:p-4">
      {items.map(({ label, href, description, icon: Icon, children }) => (
        <li key={label} role="none">
          <div className="group rounded-xl transition-colors duration-200 hover:bg-[#F3EFE4] has-[:focus-visible]:bg-[#F3EFE4]">
            <Link
              href={href}
              role="menuitem"
              onClick={onNavigate}
              className="flex items-start gap-4 rounded-xl px-4 py-3.5 outline-none focus-visible:ring-2 focus-visible:ring-[#0F6B52]"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-[#E6F1EA] bg-[#F1F7F3] text-[#0F6B52] shadow-[0_6px_14px_-8px_rgb(15_107_82/0.45)] transition-colors duration-200 group-hover:bg-white">
                <Icon aria-hidden className="size-[1.125rem]" strokeWidth={1.9} />
              </span>
              <span className="min-w-0 flex-1 pt-0.5">
                <span className="block text-[1.0625rem] leading-snug font-semibold text-[#0A2620]">
                  {label}
                </span>
                <span className="mt-1 block text-[0.875rem] leading-snug text-[#4F5D57]">
                  {description}
                </span>
              </span>
            </Link>

            {children && (
              <div className="ml-[4.75rem] flex flex-wrap gap-1.5 pr-4 pb-3.5">
                {children.map((child) => (
                  <Link
                    key={child.label}
                    href={child.href}
                    role="menuitem"
                    onClick={onNavigate}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#E7E2D4] bg-[#FAF8F2] px-2.5 py-1 text-xs font-medium text-[#0A2620] transition-colors duration-200 hover:border-[#0F6B52] hover:text-[#0F6B52] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0F6B52]"
                  >
                    <MapPin aria-hidden className="size-3 text-[#D4A537]" />
                    {child.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </li>
      ))}
    </ul>
  )
}

/**
 * Right panel: light cream by default; turns deep emerald with light text while
 * hovered or while keyboard focus is inside it.
 */
function MenuAside({ panel, onNavigate }: { panel: MenuPanel; onNavigate: () => void }) {
  return (
    <div className="group/aside flex flex-col justify-between gap-8 border-t border-[#E7E2D4] bg-[#F3EFE4]/85 p-7 transition-colors duration-300 hover:bg-[#0B4A3A] has-[:focus-visible]:bg-[#0B4A3A] lg:border-t-0 lg:border-l">
      <div>
        <p className="text-sm font-semibold text-[#4F5D57] transition-colors duration-300 group-hover/aside:text-[#B4C4BC] group-has-[:focus-visible]/aside:text-[#B4C4BC]">
          {panel.eyebrow}
        </p>
        <p className="mt-2.5 text-[1.5rem] leading-tight font-bold tracking-tight text-[#0A2620] transition-colors duration-300 group-hover/aside:text-white group-has-[:focus-visible]/aside:text-white">
          {panel.heading}
        </p>
        {panel.text && (
          <p className="mt-3 text-[0.875rem] leading-relaxed text-[#4F5D57] transition-colors duration-300 group-hover/aside:text-[#D7E3DC] group-has-[:focus-visible]/aside:text-[#D7E3DC]">
            {panel.text}
          </p>
        )}
      </div>

      <div className="flex flex-col items-start gap-3">
        <Link
          href={panel.cta.href}
          role="menuitem"
          onClick={onNavigate}
          className="group/cta inline-flex items-center gap-2 rounded-full bg-[#0B4A3A] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-300 group-hover/aside:bg-[#D4A537] group-hover/aside:text-[#0A2620] group-has-[:focus-visible]/aside:bg-[#D4A537] group-has-[:focus-visible]/aside:text-[#0A2620] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          {panel.cta.label}
          <ArrowRight
            aria-hidden
            className="size-4 transition-transform duration-200 group-hover/cta:translate-x-0.5"
          />
        </Link>
        <Link
          href={panel.link.href}
          role="menuitem"
          onClick={onNavigate}
          className="text-sm font-semibold text-[#0A2620] underline decoration-[#0F6B52] decoration-2 underline-offset-4 transition-colors duration-300 group-hover/aside:text-white group-hover/aside:decoration-[#D4A537] group-has-[:focus-visible]/aside:text-white group-has-[:focus-visible]/aside:decoration-[#D4A537] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          {panel.link.label}
        </Link>
      </div>
    </div>
  )
}

function MegaMenu({
  items,
  panel,
  onNavigate,
}: {
  items: MenuItem[]
  panel: MenuPanel
  onNavigate: () => void
}) {
  return (
    <div
      role="menu"
      className="mega-menu absolute top-full left-1/2 z-50 w-[88vw] max-w-[75rem] -translate-x-1/2 pt-2 sm:w-[86vw] lg:w-[84vw]"
    >
      <div className="relative isolate grid overflow-hidden rounded-[18px] border border-[#E7E2D4] bg-white shadow-[0_24px_60px_-28px_rgb(10_38_32/0.35)] lg:grid-cols-[2fr_1fr]">
        {/* Same living neural-network backdrop as the footer, recoloured for the light panel */}
        <NeuralCanvas
          density={0.6}
          rgb="15 107 82"
          pulseRgb="212 165 55"
          className="-z-10 [mask-image:linear-gradient(to_bottom,transparent,black_60%)] opacity-40"
        />
        <MenuItems items={items} onNavigate={onNavigate} />
        <MenuAside panel={panel} onNavigate={onNavigate} />
      </div>
    </div>
  )
}

/* ── Menu content (links come from the shared navigation config) ── */

const servicesItems: MenuItem[] = headerServicesNav.map((item) => ({
  ...item,
  icon: serviceIconMap[item.iconSlug] ?? Bot,
}))

const industriesItems: MenuItem[] = headerIndustriesNav.map((item) => ({
  ...item,
  icon: industryIconMap[item.label] ?? Building2,
}))

const companyItems: MenuItem[] = headerCompanyNav.map((item) => ({
  ...item,
  icon: companyIconMap[item.label] ?? Users,
}))

const servicesPanel: MenuPanel = {
  eyebrow: "InDemandLabs · Services",
  heading: "Intelligent Solutions. Real Business Impact.",
  text: "AI, automation and digital technologies engineered to help businesses operate smarter and grow faster.",
  cta: { label: "Discover Our Services", href: "/services" },
  link: { label: "Book a consultation", href: "/book-consultation" },
}

const industriesPanel: MenuPanel = {
  eyebrow: "InDemandLabs · Industries",
  heading: "Technology Built Around Your Industry.",
  text: "Purpose-driven digital solutions designed around the unique challenges of different industries.",
  cta: { label: "Explore Our Industries", href: "/industries" },
  link: { label: "Talk to us", href: "/contact" },
}

const companyPanel: MenuPanel = {
  eyebrow: "InDemandLabs · Company",
  heading: "Meet the People and Vision Behind the Technology.",
  text: "Discover our approach, explore our work and learn how we create meaningful digital impact.",
  cta: { label: "Discover InDemandLabs", href: "/about" },
  link: { label: "Contact us", href: "/contact" },
}

const menus: Record<MenuKey, { label: string; items: MenuItem[]; panel: MenuPanel }> = {
  services: { label: "Services", items: servicesItems, panel: servicesPanel },
  industries: { label: "Industries", items: industriesItems, panel: industriesPanel },
  company: { label: "Company", items: companyItems, panel: companyPanel },
}

export function DesktopNav() {
  const pathname = usePathname()
  const [openMenu, setOpenMenu] = useState<MenuKey | null>(null)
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

  const handleEnter = (key: MenuKey) => {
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

  const activeMenu: Record<MenuKey, boolean> = {
    services: pathname === "/services" || pathname.startsWith("/services/"),
    industries: pathname === "/industries" || pathname.startsWith("/industries/"),
    company:
      pathname === "/about" ||
      pathname === "/global-presence" ||
      pathname.startsWith("/work") ||
      pathname.startsWith("/blog"),
  }
  const isContactActive = pathname === "/contact"

  const renderMenu = (key: MenuKey): ReactNode => {
    const menu = menus[key]
    const isOpen = openMenu === key
    return (
      <div key={key} onMouseEnter={() => handleEnter(key)} onMouseLeave={handleLeave}>
        <button
          type="button"
          aria-expanded={isOpen}
          aria-haspopup="menu"
          onClick={() => setOpenMenu((m) => (m === key ? null : key))}
          className={cn(
            navTriggerClass,
            (isOpen || activeMenu[key]) && "bg-[#E6F1EA]/80 text-[#0F6B52]",
          )}
        >
          {menu.label}
          <ChevronDown
            aria-hidden
            className={cn(
              "size-3.5 text-[#4F5D57] transition-transform duration-200",
              isOpen && "rotate-180 text-[#0F6B52]",
            )}
          />
        </button>

        {isOpen && <MegaMenu items={menu.items} panel={menu.panel} onNavigate={closeAll} />}
      </div>
    )
  }

  return (
    <nav ref={navRef} aria-label="Main" className="hidden items-center gap-1 lg:flex xl:gap-2">
      {renderMenu("services")}
      {renderMenu("industries")}
      {renderMenu("company")}

      <Link
        href="/contact"
        aria-current={isContactActive ? "page" : undefined}
        className={cn(navTriggerClass, isContactActive && "bg-[#E6F1EA]/80 text-[#0F6B52]")}
      >
        Contact Us
      </Link>
    </nav>
  )
}
