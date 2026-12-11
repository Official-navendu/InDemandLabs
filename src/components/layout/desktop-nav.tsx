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
import { NavigationMenu } from "radix-ui"
import { useState } from "react"

import { IconTile } from "@/components/brand/ai-visuals"
import { NeuralCanvas } from "@/components/brand/neural-canvas"
import {
  headerCompanyNav,
  headerIndustriesNav,
  headerServicesNav,
  type NavLink,
} from "@/config/navigation"
import { cn } from "@/lib/utils"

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

const linkClass =
  "inline-flex h-11 items-center rounded-full px-3 text-base font-semibold xl:px-4 xl:text-[1.0625rem] text-foreground/70 transition-colors hover:bg-signal-soft hover:text-foreground aria-[current=page]:bg-signal-soft aria-[current=page]:text-accent-text data-[state=open]:bg-signal-soft data-[state=open]:text-foreground"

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

type MenuKey = "services" | "industries" | "company"

const menus: Record<MenuKey, { label: string; items: MenuItem[]; panel: MenuPanel }> = {
  services: {
    label: "Services",
    items: headerServicesNav.map((i) => ({ ...i, icon: serviceIconMap[i.iconSlug] ?? Bot })),
    panel: {
      eyebrow: "Not sure where to start?",
      heading: "Intelligent solutions. Real business impact.",
      text: "AI, automation and digital technologies engineered to help businesses operate smarter and grow faster.",
      cta: { label: "Book a consultation", href: "/book-consultation" },
      link: { label: "View all services", href: "/services" },
    },
  },
  industries: {
    label: "Industries",
    items: headerIndustriesNav.map((i) => ({ ...i, icon: industryIconMap[i.label] ?? Building2 })),
    panel: {
      eyebrow: "Built around your industry",
      heading: "Your industry isn't listed? We learn fast.",
      text: "Tell us how your business runs and we'll show where software or AI saves the most time.",
      cta: { label: "Talk to us", href: "/contact" },
      link: { label: "View all industries", href: "/industries" },
    },
  },
  company: {
    label: "Company",
    items: headerCompanyNav.map((i) => ({ ...i, icon: companyIconMap[i.label] ?? Users })),
    panel: {
      eyebrow: "InDemand Labs",
      heading: "Meet the people and vision behind the technology.",
      text: "Discover our approach, explore our work and learn how we create meaningful digital impact.",
      cta: { label: "Discover InDemandLabs", href: "/about" },
      link: { label: "Contact us", href: "/contact" },
    },
  },
}

export function DesktopNav() {
  const pathname = usePathname()
  const [value, setValue] = useState("")
  const close = () => setValue("")

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`)

  const menuActive: Record<MenuKey, boolean> = {
    services: isActive("/services"),
    industries: isActive("/industries"),
    company:
      isActive("/about") || isActive("/global-presence") || isActive("/work") || isActive("/blog"),
  }

  return (
    <NavigationMenu.Root
      value={value}
      onValueChange={setValue}
      aria-label="Main"
      className="hidden lg:block"
    >
      <NavigationMenu.List className="flex items-center gap-0.5">
        {(Object.keys(menus) as MenuKey[]).map((key) => {
          const menu = menus[key]
          return (
            <NavigationMenu.Item key={key} value={key}>
              <NavigationMenu.Trigger
                className={cn(linkClass, "group gap-1", menuActive[key] && "text-foreground")}
              >
                {menu.label}
                <ChevronDown
                  aria-hidden
                  className="size-3.5 transition-transform duration-200 group-data-[state=open]:rotate-180"
                />
              </NavigationMenu.Trigger>

              {/* Rendered into the Viewport below, which spans the header container */}
              <NavigationMenu.Content>
                <div className="relative isolate grid grid-cols-12">
                  {/* Same living network-of-dots backdrop as the footer, recoloured for the light panel */}
                  <NeuralCanvas
                    density={0.8}
                    rgb="15 107 82"
                    pulseRgb="212 165 55"
                    className="-z-10 [mask-image:linear-gradient(to_bottom,rgb(0_0_0/0.35),black_45%)] opacity-90"
                  />
                  <ul className="col-span-8 grid grid-cols-2 gap-px p-3">
                    {menu.items.map((item) => (
                      <li key={item.label}>
                        <NavigationMenu.Link asChild active={isActive(item.href)}>
                          <Link
                            href={item.href}
                            onClick={close}
                            className="group/item flex items-center gap-4 rounded-2xl p-4 transition-colors hover:bg-sunken focus-visible:bg-sunken data-[active]:bg-sunken"
                          >
                            <IconTile icon={item.icon} size="sm" />
                            <span className="min-w-0">
                              <span className="flex items-center gap-1.5 font-display text-lg leading-7 font-bold">
                                {item.label}
                                <ArrowRight
                                  aria-hidden
                                  className="size-4 shrink-0 -translate-x-1 text-accent-text opacity-0 transition-all duration-200 group-hover/item:translate-x-0 group-hover/item:opacity-100"
                                />
                              </span>
                              <span className="mt-1 block text-sm leading-snug text-muted-foreground">
                                {item.description}
                              </span>
                            </span>
                          </Link>
                        </NavigationMenu.Link>

                        {item.children && (
                          <div className="-mt-2 flex flex-wrap gap-1.5 pr-4 pb-3 pl-[5rem]">
                            {item.children.map((child) => (
                              <NavigationMenu.Link asChild key={child.label}>
                                <Link
                                  href={child.href}
                                  onClick={close}
                                  className="inline-flex items-center gap-1.5 rounded-full border bg-surface px-2.5 py-1 text-xs font-medium text-foreground transition-colors hover:border-[var(--signal)] hover:text-accent-text"
                                >
                                  <MapPin aria-hidden className="size-3 text-accent-text" />
                                  {child.label}
                                </Link>
                              </NavigationMenu.Link>
                            ))}
                          </div>
                        )}
                      </li>
                    ))}
                  </ul>

                  <div className="theme-ink col-span-4 flex flex-col justify-between gap-8 p-7">
                    <div>
                      <p className="eyebrow">{menu.panel.eyebrow}</p>
                      <p className="mt-3 font-display text-2xl leading-tight">
                        {menu.panel.heading}
                      </p>
                      {menu.panel.text && (
                        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                          {menu.panel.text}
                        </p>
                      )}
                    </div>
                    <div className="flex flex-col items-start gap-3">
                      <NavigationMenu.Link asChild>
                        <Link
                          href={menu.panel.cta.href}
                          onClick={close}
                          className="bg-brand-gradient inline-flex h-10 items-center gap-2 rounded-full px-5 text-sm font-semibold text-white"
                        >
                          {menu.panel.cta.label} <ArrowRight aria-hidden className="size-4" />
                        </Link>
                      </NavigationMenu.Link>
                      <NavigationMenu.Link asChild>
                        <Link
                          href={menu.panel.link.href}
                          onClick={close}
                          className="text-sm underline decoration-[var(--signal)] decoration-2 underline-offset-4"
                        >
                          {menu.panel.link.label}
                        </Link>
                      </NavigationMenu.Link>
                    </div>
                  </div>
                </div>
              </NavigationMenu.Content>
            </NavigationMenu.Item>
          )
        })}

        <NavigationMenu.Item>
          <NavigationMenu.Link asChild active={isActive("/contact")}>
            <Link
              href="/contact"
              className={linkClass}
              aria-current={isActive("/contact") ? "page" : undefined}
            >
              Contact Us
            </Link>
          </NavigationMenu.Link>
        </NavigationMenu.Item>
      </NavigationMenu.List>

      {/* Root is unpositioned, so this anchors to the header's `relative` container */}
      <NavigationMenu.Viewport className="mega-menu absolute inset-x-4 top-full mt-2 overflow-hidden rounded-[1.75rem] border bg-surface shadow-[0_24px_48px_-24px_rgba(14,21,37,0.35)] sm:inset-x-6 lg:inset-x-8" />
    </NavigationMenu.Root>
  )
}
