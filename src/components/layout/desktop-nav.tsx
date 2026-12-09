"use client"

import { ArrowRight, ChevronDown } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { NavigationMenu } from "radix-ui"
import { useState } from "react"

import { IconTile } from "@/components/brand/ai-visuals"
import { industryIcons } from "@/components/brand/industry-icons"
import { serviceIcons } from "@/components/brand/service-icons"
import { primaryNav } from "@/config/navigation"
import { industries } from "@/data/industries"
import { services } from "@/data/services"
import { cn } from "@/lib/utils"

const linkClass =
  "inline-flex h-11 items-center rounded-full px-3 text-base font-semibold xl:px-4 xl:text-[1.0625rem] text-foreground/70 transition-colors hover:bg-signal-soft hover:text-foreground aria-[current=page]:bg-signal-soft aria-[current=page]:text-accent-text data-[state=open]:bg-signal-soft data-[state=open]:text-foreground"

export function DesktopNav() {
  const pathname = usePathname()
  const [value, setValue] = useState("")
  const close = () => setValue("")
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`)

  return (
    <NavigationMenu.Root
      value={value}
      onValueChange={setValue}
      aria-label="Main"
      className="hidden lg:block"
    >
      <NavigationMenu.List className="flex items-center gap-0.5">
        <NavigationMenu.Item value="services">
          <NavigationMenu.Trigger
            className={cn(linkClass, "group gap-1", isActive("/services") && "text-foreground")}
          >
            Services
            <ChevronDown
              aria-hidden
              className="size-3.5 transition-transform duration-200 group-data-[state=open]:rotate-180"
            />
          </NavigationMenu.Trigger>

          {/* Rendered into the Viewport below, which spans the header container */}
          <NavigationMenu.Content>
            <div className="grid grid-cols-12">
              <ul className="col-span-8 grid grid-cols-2 gap-px p-3">
                {services.map((s) => (
                  <li key={s.slug}>
                    <NavigationMenu.Link asChild active={isActive(`/services/${s.slug}`)}>
                      <Link
                        href={`/services/${s.slug}`}
                        onClick={close}
                        className="group/item flex items-center gap-4 rounded-2xl p-4 transition-colors hover:bg-sunken focus-visible:bg-sunken data-[active]:bg-sunken"
                      >
                        <IconTile icon={serviceIcons[s.slug]} size="sm" />
                        <span>
                          <span className="flex items-center gap-1.5 font-display text-lg leading-7 font-bold">
                            {s.name}
                            <ArrowRight
                              aria-hidden
                              className="size-4 -translate-x-1 text-accent-text opacity-0 transition-all duration-200 group-hover/item:translate-x-0 group-hover/item:opacity-100"
                            />
                          </span>
                          <span className="mt-1 block text-sm leading-snug text-muted-foreground">
                            {s.blurb}
                          </span>
                        </span>
                      </Link>
                    </NavigationMenu.Link>
                  </li>
                ))}
              </ul>

              <div className="theme-ink col-span-4 flex flex-col justify-between gap-8 p-7">
                <div>
                  <p className="eyebrow">Not sure where to start?</p>
                  <p className="mt-3 font-display text-2xl leading-tight">
                    Pick what you&apos;re building and see a typical timeline.
                  </p>
                </div>
                <div className="flex flex-col items-start gap-3">
                  <NavigationMenu.Link asChild>
                    <Link
                      href="/#planner"
                      onClick={close}
                      className="bg-brand-gradient inline-flex h-10 items-center gap-2 rounded-full px-5 text-sm font-semibold text-white"
                    >
                      Open the project planner <ArrowRight aria-hidden className="size-4" />
                    </Link>
                  </NavigationMenu.Link>
                  <NavigationMenu.Link asChild>
                    <Link
                      href="/services"
                      onClick={close}
                      className="text-sm underline decoration-[var(--signal)] decoration-2 underline-offset-4"
                    >
                      View all services
                    </Link>
                  </NavigationMenu.Link>
                </div>
              </div>
            </div>
          </NavigationMenu.Content>
        </NavigationMenu.Item>

        <NavigationMenu.Item value="industries">
          <NavigationMenu.Trigger
            className={cn(linkClass, "group gap-1", isActive("/industries") && "text-foreground")}
          >
            Industries
            <ChevronDown
              aria-hidden
              className="size-3.5 transition-transform duration-200 group-data-[state=open]:rotate-180"
            />
          </NavigationMenu.Trigger>

          <NavigationMenu.Content>
            <div className="grid grid-cols-12">
              <ul className="col-span-8 grid grid-cols-2 gap-px p-3">
                {industries.map((ind) => (
                  <li key={ind.slug}>
                    <NavigationMenu.Link asChild active={isActive(`/industries/${ind.slug}`)}>
                      <Link
                        href={`/industries/${ind.slug}`}
                        onClick={close}
                        className="group/item flex items-center gap-4 rounded-2xl px-4 py-3 transition-colors hover:bg-sunken focus-visible:bg-sunken data-[active]:bg-sunken"
                      >
                        <IconTile icon={industryIcons[ind.slug]} size="sm" />
                        <span className="min-w-0">
                          <span className="flex items-center gap-1.5 font-display text-base leading-6 font-bold">
                            {ind.name}
                            <ArrowRight
                              aria-hidden
                              className="size-4 shrink-0 -translate-x-1 text-accent-text opacity-0 transition-all duration-200 group-hover/item:translate-x-0 group-hover/item:opacity-100"
                            />
                          </span>
                          <span className="mt-0.5 block text-sm leading-snug text-muted-foreground">
                            {ind.blurb}
                          </span>
                        </span>
                      </Link>
                    </NavigationMenu.Link>
                  </li>
                ))}
              </ul>

              <div className="theme-ink col-span-4 flex flex-col justify-between gap-8 p-7">
                <div>
                  <p className="eyebrow">Built around your industry</p>
                  <p className="mt-3 font-display text-2xl leading-tight">
                    Your industry isn&apos;t listed? We learn fast.
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    Tell us how your business runs and we&apos;ll show where software or AI saves
                    the most time.
                  </p>
                </div>
                <div className="flex flex-col items-start gap-3">
                  <NavigationMenu.Link asChild>
                    <Link
                      href="/contact"
                      onClick={close}
                      className="bg-brand-gradient inline-flex h-10 items-center gap-2 rounded-full px-5 text-sm font-semibold text-white"
                    >
                      Talk to us <ArrowRight aria-hidden className="size-4" />
                    </Link>
                  </NavigationMenu.Link>
                  <NavigationMenu.Link asChild>
                    <Link
                      href="/industries"
                      onClick={close}
                      className="text-sm underline decoration-[var(--signal)] decoration-2 underline-offset-4"
                    >
                      View all industries
                    </Link>
                  </NavigationMenu.Link>
                </div>
              </div>
            </div>
          </NavigationMenu.Content>
        </NavigationMenu.Item>

        {primaryNav.map((item) => (
          <NavigationMenu.Item key={item.href}>
            <NavigationMenu.Link asChild active={isActive(item.href)}>
              <Link
                href={item.href}
                className={linkClass}
                aria-current={isActive(item.href) ? "page" : undefined}
              >
                {item.label}
              </Link>
            </NavigationMenu.Link>
          </NavigationMenu.Item>
        ))}
      </NavigationMenu.List>

      {/* Root is unpositioned, so this anchors to the header's `relative` container */}
      <NavigationMenu.Viewport className="mega-menu absolute inset-x-4 top-full mt-3 overflow-hidden rounded-[1.75rem] border bg-surface shadow-[0_24px_48px_-24px_rgba(14,21,37,0.35)]" />
    </NavigationMenu.Root>
  )
}
