import type { FlagshipIndustryPageData } from "@/data/flagship-industry-types"
import { industryEditorialConfigs } from "@/data/industry-editorial-configs"
import { industryVisualSpecs } from "@/data/industry-visual-specs"
import {
  AsymmetricBentoShowcase,
  AsymmetricImageSplit,
  AssistantConversationPreview,
  DeepEmeraldCommandHero,
  FullBleedOverlayHero,
  FullBleedVisualBand,
  InteractiveHorizontalJourney,
  SplitHeroWithFloatingUI,
  WideCanvasOverlapHero,
} from "./editorial-patterns"
import {
  IndustryFAQs,
  IndustryUseCases,
  IntegrationSection,
  SecuritySection,
  SoftwarePlatforms,
  TechnologyStack,
} from "./industry-sections"
import {
  AnimatedProcessTimeline,
  ChallengeVsSolutionSplit,
  MultiDeviceComposition,
  WorkflowPipelineDiagram,
} from "@/components/detail/visual-panels"
import { InteractiveSolutionTabs } from "@/components/detail/interactive-tabs"

/** 5. Travel & Hospitality — Immersive Booking Experience */
export function HospitalityLayout({ data }: { data: FlagshipIndustryPageData }) {
  const ed = industryEditorialConfigs.hospitality
  const visual = industryVisualSpecs.hospitality

  return (
    <>
      <FullBleedOverlayHero
        data={data}
        imageSrc={ed.imageSrc}
        imageAlt={ed.imageAlt}
        mockup={ed.heroMockup}
      />

      <InteractiveHorizontalJourney
        eyebrow={ed.journeyEyebrow}
        title={ed.journeyTitle}
        intro={ed.journeyIntro}
        stages={ed.journeyStages}
        surface="beige"
      />

      <AssistantConversationPreview
        eyebrow={ed.assistantEyebrow}
        title={ed.assistantTitle}
        description={ed.assistantDescription}
        scenarios={ed.assistantScenarios}
      />

      <AsymmetricImageSplit
        eyebrow={data.overview.eyebrow}
        title={data.overview.title}
        description={data.overview.description}
        imageSrc={ed.imageSrc}
        imageAlt={ed.secondaryImageAlt}
        bullets={data.overview.highlights}
        imagePosition="right"
        surface="ivory"
        overlayCard={{ label: "Direct Channel", value: "Commission-free booking UX" }}
      />

      <MultiDeviceComposition
        eyebrow={visual.deviceShowcase.eyebrow}
        title={visual.deviceShowcase.title}
        description={data.overview.description}
        highlights={visual.deviceShowcase.highlights}
        desktopUrl={visual.deviceShowcase.desktopUrl}
        desktopTitle={visual.deviceShowcase.desktopTitle}
        desktopMetrics={visual.deviceShowcase.desktopMetrics}
        mobileLabel={visual.deviceShowcase.mobileLabel}
        mobileRows={visual.deviceShowcase.mobileRows}
        surface="sand"
      />

      <AsymmetricBentoShowcase
        eyebrow={data.solutions.eyebrow}
        title={data.solutions.title}
        intro={data.solutions.intro}
        items={data.solutions.items}
        surface="beige"
      />

      <InteractiveSolutionTabs
        eyebrow={data.functions.eyebrow}
        title={data.functions.title}
        intro={data.functions.intro}
        items={visual.functionTabs}
        surface="ivory"
      />

      <ChallengeVsSolutionSplit
        eyebrow={data.challenges.eyebrow}
        title={data.challenges.title}
        intro={data.challenges.intro}
        challenges={data.challenges.items}
        solutionTitle={visual.solutionBlueprint.title}
        solutionSummary={visual.solutionBlueprint.summary}
        solutionPillars={visual.solutionBlueprint.pillars}
        surface="sand"
      />

      <IndustryUseCases
        id="use-cases-title"
        eyebrow={data.useCases.eyebrow}
        title={data.useCases.title}
        intro={data.useCases.intro}
        cases={data.useCases.cases}
      />
      <IntegrationSection
        id="integrations-title"
        eyebrow={data.integrations.eyebrow}
        title={data.integrations.title}
        intro={data.integrations.intro}
        items={data.integrations.items}
      />
      <SecuritySection
        id="security-title"
        eyebrow={data.security.eyebrow}
        title={data.security.title}
        intro={data.security.intro}
        note={data.security.note}
        items={data.security.items}
      />
      <TechnologyStack id="tech-title" title={data.technology.title} groups={data.technology.groups} />
      <IndustryFAQs id="faq-title" title={data.faqs.title} items={data.faqs.items} />
    </>
  )
}

/** 6. Logistics — Connected Operations Experience */
export function LogisticsLayout({ data }: { data: FlagshipIndustryPageData }) {
  const ed = industryEditorialConfigs.logistics
  const visual = industryVisualSpecs.logistics

  return (
    <>
      <DeepEmeraldCommandHero
        data={data}
        imageSrc={ed.imageSrc}
        imageAlt={ed.imageAlt}
        mockup={ed.heroMockup}
        highlights={ed.heroHighlights}
      />

      <WorkflowPipelineDiagram
        eyebrow={visual.workflowDiagram.eyebrow}
        title={visual.workflowDiagram.title}
        intro={visual.workflowDiagram.intro}
        steps={visual.workflowDiagram.steps}
        oversightNote={visual.workflowDiagram.oversightNote}
        surface="sand"
      />

      <AsymmetricImageSplit
        eyebrow={data.overview.eyebrow}
        title={data.overview.title}
        description={data.overview.description}
        imageSrc={ed.imageSrc}
        imageAlt={ed.secondaryImageAlt}
        bullets={data.overview.highlights}
        imagePosition="left"
        surface="white"
        overlayCard={{ label: "Control Tower", value: "Live WMS & fleet sync" }}
      />

      <InteractiveHorizontalJourney
        eyebrow={ed.journeyEyebrow}
        title={ed.journeyTitle}
        intro={ed.journeyIntro}
        stages={ed.journeyStages}
        surface="beige"
      />

      <InteractiveSolutionTabs
        eyebrow={data.functions.eyebrow}
        title={data.functions.title}
        intro={data.functions.intro}
        items={visual.functionTabs}
        surface="ivory"
      />

      <AssistantConversationPreview
        eyebrow={ed.assistantEyebrow}
        title={ed.assistantTitle}
        description={ed.assistantDescription}
        scenarios={ed.assistantScenarios}
      />

      <AsymmetricBentoShowcase
        eyebrow={data.solutions.eyebrow}
        title={data.solutions.title}
        intro={data.solutions.intro}
        items={data.solutions.items}
        surface="white"
      />

      <ChallengeVsSolutionSplit
        eyebrow={data.challenges.eyebrow}
        title={data.challenges.title}
        intro={data.challenges.intro}
        challenges={data.challenges.items}
        solutionTitle={visual.solutionBlueprint.title}
        solutionSummary={visual.solutionBlueprint.summary}
        solutionPillars={visual.solutionBlueprint.pillars}
        surface="ivory"
      />

      <IndustryUseCases
        id="use-cases-title"
        eyebrow={data.useCases.eyebrow}
        title={data.useCases.title}
        intro={data.useCases.intro}
        cases={data.useCases.cases}
      />
      <SoftwarePlatforms
        id="platforms-title"
        eyebrow={data.platforms.eyebrow}
        title={data.platforms.title}
        intro={data.platforms.intro}
        groups={data.platforms.groups}
      />
      <IntegrationSection
        id="integrations-title"
        eyebrow={data.integrations.eyebrow}
        title={data.integrations.title}
        intro={data.integrations.intro}
        items={data.integrations.items}
      />
      <SecuritySection
        id="security-title"
        eyebrow={data.security.eyebrow}
        title={data.security.title}
        intro={data.security.intro}
        note={data.security.note}
        items={data.security.items}
      />
      <TechnologyStack id="tech-title" title={data.technology.title} groups={data.technology.groups} />
      <IndustryFAQs id="faq-title" title={data.faqs.title} items={data.faqs.items} />
    </>
  )
}

/** 7. Retail & D2C E-commerce — Digital Commerce Experience */
export function RetailD2CLayout({ data }: { data: FlagshipIndustryPageData }) {
  const ed = industryEditorialConfigs["retail-d2c"]
  const visual = industryVisualSpecs["retail-d2c"]

  return (
    <>
      <WideCanvasOverlapHero
        data={data}
        imageSrc={ed.imageSrc}
        imageAlt={ed.imageAlt}
        mockup={ed.heroMockup}
      />

      <AsymmetricImageSplit
        eyebrow={data.overview.eyebrow}
        title={data.overview.title}
        description={data.overview.description}
        imageSrc={ed.imageSrc}
        imageAlt={ed.secondaryImageAlt}
        bullets={data.overview.highlights}
        imagePosition="left"
        surface="beige"
        overlayCard={{ label: "Omnichannel Sync", value: "Storefront, POS & OMS" }}
      />

      <MultiDeviceComposition
        eyebrow={visual.deviceShowcase.eyebrow}
        title={visual.deviceShowcase.title}
        description={data.overview.description}
        highlights={visual.deviceShowcase.highlights}
        desktopUrl={visual.deviceShowcase.desktopUrl}
        desktopTitle={visual.deviceShowcase.desktopTitle}
        desktopMetrics={visual.deviceShowcase.desktopMetrics}
        mobileLabel={visual.deviceShowcase.mobileLabel}
        mobileRows={visual.deviceShowcase.mobileRows}
        surface="ivory"
      />

      <AssistantConversationPreview
        eyebrow={ed.assistantEyebrow}
        title={ed.assistantTitle}
        description={ed.assistantDescription}
        scenarios={ed.assistantScenarios}
      />

      <InteractiveHorizontalJourney
        eyebrow={ed.journeyEyebrow}
        title={ed.journeyTitle}
        intro={ed.journeyIntro}
        stages={ed.journeyStages}
        surface="ivory"
      />

      <FullBleedVisualBand
        eyebrow={ed.bandEyebrow}
        title={ed.bandTitle}
        description={ed.bandDescription}
        imageSrc={ed.imageSrc}
        imageAlt={ed.imageAlt}
        points={ed.bandPoints}
        ctaHref={`/contact?industry=${data.slug}`}
        ctaLabel="Upgrade Your Commerce Stack"
      />

      <AsymmetricBentoShowcase
        eyebrow={data.solutions.eyebrow}
        title={data.solutions.title}
        intro={data.solutions.intro}
        items={data.solutions.items}
        surface="beige"
      />

      <InteractiveSolutionTabs
        eyebrow={data.functions.eyebrow}
        title={data.functions.title}
        intro={data.functions.intro}
        items={visual.functionTabs}
        surface="ivory"
      />

      <ChallengeVsSolutionSplit
        eyebrow={data.challenges.eyebrow}
        title={data.challenges.title}
        intro={data.challenges.intro}
        challenges={data.challenges.items}
        solutionTitle={visual.solutionBlueprint.title}
        solutionSummary={visual.solutionBlueprint.summary}
        solutionPillars={visual.solutionBlueprint.pillars}
        surface="sand"
      />

      <IndustryUseCases
        id="use-cases-title"
        eyebrow={data.useCases.eyebrow}
        title={data.useCases.title}
        intro={data.useCases.intro}
        cases={data.useCases.cases}
      />
      <IntegrationSection
        id="integrations-title"
        eyebrow={data.integrations.eyebrow}
        title={data.integrations.title}
        intro={data.integrations.intro}
        items={data.integrations.items}
      />
      <SecuritySection
        id="security-title"
        eyebrow={data.security.eyebrow}
        title={data.security.title}
        intro={data.security.intro}
        note={data.security.note}
        items={data.security.items}
      />
      <TechnologyStack id="tech-title" title={data.technology.title} groups={data.technology.groups} />
      <IndustryFAQs id="faq-title" title={data.faqs.title} items={data.faqs.items} />
    </>
  )
}

/** 8. Legal Services — Professional Digital Operations Experience */
export function LegalServicesLayout({ data }: { data: FlagshipIndustryPageData }) {
  const ed = industryEditorialConfigs["legal-services"]
  const visual = industryVisualSpecs["legal-services"]

  return (
    <>
      <SplitHeroWithFloatingUI
        data={data}
        imageSrc={ed.imageSrc}
        imageAlt={ed.imageAlt}
        mockup={ed.heroMockup}
        darkTheme
      />

      <AsymmetricBentoShowcase
        eyebrow={data.solutions.eyebrow}
        title={data.solutions.title}
        intro={data.solutions.intro}
        items={data.solutions.items}
        featuredNote="AI organizes intake and documents under strict attorney oversight."
        surface="ivory"
      />

      <AsymmetricImageSplit
        eyebrow={data.overview.eyebrow}
        title={data.overview.title}
        description={data.overview.description}
        imageSrc={ed.imageSrc}
        imageAlt={ed.secondaryImageAlt}
        bullets={data.overview.highlights}
        imagePosition="right"
        surface="beige"
        overlayCard={{ label: "Confidentiality", value: "Matter-level access boundaries" }}
      />

      <InteractiveHorizontalJourney
        eyebrow={ed.journeyEyebrow}
        title={ed.journeyTitle}
        intro={ed.journeyIntro}
        stages={ed.journeyStages}
        surface="white"
      />

      <AssistantConversationPreview
        eyebrow={ed.assistantEyebrow}
        title={ed.assistantTitle}
        description={ed.assistantDescription}
        guardrailNote={data.aiSolutions.guardrailNote}
        scenarios={ed.assistantScenarios}
      />

      <InteractiveSolutionTabs
        eyebrow={data.functions.eyebrow}
        title={data.functions.title}
        intro={data.functions.intro}
        items={visual.functionTabs}
        surface="ivory"
      />

      <ChallengeVsSolutionSplit
        eyebrow={data.challenges.eyebrow}
        title={data.challenges.title}
        intro={data.challenges.intro}
        challenges={data.challenges.items}
        solutionTitle={visual.solutionBlueprint.title}
        solutionSummary={visual.solutionBlueprint.summary}
        solutionPillars={visual.solutionBlueprint.pillars}
        surface="sand"
      />

      <SecuritySection
        id="security-title"
        eyebrow={data.security.eyebrow}
        title={data.security.title}
        intro={data.security.intro}
        note={data.security.note}
        items={data.security.items}
      />
      <IntegrationSection
        id="integrations-title"
        eyebrow={data.integrations.eyebrow}
        title={data.integrations.title}
        intro={data.integrations.intro}
        items={data.integrations.items}
      />
      <IndustryUseCases
        id="use-cases-title"
        eyebrow={data.useCases.eyebrow}
        title={data.useCases.title}
        intro={data.useCases.intro}
        cases={data.useCases.cases}
      />
      <AnimatedProcessTimeline
        id="process-title"
        eyebrow="How We Deliver"
        title={data.process.title}
        steps={data.process.steps}
        surface="ivory"
      />
      <TechnologyStack id="tech-title" title={data.technology.title} groups={data.technology.groups} />
      <IndustryFAQs id="faq-title" title={data.faqs.title} items={data.faqs.items} />
    </>
  )
}
