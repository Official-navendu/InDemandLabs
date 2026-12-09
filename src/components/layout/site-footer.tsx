import { Mail, MessageCircle } from "lucide-react"
import { cacheLife } from "next/cache"
import Link from "next/link"

import { CookieSettingsButton } from "@/components/analytics/cookie-banner"
import { Logo } from "@/components/brand/logo"
import { NeuralCanvas } from "@/components/brand/neural-canvas"
import { footerNav, type NavLink } from "@/config/navigation"
import { siteConfig } from "@/config/site"

async function CopyrightYear() {
  "use cache"
  cacheLife("days")
  return <>{new Date().getFullYear()}</>
}

function FooterColumn({ title, links }: { title: string; links: NavLink[] }) {
  return (
    <div>
      <h2 className="mb-4 text-sm font-bold text-foreground">{title}</h2>
      <ul className="space-y-2.5">
        {links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              className="text-sm text-foreground/80 transition-colors hover:text-foreground"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function SiteFooter() {
  const { contact, address, socials } = siteConfig
  return (
    <footer className="theme-ink relative isolate mt-auto overflow-hidden rounded-t-[2.5rem]">
      <NeuralCanvas
        density={0.6}
        className="-z-10 [mask-image:linear-gradient(to_bottom,transparent,black_60%)] opacity-40"
      />
      {/* Link columns */}
      <div className="container-page grid gap-10 pt-16 pb-6 sm:grid-cols-2 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-4">
          <Logo markClassName="size-10" showTagline />
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
            {siteConfig.tagline} Web apps, SaaS and AI engineering — built in India for clients
            worldwide.
          </p>
          <ul className="space-y-2 text-sm">
            <li>
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex items-center gap-2 text-foreground/80 hover:text-foreground"
              >
                <Mail aria-hidden className="size-4" /> {contact.email}
              </a>
            </li>
            <li>
              <a
                href={`https://wa.me/${contact.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-foreground/80 hover:text-foreground"
              >
                <MessageCircle aria-hidden className="size-4" /> WhatsApp {contact.whatsappDisplay}
              </a>
            </li>
          </ul>
        </div>
        <div className="lg:col-span-3">
          <FooterColumn title="Services" links={footerNav.services} />
        </div>
        <div className="lg:col-span-3">
          <FooterColumn title="Industries" links={footerNav.industries} />
        </div>
        <div className="lg:col-span-2">
          <FooterColumn title="Company" links={footerNav.company} />
        </div>
      </div>

      {/* Oversized wordmark — the sign-off */}
      <div aria-hidden className="container-page overflow-hidden select-none">
        <p className="translate-y-[18%] text-center font-display text-[17vw] leading-[0.8] font-extrabold tracking-[-0.06em] whitespace-nowrap xl:text-[13.5rem]">
          <span className="bg-[linear-gradient(180deg,rgb(var(--glow-l)/0.55),rgb(var(--glow-l)/0.04))] bg-clip-text text-transparent">
            InDemand
          </span>
        </p>
      </div>

      {/* Bottom bar */}
      <div className="relative border-t bg-[var(--ink)]">
        <div className="container-page flex flex-col gap-4 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CopyrightYear /> {siteConfig.name}. {address.display}.
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {footerNav.legal.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-foreground">
                  {l.label}
                </Link>
              </li>
            ))}
            <li className="empty:hidden">
              <CookieSettingsButton className="cursor-pointer hover:text-foreground" />
            </li>
            {Object.entries(socials).map(([name, href]) => (
              <li key={name}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="capitalize hover:text-foreground"
                >
                  {name === "x" ? "X" : name === "linkedin" ? "LinkedIn" : "GitHub"}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
