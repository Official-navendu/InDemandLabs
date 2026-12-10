import Link from "next/link"

import { Logo } from "@/components/brand/logo"
import { buttonVariants } from "@/components/ui/button"

import { DesktopNav } from "./desktop-nav"
import { HeaderShell } from "./header-shell"
import { MobileNav } from "./mobile-nav"

/** Sticky Ivory header with single-row navigation, dropdowns, and Book Appointment CTA.
 * Gains an animated gradient bottom edge once the page scrolls (HeaderShell). */
export function SiteHeader() {
  return (
    <HeaderShell className="sticky top-0 z-50 border-b border-[#E7E2D4] bg-[#FAF8F2]/95 backdrop-blur-md">
      <div className="container-page flex h-[4.75rem] items-center justify-between gap-6 lg:h-[5.25rem]">
        <Link href="/" aria-label="InDemand Labs — home" className="shrink-0 rounded-lg">
          <Logo priority className="h-8 w-auto sm:h-9" />
        </Link>

        <DesktopNav />

        <div className="flex items-center gap-3">
          <Link
            href="/book-consultation"
            className={buttonVariants({
              className:
                "hidden h-10 rounded-xl bg-[#0F6B52] px-5 text-sm font-semibold text-white shadow-none hover:bg-[#0B4A3A] lg:inline-flex",
            })}
          >
            Book a Consultation
          </Link>
          <MobileNav />
        </div>
      </div>
    </HeaderShell>
  )
}
