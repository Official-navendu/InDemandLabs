import { Mail, Phone } from "lucide-react"
import Link from "next/link"

import { CookieSettingsButton } from "@/components/analytics/cookie-banner"
import { Logo } from "@/components/brand/logo"
import { NeuralCanvas } from "@/components/brand/neural-canvas"
import { footerNav, type NavLink } from "@/config/navigation"
import { siteConfig } from "@/config/site"
import { cn } from "@/lib/utils"

import { FooterMobileAccordions } from "./footer-mobile-accordions"

function FooterColumn({ title, links }: { title: string; links: readonly NavLink[] }) {
  return (
    <div>
      <h2 className="mb-4 text-sm font-bold text-[#F7F5EE]">{title}</h2>
      <ul className="space-y-2.5">
        {links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              className="text-sm font-medium text-[#B4C4BC] transition-colors hover:text-[#F0C75E]"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

function SocialIcons() {
  const { contact, socials } = siteConfig
  const items = [
    {
      name: "Facebook",
      href: socials.facebook,
      hoverClass: "hover:border-[#1877F2] hover:bg-[#1877F2] hover:text-white",
      svg: (
        <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden>
          <path d="M13.5 22v-8.2h2.7l.4-3.2h-3.1V8.6c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.2v2.4H7.7v3.2h2.7V22h3.1z" />
        </svg>
      ),
    },
    {
      name: "LinkedIn",
      href: socials.linkedin,
      hoverClass: "hover:border-[#0A66C2] hover:bg-[#0A66C2] hover:text-white",
      svg: (
        <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden>
          <path d="M6.9 8.5a1.9 1.9 0 1 1 0-3.8 1.9 1.9 0 0 1 0 3.8zM5.2 19.5V10h3.3v9.5H5.2zm5.5 0V10h3.1v1.3h.1c.4-.8 1.5-1.6 3.1-1.6 3.3 0 3.9 2.2 3.9 5v4.8h-3.3v-4.2c0-1 0-2.3-1.4-2.3s-1.6 1.1-1.6 2.2v4.3h-3.3z" />
        </svg>
      ),
    },
    {
      name: "Instagram",
      href: socials.instagram,
      hoverClass:
        "hover:border-transparent hover:bg-[linear-gradient(45deg,#F58529,#DD2A7B,#8134AF,#515BD4)] hover:text-white",
      svg: (
        <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden>
          <path d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9zm9.75 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />
        </svg>
      ),
    },
    {
      name: "X",
      href: socials.x,
      hoverClass: "hover:border-white hover:bg-white hover:text-[#0A2620]",
      svg: (
        <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden>
          <path d="M18.2 3h3l-6.6 7.5L22.3 21h-6l-4.7-6.2L6.2 21h-3l7-8L2.8 3h6.1l4.3 5.6L18.2 3zm-1 16.2h1.7L8 4.7H6.2l11 14.5z" />
        </svg>
      ),
    },
    {
      name: "WhatsApp",
      href: `https://wa.me/${contact.whatsapp}`,
      hoverClass: "hover:border-[#25D366] hover:bg-[#25D366] hover:text-white",
      svg: (
        <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden>
          <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1-.2.3-.7.8-.8 1-.2.2-.3.2-.6.1-.2-.1-1.1-.4-2-1.2-.8-.7-1.3-1.5-1.4-1.8-.2-.2 0-.4.1-.5l.4-.4.2-.4c.1-.2 0-.3 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.3.3-1 1-1 2.3s1 2.7 1.2 2.9c.1.2 2 3.1 4.9 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2-.1-.1-.3-.2-.5-.3z" />
        </svg>
      ),
    },
  ]

  return (
    <div className="mt-5 flex flex-wrap items-center gap-2.5">
      {items.map((item) => (
        <a
          key={item.name}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`InDemand Labs on ${item.name}`}
          className={cn(
            "grid size-9 place-items-center rounded-lg border border-[#1C4A3D] bg-[#0F3329]/80 text-[#B4C4BC] transition-all duration-200",
            item.hoverClass,
          )}
        >
          {item.svg}
        </a>
      ))}
    </div>
  )
}

export function SiteFooter() {
  const { contact } = siteConfig
  const industriesColA = footerNav.industries.slice(0, 4)
  const industriesColB = footerNav.industries.slice(4, 8)

  return (
    <footer className="theme-ink relative isolate mt-auto overflow-hidden rounded-t-[2.5rem]">
      <NeuralCanvas
        density={0.6}
        className="-z-10 [mask-image:linear-gradient(to_bottom,transparent,black_60%)] opacity-40"
      />

      <div className="container-page pt-14 pb-8">
        {/* Top brand identity bar (does not add a 5th column) */}
        <div className="mb-10 flex flex-col gap-3 border-b border-[#1C4A3D] pb-8 sm:flex-row sm:items-center sm:justify-between">
          <Link href="/" aria-label="InDemand Labs — home" className="inline-block w-fit">
            <Logo variant="white" className="h-9 w-auto sm:h-10" />
          </Link>
          <p className="max-w-md text-sm text-[#B4C4BC]">
            {siteConfig.tagline} AI automation, web platforms, and digital growth for clients
            globally.
          </p>
        </div>

        {/* Desktop & Tablet: Exactly 4 Main Columns */}
        <div className="hidden gap-8 md:grid md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Column 1 — Company */}
          <div className="lg:col-span-2">
            <FooterColumn title="Company" links={footerNav.company} />
          </div>

          {/* Column 2 — Services */}
          <div className="lg:col-span-3">
            <FooterColumn title="Services" links={footerNav.services} />
          </div>

          {/* Column 3 — Industries (2 equal sub-columns of 4 links each) */}
          <div className="lg:col-span-4">
            <h2 className="mb-4 text-sm font-bold text-[#F7F5EE]">Industries</h2>
            <div className="grid grid-cols-2 gap-x-6 gap-y-2.5">
              <ul className="space-y-2.5">
                {industriesColA.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-sm font-medium text-[#B4C4BC] transition-colors hover:text-[#F0C75E]"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <ul className="space-y-2.5">
                {industriesColB.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-sm font-medium text-[#B4C4BC] transition-colors hover:text-[#F0C75E]"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Column 4 — Contact Details */}
          <div className="lg:col-span-3">
            <h2 className="mb-4 text-sm font-bold text-[#F7F5EE]">Contact Details</h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex items-center gap-2 font-medium text-[#B4C4BC] transition-colors hover:text-[#F0C75E]"
                >
                  <Mail aria-hidden className="size-4 shrink-0 text-[#F0C75E]" />
                  <span>{contact.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${contact.phone}`}
                  className="inline-flex items-center gap-2 font-medium text-[#B4C4BC] transition-colors hover:text-[#F0C75E]"
                >
                  <Phone aria-hidden className="size-4 shrink-0 text-[#F0C75E]" />
                  <span>{contact.phone}</span>
                </a>
              </li>
            </ul>
            <SocialIcons />
          </div>
        </div>

        {/* Mobile: 3 Accordions + Visible Contact Details */}
        <div className="space-y-8 md:hidden">
          <FooterMobileAccordions
            groups={[
              { id: "company", title: "Company", links: footerNav.company },
              { id: "services", title: "Services", links: footerNav.services },
              { id: "industries", title: "Industries", links: footerNav.industries },
            ]}
          />

          <div>
            <h2 className="mb-4 text-sm font-bold text-[#F7F5EE]">Contact Details</h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex items-center gap-2 font-medium text-[#B4C4BC] transition-colors hover:text-[#F0C75E]"
                >
                  <Mail aria-hidden className="size-4 shrink-0 text-[#F0C75E]" />
                  <span>{contact.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${contact.phone}`}
                  className="inline-flex items-center gap-2 font-medium text-[#B4C4BC] transition-colors hover:text-[#F0C75E]"
                >
                  <Phone aria-hidden className="size-4 shrink-0 text-[#F0C75E]" />
                  <span>{contact.phone}</span>
                </a>
              </li>
            </ul>
            <SocialIcons />
          </div>
        </div>
      </div>

      {/* Oversized wordmark — the sign-off */}
      <div aria-hidden className="container-page overflow-hidden select-none">
        <p className="translate-y-[18%] text-center font-display text-[17vw] leading-[0.8] font-extrabold tracking-[-0.06em] whitespace-nowrap xl:text-[13.5rem]">
          <span className="bg-[linear-gradient(180deg,rgb(143_224_191/0.35),rgb(240_199_94/0.04))] bg-clip-text text-transparent">
            InDemand
          </span>
        </p>
      </div>

      {/* Copyright Bar */}
      <div className="relative border-t border-[#1C4A3D] bg-[var(--dark-bg)]">
        <div className="container-page flex flex-col gap-4 py-6 text-xs text-[#B4C4BC] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 InDemand Labs. · Serving clients globally.</p>
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {footerNav.legal.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors hover:text-[#F0C75E]">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <CookieSettingsButton className="cursor-pointer transition-colors hover:text-[#F0C75E]" />
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
