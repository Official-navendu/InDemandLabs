import { ArrowRight, Check } from "lucide-react"
import Link from "next/link"

import { InteractiveSolutionTabs } from "@/components/detail/interactive-tabs"
import {
  AnimatedProcessTimeline,
  ChallengeVsSolutionSplit,
  MultiDeviceComposition,
  WorkflowPipelineDiagram,
} from "@/components/detail/visual-panels"
import { AccentText } from "@/components/sections/page-hero"
import { JsonLd } from "@/components/seo/json-ld"
import type { FlagshipServicePageData } from "@/data/flagship-services"
import { serviceVisualSpecs } from "@/data/service-visual-specs"
import { faqSchema, serviceSchema } from "@/lib/seo"

import {
  CaseStudiesSection,
  FAQSection,
  FinalConsultationCTA,
  IndustriesSection,
  IntegrationsSection,
  RelatedServices,
  ServiceHero,
  TechnologySection,
  UseCasesSection,
} from "./service-sections"

export function FlagshipServicePage({ data }: { data: FlagshipServicePageData }) {
  const path = `/services/${data.slug}`
  const visual = serviceVisualSpecs[data.slug]

  const challengeItems = data.challenges
    ? data.challenges.items.map((c) => ({ title: c.problem, detail: c.impact }))
    : (data.introBand?.points ?? []).map((p) => ({ title: p.title, detail: p.detail }))

  const challengeHeading = data.challenges
    ? {
        eyebrow: data.challenges.eyebrow,
        title: data.challenges.title,
        intro: data.challenges.intro,
      }
    : {
        eyebrow: data.introBand?.eyebrow ?? "Business Context",
        title: data.introBand?.title ?? "Why businesses modernize this capability.",
        intro: data.introBand?.description,
      }

  return (
    <>
      {/* 01. Premium Two-Column Visual Hero */}
      <ServiceHero
        slug={data.slug}
        serviceName={data.name}
        eyebrow={data.hero.eyebrow}
        headline={data.hero.headline}
        accent={data.hero.accent}
        intro={data.hero.intro}
      />

      {/* Hero Capability Strip */}
      <section aria-label="Core service capabilities" className="border-y border-[#E7E2D4] bg-white">
        <div className="container-page flex flex-wrap items-center justify-between gap-x-6 gap-y-2.5 py-4">
          {visual.heroStrip.map((cap) => (
            <span
              key={cap}
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#0A2620] sm:text-sm"
            >
              <Check aria-hidden className="size-3.5 text-[#0F6B52]" strokeWidth={2.5} />
              {cap}
            </span>
          ))}
        </div>
      </section>

      {/* 02. Asymmetric Business Challenge vs. InDemandLabs Solution Split */}
      <ChallengeVsSolutionSplit
        eyebrow={challengeHeading.eyebrow}
        title={challengeHeading.title}
        intro={challengeHeading.intro}
        challenges={challengeItems.slice(0, 6)}
        solutionTitle={visual.solutionBlueprint.title}
        solutionSummary={visual.solutionBlueprint.summary}
        solutionPillars={visual.solutionBlueprint.pillars}
        surface="sand"
      />

      {/* 03. Interactive Tabbed Showcase — What We Deliver */}
      <InteractiveSolutionTabs
        eyebrow="What We Deliver"
        title={data.capabilities.title}
        intro={data.capabilities.intro}
        items={visual.interactiveTabs}
        surface="ivory"
      />

      {/* 04. Multi-Device Interface Composition */}
      <MultiDeviceComposition
        eyebrow={visual.deviceShowcase.eyebrow}
        title={visual.deviceShowcase.title}
        description={visual.deviceShowcase.description}
        highlights={visual.deviceShowcase.highlights}
        desktopUrl={visual.deviceShowcase.desktopUrl}
        desktopTitle={visual.deviceShowcase.desktopTitle}
        desktopMetrics={visual.deviceShowcase.desktopMetrics}
        mobileLabel={visual.deviceShowcase.mobileLabel}
        mobileRows={visual.deviceShowcase.mobileRows}
        surface="sand"
      />

      {/* 05. Connected Workflow Pipeline Diagram */}
      <WorkflowPipelineDiagram
        eyebrow={visual.workflowDiagram.eyebrow}
        title={visual.workflowDiagram.title}
        intro={visual.workflowDiagram.intro}
        steps={visual.workflowDiagram.steps}
        oversightNote={visual.workflowDiagram.oversightNote}
        surface="ivory"
      />

      {/* 06. Real-World Business Use Cases */}
      {data.useCases && (
        <UseCasesSection
          id="use-cases-title"
          eyebrow={data.useCases.eyebrow}
          title={data.useCases.title}
          intro={data.useCases.intro}
          cases={data.useCases.cases}
          surface="sand"
        />
      )}

      {/* 07. Animated Process Timeline */}
      <AnimatedProcessTimeline
        id="process-title"
        eyebrow={data.process.eyebrow}
        title={data.process.title}
        intro={data.process.intro}
        steps={data.process.steps}
        surface="ivory"
      />

      {/* 08. Technology & Integrations */}
      <TechnologySection
        id="tech-title"
        eyebrow={data.technologies.eyebrow}
        title={data.technologies.title}
        intro={data.technologies.intro}
        groups={data.technologies.groups}
        surface="sand"
      />

      <IntegrationsSection
        id="integrations-title"
        eyebrow={data.integrations.eyebrow}
        title={data.integrations.title}
        intro={data.integrations.intro}
        items={data.integrations.items}
        securityPillars={data.integrations.securityPillars}
        surface="ivory"
      />

      {/* 09. Industry Applications */}
      <IndustriesSection
        id="industries-title"
        eyebrow={data.industries.eyebrow}
        title={data.industries.title}
        intro={data.industries.intro}
        industries={data.industries.items}
        surface="sand"
      />

      {/* 10. Solution Demonstrations */}
      <CaseStudiesSection
        id="showcase-title"
        eyebrow={data.showcase.eyebrow}
        title={data.showcase.title}
        intro={data.showcase.intro}
        concepts={data.showcase.concepts}
        surface="ivory"
      />

      {/* 11. FAQs */}
      <FAQSection id="faq-title" title={data.faqs.title} items={data.faqs.items} />

      {/* 12. Related Services + About & Work Links */}
      <RelatedServices currentSlug={data.slug} relatedSlugs={data.related} />

      <div className="container-page pt-8">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#E7E2D4] bg-white px-6 py-4 text-[0.9375rem]">
          <span className="text-[#4F5D57]">
            Want to learn how our engineering team works or explore our portfolio?
          </span>
          <div className="flex flex-wrap gap-5 font-semibold text-[#0F6B52]">
            <Link href="/about" className="inline-flex items-center gap-1 hover:underline">
              About Us <ArrowRight aria-hidden className="size-3.5" />
            </Link>
            <Link href="/work" className="inline-flex items-center gap-1 hover:underline">
              Portfolio &amp; Case Studies <ArrowRight aria-hidden className="size-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* 13. Final CTA */}
      <FinalConsultationCTA
        slug={data.slug}
        title={<AccentText text={data.finalCta.headline} accent={data.finalCta.accent} />}
        text={data.finalCta.text}
      />

      <JsonLd
        data={[
          serviceSchema({
            name: data.name,
            description: data.metaDescription,
            path,
          }),
          faqSchema([...data.faqs.items]),
        ]}
      />
    </>
  )
}
