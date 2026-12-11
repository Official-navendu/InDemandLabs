import { ArrowRight } from "lucide-react"
import Link from "next/link"

import { AccentText } from "@/components/sections/page-hero"
import { JsonLd } from "@/components/seo/json-ld"
import type { FlagshipIndustryPageData } from "@/data/flagship-industries"
import { faqSchema, serviceSchema } from "@/lib/seo"

import {
  EducationLayout,
  FintechLayout,
  HealthcareLayout,
  RealEstateLayout,
} from "./layouts-group-a"
import {
  HospitalityLayout,
  LegalServicesLayout,
  LogisticsLayout,
  RetailD2CLayout,
} from "./layouts-group-b"
import { IndustryCTA, RelatedIndustries, RelatedServices } from "./industry-sections"

function IndustryBodyLayout({ data }: { data: FlagshipIndustryPageData }) {
  switch (data.slug) {
    case "healthcare":
      return <HealthcareLayout data={data} />
    case "education":
      return <EducationLayout data={data} />
    case "real-estate":
      return <RealEstateLayout data={data} />
    case "fintech":
      return <FintechLayout data={data} />
    case "hospitality":
      return <HospitalityLayout data={data} />
    case "logistics":
      return <LogisticsLayout data={data} />
    case "retail-d2c":
      return <RetailD2CLayout data={data} />
    case "legal-services":
      return <LegalServicesLayout data={data} />
  }
}

export function FlagshipIndustryPage({ data }: { data: FlagshipIndustryPageData }) {
  const path = `/industries/${data.slug}`

  return (
    <>
      <IndustryBodyLayout data={data} />

      <RelatedServices items={data.relatedServices} />

      <RelatedIndustries currentSlug={data.slug} relatedSlugs={data.relatedIndustries} />

      <div className="container-page pt-8">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#E7E2D4] bg-white px-6 py-4 text-[0.9375rem]">
          <span className="text-[#4F5D57]">
            Explore solution demonstrations and architecture case work in our portfolio.
          </span>
          <Link
            href="/work"
            className="inline-flex items-center gap-1 font-semibold text-[#0F6B52] hover:underline"
          >
            Portfolio &amp; Solution Demos <ArrowRight aria-hidden className="size-3.5" />
          </Link>
        </div>
      </div>

      <IndustryCTA
        slug={data.slug}
        title={<AccentText text={data.finalCta.headline} accent={data.finalCta.accent} />}
        text={data.finalCta.text}
      />

      <JsonLd
        data={[
          serviceSchema({
            name: `${data.name} Technology Solutions`,
            description: data.metaDescription,
            path,
          }),
          faqSchema([...data.faqs.items]),
        ]}
      />
    </>
  )
}
