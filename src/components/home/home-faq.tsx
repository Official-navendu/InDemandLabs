import { ArrowRight } from "lucide-react"
import Link from "next/link"

import { Kicker } from "@/components/brand/kicker"
import { siteConfig } from "@/config/site"
import { homeFaqs } from "@/data/home"

import { FaqAccordion } from "./faq-accordion"

/** Homepage FAQ: short introduction on the left, accordion on the right (stacked on mobile). */
export function HomeFaq() {
  return (
    <section aria-labelledby="faq-title" className="py-20 md:py-28">
      <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5 lg:self-start xl:col-span-4 lg:sticky lg:top-32">
          <Kicker className="mb-5">Frequently asked questions</Kicker>
          <h2 id="faq-title" className="text-[1.75rem] leading-[1.2] sm:text-[2rem] lg:text-[2.5rem]">
            Questions we hear on every first call.
          </h2>
          <p className="mt-4 max-w-md text-[0.95rem] leading-[1.65] text-[#4F5D57] md:text-[1.0625rem]">
            Answers about our services, projects, timelines, collaboration and what it&apos;s like
            to work with InDemandLabs.
          </p>
          <div className="mt-7 flex flex-col items-start gap-2.5">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 text-[0.9375rem] font-semibold text-[#0B4A3A] underline decoration-[#0F6B52]/40 decoration-2 underline-offset-[6px] transition-colors hover:decoration-[#D4A537]"
            >
              Still have a question? Contact us
              <ArrowRight
                aria-hidden
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </Link>
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="text-sm text-[#4F5D57] transition-colors hover:text-[#0F6B52]"
            >
              or email {siteConfig.contact.email}
            </a>
          </div>
        </div>

        <div className="lg:col-span-7 xl:col-span-8">
          <FaqAccordion items={homeFaqs} />
        </div>
      </div>
    </section>
  )
}
