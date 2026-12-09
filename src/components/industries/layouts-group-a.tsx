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
  AIIndustrySolutions,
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

/** 1. Healthcare — Clinical Technology Experience */
export function HealthcareLayout({ data }: { data: FlagshipIndustryPageData }) {
  const ed = industryEditorialConfigs.healthcare
  const visual = industryVisualSpecs.healthcare

  return (
    <>
      <SplitHeroWithFloatingUI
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

      <AsymmetricImageSplit
        eyebrow={data.overview.eyebrow}
        title={data.overview.title}
        description={data.overview.description}
        imageSrc={ed.imageSrc}
        imageAlt={ed.secondaryImageAlt}
        bullets={data.overview.highlights}
        imagePosition="left"
        surface="white"
        overlayCard={{ label: "Scope Boundary", value: "Non-diagnostic admin automation" }}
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

      <AssistantConversationPreview
        eyebrow={ed.assistantEyebrow}
        title={ed.assistantTitle}
        description={ed.assistantDescription}
        guardrailNote={data.aiSolutions.guardrailNote}
        scenarios={ed.assistantScenarios}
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

      <InteractiveSolutionTabs
        eyebrow={data.functions.eyebrow}
        title={data.functions.title}
        intro={data.functions.intro}
        items={visual.functionTabs}
        surface="sand"
      />

      <WorkflowPipelineDiagram
        eyebrow={visual.workflowDiagram.eyebrow}
        title={visual.workflowDiagram.title}
        intro={visual.workflowDiagram.intro}
        steps={visual.workflowDiagram.steps}
        oversightNote={visual.workflowDiagram.oversightNote}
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

/** 2. Education — Intelligent Learning Experience */
export function EducationLayout({ data }: { data: FlagshipIndustryPageData }) {
  const ed = industryEditorialConfigs.education
  const visual = industryVisualSpecs.education

  return (
    <>
      <WideCanvasOverlapHero
        data={data}
        imageSrc={ed.imageSrc}
        imageAlt={ed.imageAlt}
        mockup={ed.heroMockup}
      />

      <AsymmetricBentoShowcase
        eyebrow={data.solutions.eyebrow}
        title={data.solutions.title}
        intro={data.solutions.intro}
        items={data.solutions.items}
        featuredNote="Built for universities, edtech startups, and cohort training academies."
        surface="beige"
      />

      <InteractiveHorizontalJourney
        eyebrow={ed.journeyEyebrow}
        title={ed.journeyTitle}
        intro={ed.journeyIntro}
        stages={ed.journeyStages}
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
        surface="white"
        overlayCard={{ label: "Campus Readiness", value: "Web & mobile cohort access" }}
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

/** 3. Real Estate — Property & Digital Commerce Experience */
export function RealEstateLayout({ data }: { data: FlagshipIndustryPageData }) {
  const ed = industryEditorialConfigs["real-estate"]
  const visual = industryVisualSpecs["real-estate"]

  return (
    <>
      <FullBleedOverlayHero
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
        surface="ivory"
        overlayCard={{ label: "Lead Capture", value: "24/7 tour qualification" }}
      />

      <InteractiveSolutionTabs
        eyebrow={data.functions.eyebrow}
        title={data.functions.title}
        intro={data.functions.intro}
        items={visual.functionTabs}
        surface="sand"
      />

      <FullBleedVisualBand
        eyebrow={ed.bandEyebrow}
        title={ed.bandTitle}
        description={ed.bandDescription}
        imageSrc={ed.imageSrc}
        imageAlt={ed.imageAlt}
        points={ed.bandPoints}
        ctaHref={`/contact?industry=${data.slug}`}
        ctaLabel="Plan Your Property Platform"
      />

      <InteractiveHorizontalJourney
        eyebrow={ed.journeyEyebrow}
        title={ed.journeyTitle}
        intro={ed.journeyIntro}
        stages={ed.journeyStages}
        surface="ivory"
      />

      <AsymmetricBentoShowcase
        eyebrow={data.solutions.eyebrow}
        title={data.solutions.title}
        intro={data.solutions.intro}
        items={data.solutions.items}
        surface="beige"
      />

      <AssistantConversationPreview
        eyebrow={ed.assistantEyebrow}
        title={ed.assistantTitle}
        description={ed.assistantDescription}
        scenarios={ed.assistantScenarios}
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

/** 4. Fintech — Financial Intelligence Experience */
export function FintechLayout({ data }: { data: FlagshipIndustryPageData }) {
  const ed = industryEditorialConfigs.fintech
  const visual = industryVisualSpecs.fintech

  return (
    <>
      <DeepEmeraldCommandHero
        data={data}
        imageSrc={ed.imageSrc}
        imageAlt={ed.imageAlt}
        mockup={ed.heroMockup}
        highlights={ed.heroHighlights}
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

      <AsymmetricBentoShowcase
        eyebrow={data.solutions.eyebrow}
        title={data.solutions.title}
        intro={data.solutions.intro}
        items={data.solutions.items}
        featuredNote="Provider-backed verification, encrypted audit trails, and role-gated approvals."
        surface="beige"
      />

      <InteractiveHorizontalJourney
        eyebrow={ed.journeyEyebrow}
        title={ed.journeyTitle}
        intro={ed.journeyIntro}
        stages={ed.journeyStages}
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
        surface="white"
        overlayCard={{ label: "Compliance Architecture", value: "Jurisdiction-aware controls" }}
      />

      <AssistantConversationPreview
        eyebrow={ed.assistantEyebrow}
        title={ed.assistantTitle}
        description={ed.assistantDescription}
        guardrailNote={data.aiSolutions.guardrailNote}
        scenarios={ed.assistantScenarios}
      />

      <WorkflowPipelineDiagram
        eyebrow={visual.workflowDiagram.eyebrow}
        title={visual.workflowDiagram.title}
        intro={visual.workflowDiagram.intro}
        steps={visual.workflowDiagram.steps}
        oversightNote={visual.workflowDiagram.oversightNote}
        surface="sand"
      />

      <InteractiveSolutionTabs
        eyebrow={data.functions.eyebrow}
        title={data.functions.title}
        intro={data.functions.intro}
        items={visual.functionTabs}
        surface="ivory"
      />

      <AIIndustrySolutions
        id="ai-solutions-title"
        eyebrow={data.aiSolutions.eyebrow}
        title={data.aiSolutions.title}
        intro={data.aiSolutions.intro}
        guardrailNote={data.aiSolutions.guardrailNote}
        items={data.aiSolutions.items}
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
      <TechnologyStack id="tech-title" title={data.technology.title} groups={data.technology.groups} />
      <IndustryFAQs id="faq-title" title={data.faqs.title} items={data.faqs.items} />
    </>
  )
}
