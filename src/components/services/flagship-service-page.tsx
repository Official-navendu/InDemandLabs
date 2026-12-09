import { JsonLd } from "@/components/seo/json-ld"
import {
  whyChooseInDemandLabs,
  type FlagshipServicePageData,
} from "@/data/flagship-services"
import { faqSchema, serviceSchema } from "@/lib/seo"

import {
  CapabilitiesGrid,
  CaseStudiesSection,
  FAQSection,
  FeatureSection,
  FinalConsultationCTA,
  IndustriesSection,
  IntegrationsSection,
  ProblemSolutionSection,
  ProcessSection,
  RelatedServices,
  ServiceHero,
  ServiceIntro,
  TechnologySection,
  UseCasesSection,
} from "./service-sections"
import { AccentText } from "@/components/sections/page-hero"

export function FlagshipServicePage({ data }: { data: FlagshipServicePageData }) {
  const path = `/services/${data.slug}`

  return (
    <>
      {/* 01. Hero */}
      <ServiceHero
        slug={data.slug}
        serviceName={data.name}
        eyebrow={data.hero.eyebrow}
        headline={data.hero.headline}
        accent={data.hero.accent}
        intro={data.hero.intro}
      />

      {/* 02. Intro / Strategic Context (Websites & App Development) or Challenges (AI & Digital Marketing) */}
      {data.introBand && (
        <ServiceIntro
          eyebrow={data.introBand.eyebrow}
          title={data.introBand.title}
          description={data.introBand.description}
          points={data.introBand.points}
          surface="sand"
        />
      )}

      {data.challenges && (
        <ProblemSolutionSection
          id="challenges-title"
          eyebrow={data.challenges.eyebrow}
          title={data.challenges.title}
          intro={data.challenges.intro}
          items={data.challenges.items}
          surface="sand"
        />
      )}

      {/* 03. Solutions We Build */}
      <CapabilitiesGrid
        id="solutions-title"
        eyebrow={data.solutions.eyebrow}
        title={data.solutions.title}
        intro={data.solutions.intro}
        items={data.solutions.items}
        columns={3}
        surface="ivory"
      />

      {/* 04. Detailed Capabilities */}
      <CapabilitiesGrid
        id="capabilities-title"
        eyebrow={data.capabilities.eyebrow}
        title={data.capabilities.title}
        intro={data.capabilities.intro}
        items={data.capabilities.items}
        columns={2}
        surface="sand"
      />

      {/* 05. Dedicated Focus (Agent Types / Website Features / App Categories / AEO & GEO) */}
      {data.dedicatedFocus && (
        <CapabilitiesGrid
          id="dedicated-focus-title"
          eyebrow={data.dedicatedFocus.eyebrow}
          title={data.dedicatedFocus.title}
          intro={data.dedicatedFocus.intro}
          items={data.dedicatedFocus.items}
          columns={data.dedicatedFocus.columns ?? 3}
          surface="ivory"
        />
      )}

      {/* 06. Feature Section A (Workflows / Design & UX / Core App Features / Paid Advertising) */}
      {data.featureSectionA && (
        <FeatureSection
          id="features-a-title"
          eyebrow={data.featureSectionA.eyebrow}
          title={data.featureSectionA.title}
          intro={data.featureSectionA.intro}
          items={data.featureSectionA.items}
          workflows={data.featureSectionA.workflows}
          surface="sand"
        />
      )}

      {/* Feature Section B (Performance & Visibility / Multi-Device UX / Social, Content & CRO) */}
      {data.featureSectionB && (
        <FeatureSection
          id="features-b-title"
          eyebrow={data.featureSectionB.eyebrow}
          title={data.featureSectionB.title}
          intro={data.featureSectionB.intro}
          items={data.featureSectionB.items}
          surface="ivory"
        />
      )}

      {/* 07. Use Cases (Problem -> Solution -> Benefit) */}
      {data.useCases && (
        <UseCasesSection
          id="use-cases-title"
          eyebrow={data.useCases.eyebrow}
          title={data.useCases.title}
          intro={data.useCases.intro}
          cases={data.useCases.cases}
          surface="ivory"
        />
      )}

      {/* 08. Industries */}
      <IndustriesSection
        id="industries-title"
        eyebrow={data.industries.eyebrow}
        title={data.industries.title}
        intro={data.industries.intro}
        industries={data.industries.items}
        surface="sand"
      />

      {/* 09 / 10. Process + Why Choose InDemandLabs */}
      <ProcessSection
        id="process-title"
        eyebrow={data.process.eyebrow}
        title={data.process.title}
        intro={data.process.intro}
        steps={data.process.steps}
        whyChoose={whyChooseInDemandLabs}
      />

      {/* 10 / 11. Technology Stack */}
      <TechnologySection
        id="tech-title"
        eyebrow={data.technologies.eyebrow}
        title={data.technologies.title}
        intro={data.technologies.intro}
        groups={data.technologies.groups}
        surface="ivory"
      />

      {/* 09 / 11 / 12. Integrations & Security/Reliability */}
      <IntegrationsSection
        id="integrations-title"
        eyebrow={data.integrations.eyebrow}
        title={data.integrations.title}
        intro={data.integrations.intro}
        items={data.integrations.items}
        securityPillars={data.integrations.securityPillars}
        surface="sand"
      />

      {/* 12 / 13. Projects & Demonstration Concepts */}
      <CaseStudiesSection
        id="showcase-title"
        eyebrow={data.showcase.eyebrow}
        title={data.showcase.title}
        intro={data.showcase.intro}
        concepts={data.showcase.concepts}
        surface="ivory"
      />

      {/* 13 / 14. FAQ */}
      <FAQSection id="faq-title" title={data.faqs.title} items={data.faqs.items} />

      {/* Related Services */}
      <RelatedServices currentSlug={data.slug} relatedSlugs={data.related} />

      {/* 14 / 15. Final Conversion CTA */}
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
