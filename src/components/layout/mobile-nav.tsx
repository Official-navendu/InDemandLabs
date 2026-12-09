"use client"

import { ArrowUpRight, Menu, X } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Dialog } from "radix-ui"
import { useState } from "react"

import { Logo } from "@/components/brand/logo"
import { buttonVariants } from "@/components/ui/button"
import { primaryNav } from "@/config/navigation"
import { industries } from "@/data/industries"
import { siteConfig } from "@/config/site"
import { services } from "@/data/services"

export function MobileNav() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  const current = (href: string) => (pathname === href ? "page" : undefined)

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger
        className={buttonVariants({
          variant: "ghost",
          size: "icon",
          className: "size-11 lg:hidden",
        })}
        aria-label="Open menu"
      >
        <Menu aria-hidden className="!size-6" />
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="drawer-overlay fixed inset-0 z-50 bg-[rgba(14,21,37,0.45)] lg:hidden" />
        <Dialog.Content
          className="drawer-panel fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col overflow-y-auto bg-background lg:hidden"
          aria-describedby={undefined}
        >
          <div className="container-page flex h-[4.5rem] shrink-0 items-center justify-between border-b sm:h-20">
            <Link href="/" onClick={close} aria-label="InDemand Labs — home">
              <Logo />
            </Link>
            <Dialog.Close
              className={buttonVariants({ variant: "ghost", size: "icon" })}
              aria-label="Close menu"
            >
              <X aria-hidden className="!size-5" />
            </Dialog.Close>
          </div>
          <Dialog.Title className="sr-only">Site menu</Dialog.Title>

          <nav aria-label="Mobile" className="container-page flex-1 py-6">
            <p className="eyebrow mb-2">Services</p>
            <ul className="mb-8">
              {services.map((s, i) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    onClick={close}
                    aria-current={current(`/services/${s.slug}`)}
                    className="flex items-baseline gap-3 border-b py-3"
                  >
                    <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
                    <span className="text-lg">{s.name}</span>
                  </Link>
                </li>
              ))}
            </ul>

            <p className="eyebrow mb-2">Industries</p>
            <ul className="mb-8">
              {industries.map((ind, i) => (
                <li key={ind.slug}>
                  <Link
                    href={`/industries/${ind.slug}`}
                    onClick={close}
                    aria-current={current(`/industries/${ind.slug}`)}
                    className="flex items-baseline gap-3 border-b py-3"
                  >
                    <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
                    <span className="text-lg">{ind.name}</span>
                  </Link>
                </li>
              ))}
            </ul>

            <ul className="space-y-1">
              {[
                { label: "All services", href: "/services" },
                { label: "All industries", href: "/industries" },
                ...primaryNav,
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={close}
                    aria-current={current(item.href)}
                    className="block py-1.5 font-display text-3xl aria-[current=page]:text-accent-text"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="container-page shrink-0 space-y-4 border-t py-6">
            <Link
              href="/contact"
              onClick={close}
              className={buttonVariants({ size: "lg", className: "w-full" })}
            >
              Start a project <ArrowUpRight aria-hidden />
            </Link>
            <p className="text-sm text-muted-foreground">
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="underline underline-offset-4"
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
