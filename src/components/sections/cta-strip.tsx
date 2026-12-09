import { ArrowUpRight } from "lucide-react"
import Link from "next/link"

import { buttonVariants } from "@/components/ui/button"
import { siteConfig } from "@/config/site"

/** A slim, one-line closing call to action (lighter than the full CtaPanel). */
export function CtaStrip() {
  return (
    <section aria-label="Start a project" className="container-page -mt-6 pb-20 md:-mt-10 md:pb-28">
      <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-5 rounded-[1.75rem] border border-border bg-surface px-6 py-6 text-center shadow-[0_24px_60px_-45px_rgb(10_38_32/0.22)] sm:flex-row sm:text-left md:px-10">
        <div>
          <p className="text-xl font-bold md:text-2xl">Have a project in mind?</p>
          <p className="mt-1 text-muted-foreground">
            Tell us about it. We reply within one business day.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap justify-center gap-3">
          <a
            href={siteConfig.contact.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ variant: "outline" })}
          >
            Book a call
          </a>
          <Link href="/contact" className={buttonVariants()}>
            Start a project <ArrowUpRight aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  )
}
