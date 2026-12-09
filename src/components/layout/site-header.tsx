import { ArrowUpRight } from "lucide-react"
import Link from "next/link"

import { Logo } from "@/components/brand/logo"
import { buttonVariants } from "@/components/ui/button"

import { DesktopNav } from "./desktop-nav"
import { MobileNav } from "./mobile-nav"

/** Floating glass "island" navigation that hovers over the page. */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-4 sm:pt-4">
      {/* `relative` makes this the anchor for the mega-menu */}
      <div className="header-pill relative mx-auto flex h-16 max-w-[82rem] items-center justify-between gap-4 rounded-full border border-white/80 bg-white/75 pr-2 pl-5 shadow-[0_18px_40px_-24px_rgb(var(--shade)/0.45)] backdrop-blur-xl sm:h-[4.5rem] sm:pl-6 lg:h-[4.75rem] xl:gap-6">
        <Link href="/" aria-label="InDemand Labs — home" className="rounded-full">
          <Logo markClassName="size-9 sm:size-10" />
        </Link>

        <DesktopNav />

        <div className="flex items-center gap-2">
          <Link
            href="/contact"
            className={buttonVariants({
              className: "hidden h-11 px-6 text-base sm:inline-flex lg:h-[3.25rem]",
            })}
          >
            Start a project <ArrowUpRight aria-hidden />
          </Link>
          <MobileNav />
        </div>
      </div>
    </header>
  )
}
