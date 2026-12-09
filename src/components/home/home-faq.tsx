import Link from "next/link"

import { FaqList } from "@/components/sections/faq"
import { SectionHeader } from "@/components/sections/section-header"
import { siteConfig } from "@/config/site"
import { homeFaqs } from "@/data/home"

export function HomeFaq() {
  return (
    <section aria-labelledby="faq-title" className="py-20 md:py-28">
      <div className="container-page">
        <SectionHeader
          id="faq-title"
          eyebrow="FAQ"
          title="Questions we hear on every first call."
          intro={
            <>
              Something else? Email{" "}
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="font-semibold text-foreground underline underline-offset-4"
              >
                {siteConfig.contact.email}
              </a>{" "}
              or{" "}
              <Link
                href="/contact"
                className="font-semibold text-foreground underline underline-offset-4"
              >
                send us a brief
              </Link>
              .
            </>
          }
        />
        <div className="mx-auto mt-12 max-w-3xl rounded-[1.75rem] border border-border bg-surface px-6 shadow-[0_24px_60px_-45px_rgb(10_38_32/0.22)] md:px-10">
          <FaqList items={homeFaqs} className="border-t-0 [&>details:last-child]:border-b-0" />
        </div>
      </div>
    </section>
  )
}
