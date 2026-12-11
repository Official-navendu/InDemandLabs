import { ArrowUpRight } from "lucide-react"
import Link from "next/link"

import { Logo } from "@/components/brand/logo"

import { DesktopNav } from "./desktop-nav"
import { MobileNav } from "./mobile-nav"

/**
 * Full-width bar that sticks to the top of the window. Content lines up with the page
 * container; a soft shadow fades in once the page scrolls (CSS only, see .site-header).
 */
export function SiteHeader() {
  return (
    <header className="site-header sticky top-0 z-40 w-full border-b border-[var(--border-strong)] bg-white/95 shadow-[0_1px_3px_rgb(10_38_32/0.06)] backdrop-blur-xl">
      {/* `relative` makes this the anchor for the mega-menu */}
      <div className="container-page relative flex h-16 items-center justify-between gap-4 sm:h-[4.5rem] lg:h-20 xl:gap-8">
        <Link href="/" aria-label="InDemand Labs — home" className="shrink-0 rounded-md">
          <Logo priority className="h-11 w-auto" taglineClassName="text-[10px] tracking-[-0.015em]" />
        </Link>

        <DesktopNav />

        <div className="flex items-center gap-2">
          <Link
            href="/book-consultation"
            className="bg-brand-gradient hidden h-11 items-center justify-center gap-2 rounded-full px-6 text-base font-semibold whitespace-nowrap text-white shadow-[0_12px_30px_-10px_rgb(15_107_82/0.65)] transition-[filter,box-shadow] hover:shadow-[0_16px_36px_-10px_rgb(15_107_82/0.8)] hover:brightness-110 sm:inline-flex [&_svg]:size-4"
          >
            Book a Consultation <ArrowUpRight aria-hidden />
          </Link>
          <MobileNav />
        </div>
      </div>
    </header>
  )
}
