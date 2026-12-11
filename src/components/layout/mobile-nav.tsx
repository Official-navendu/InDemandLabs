"use client"

import {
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
  Menu,
  Plane,
  Scale,
  ShoppingBag,
  Smartphone,
  TrendingUp,
  Truck,
  Users,
  X,
  type LucideIcon,
} from "lucide-react"
import Link from "next/link"
import { Dialog } from "radix-ui"
import { useState } from "react"

import { Logo } from "@/components/brand/logo"
import { buttonVariants } from "@/components/ui/button"
import { headerCompanyNav, headerIndustriesNav, headerServicesNav } from "@/config/navigation"
import { siteConfig } from "@/config/site"
import { cn } from "@/lib/utils"

type SectionKey = "services" | "industries" | "company" | null

const serviceIconMap: Record<string, LucideIcon> = {
  "ai-automation": Bot,
  websites: Globe,
  "mobile-apps": Smartphone,
  "digital-marketing": TrendingUp,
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

export function MobileNav() {
  const [open, setOpen] = useState(false)
  const [expanded, setExpanded] = useState<SectionKey>(null)
  const [globalExpanded, setGlobalExpanded] = useState(false)

  const close = () => {
    setOpen(false)
    setExpanded(null)
    setGlobalExpanded(false)
  }

  const toggle = (key: Exclude<SectionKey, null>) => {
    setExpanded((prev) => (prev === key ? null : key))
  }

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger
        className={buttonVariants({
          variant: "ghost",
          size: "icon",
          className: "size-10 text-[#0A2620] hover:bg-[#E6F1EA] lg:hidden",
        })}
        aria-label="Open menu"
      >
        <Menu aria-hidden className="!size-6" />
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="drawer-overlay fixed inset-0 z-50 bg-[rgba(7,28,23,0.65)] lg:hidden" />
        <Dialog.Content
          className="drawer-panel fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col overflow-x-hidden overflow-y-auto bg-[#0A2620] text-[#F7F5EE] lg:hidden"
          aria-describedby={undefined}
        >
          <div className="container-page flex h-[4.75rem] shrink-0 items-center justify-between border-b border-[#1C4A3D]">
            <Link href="/" onClick={close} aria-label="InDemand Labs — home">
              <Logo variant="white" className="h-11 w-auto" taglineClassName="text-[10px] tracking-[-0.015em]" />
            </Link>
            <Dialog.Close
              className={buttonVariants({
                variant: "ghost",
                size: "icon",
                className: "text-[#F7F5EE] hover:bg-[#164336]",
              })}
              aria-label="Close menu"
            >
              <X aria-hidden className="!size-5" />
            </Dialog.Close>
          </div>
          <Dialog.Title className="sr-only">Site menu</Dialog.Title>

          <nav aria-label="Mobile" className="container-page flex-1 divide-y divide-[#1C4A3D] py-4">
            {/* Services Accordion */}
            <div className="py-1">
              <button
                type="button"
                aria-expanded={expanded === "services"}
                onClick={() => toggle("services")}
                className="flex min-h-12 w-full items-center justify-between text-left text-base font-semibold text-[#F7F5EE]"
              >
                <span>Services</span>
                <ChevronDown
                  aria-hidden
                  className={cn(
                    "size-4 text-[#B4C4BC] transition-transform duration-200",
                    expanded === "services" && "rotate-180 text-[#F0C75E]",
                  )}
                />
              </button>
              {expanded === "services" && (
                <ul className="space-y-1 pb-3">
                  {headerServicesNav.map((item) => {
                    const Icon = serviceIconMap[item.iconSlug] ?? Bot
                    return (
                      <li key={item.label}>
                        <Link
                          href={item.href}
                          onClick={close}
                          className="flex items-start gap-3 rounded-xl px-3 py-2.5 text-[0.9375rem] font-medium text-[#F7F5EE] hover:bg-[#0F3329] hover:text-[#F0C75E]"
                        >
                          <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg border border-[#1C4A3D] bg-[#164336] text-[#8FE0BF]">
                            <Icon aria-hidden className="size-4" strokeWidth={2} />
                          </span>
                          <span>
                            <span className="block">{item.label}</span>
                            <span className="mt-0.5 block text-xs text-[#B4C4BC]">
                              {item.description}
                            </span>
                          </span>
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              )}
            </div>

            {/* Industries Accordion */}
            <div className="py-1">
              <button
                type="button"
                aria-expanded={expanded === "industries"}
                onClick={() => toggle("industries")}
                className="flex min-h-12 w-full items-center justify-between text-left text-base font-semibold text-[#F7F5EE]"
              >
                <span>Industries</span>
                <ChevronDown
                  aria-hidden
                  className={cn(
                    "size-4 text-[#B4C4BC] transition-transform duration-200",
                    expanded === "industries" && "rotate-180 text-[#F0C75E]",
                  )}
                />
              </button>
              {expanded === "industries" && (
                <ul className="space-y-1 pb-3">
                  {headerIndustriesNav.map((item) => {
                    const Icon = industryIconMap[item.label] ?? Building2
                    return (
                      <li key={item.label}>
                        <Link
                          href={item.href}
                          onClick={close}
                          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[0.9375rem] font-medium text-[#F7F5EE] hover:bg-[#0F3329] hover:text-[#F0C75E]"
                        >
                          <span className="grid size-8 shrink-0 place-items-center rounded-lg border border-[#1C4A3D] bg-[#164336] text-[#8FE0BF]">
                            <Icon aria-hidden className="size-4" strokeWidth={2} />
                          </span>
                          <span>{item.label}</span>
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              )}
            </div>

            {/* Company Accordion */}
            <div className="py-1">
              <button
                type="button"
                aria-expanded={expanded === "company"}
                onClick={() => toggle("company")}
                className="flex min-h-12 w-full items-center justify-between text-left text-base font-semibold text-[#F7F5EE]"
              >
                <span>Company</span>
                <ChevronDown
                  aria-hidden
                  className={cn(
                    "size-4 text-[#B4C4BC] transition-transform duration-200",
                    expanded === "company" && "rotate-180 text-[#F0C75E]",
                  )}
                />
              </button>
              {expanded === "company" && (
                <ul className="space-y-1 pb-3">
                  {headerCompanyNav.map((item) => {
                    const Icon = companyIconMap[item.label] ?? Users
                    if (item.children) {
                      return (
                        <li key={item.label}>
                          <button
                            type="button"
                            aria-expanded={globalExpanded}
                            onClick={() => setGlobalExpanded((o) => !o)}
                            className="flex min-h-11 w-full items-center justify-between rounded-xl px-3 py-2 text-left text-[0.9375rem] font-medium text-[#F7F5EE] hover:bg-[#0F3329] hover:text-[#F0C75E]"
                          >
                            <span className="flex items-center gap-3">
                              <span className="grid size-8 shrink-0 place-items-center rounded-lg border border-[#1C4A3D] bg-[#164336] text-[#8FE0BF]">
                                <Icon aria-hidden className="size-4" strokeWidth={2} />
                              </span>
                              <span>{item.label}</span>
                            </span>
                            <ChevronDown
                              aria-hidden
                              className={cn(
                                "size-4 text-[#B4C4BC] transition-transform duration-200",
                                globalExpanded && "rotate-180 text-[#F0C75E]",
                              )}
                            />
                          </button>
                          {globalExpanded && (
                            <ul className="mt-1 ml-5 space-y-1 border-l border-[#1C4A3D] pl-3">
                              {item.children.map((country) => (
                                <li key={country.label}>
                                  <Link
                                    href={country.href}
                                    onClick={close}
                                    className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-[#B4C4BC] hover:bg-[#0F3329] hover:text-[#F0C75E]"
                                  >
                                    <MapPin aria-hidden className="size-3.5 text-[#F0C75E]" />
                                    {country.label}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          )}
                        </li>
                      )
                    }

                    return (
                      <li key={item.label}>
                        <Link
                          href={item.href}
                          onClick={close}
                          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[0.9375rem] font-medium text-[#F7F5EE] hover:bg-[#0F3329] hover:text-[#F0C75E]"
                        >
                          <span className="grid size-8 shrink-0 place-items-center rounded-lg border border-[#1C4A3D] bg-[#164336] text-[#8FE0BF]">
                            <Icon aria-hidden className="size-4" strokeWidth={2} />
                          </span>
                          <span>{item.label}</span>
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              )}
            </div>

            {/* Contact Us */}
            <div className="py-1">
              <Link
                href="/contact"
                onClick={close}
                className="flex min-h-12 items-center text-base font-semibold text-[#F7F5EE] hover:text-[#F0C75E]"
              >
                Contact Us
              </Link>
            </div>
          </nav>

          <div className="container-page shrink-0 space-y-4 border-t border-[#1C4A3D] bg-[#071C17] py-6">
            <Link
              href="/book-consultation"
              onClick={close}
              className={buttonVariants({
                size: "lg",
                className: "w-full bg-[#0F6B52] text-white hover:bg-[#0B4A3A]",
              })}
            >
              Book a Consultation
            </Link>
            <p className="text-center text-sm text-[#B4C4BC]">
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="underline underline-offset-4 hover:text-[#F0C75E]"
              >
                {siteConfig.contact.email}
              </a>
            </p>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
