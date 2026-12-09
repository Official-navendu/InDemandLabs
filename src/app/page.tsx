import type { Metadata } from "next"

import { AgentDemo } from "@/components/home/agent-demo"
import { Blueprints } from "@/components/home/blueprints"
import { CapabilityRibbon } from "@/components/home/capability-ribbon"
import { Hero } from "@/components/home/hero"
import { DigitalStage } from "@/components/home/digital-stage"
import { HomeFaq } from "@/components/home/home-faq"
import { IndustriesShowcase } from "@/components/home/industries-showcase"
import { PlannerWindow } from "@/components/home/planner-window"
import { ProcessFlow } from "@/components/home/process-flow"
import { SavingsCalculator } from "@/components/home/savings-calculator"
import { ServicesBento } from "@/components/home/services-bento"
import { Voices } from "@/components/home/voices"
import { WorkStack } from "@/components/home/work-stack"
import { Worries } from "@/components/home/worries"
import { CtaStrip } from "@/components/sections/cta-strip"
import { JsonLd } from "@/components/seo/json-ld"
import { siteConfig } from "@/config/site"
import { homeFaqs } from "@/data/home"
import { faqSchema, pageMetadata } from "@/lib/seo"

export const metadata: Metadata = pageMetadata({
  title: `${siteConfig.name} — AI agents, automation & software development company in India`,
  description:
    "AI agents, workflow automation, SaaS, web and mobile apps — designed and built by a senior studio in India for startups, SMBs and enterprises worldwide.",
  path: "/",
  absoluteTitle: true,
})

export default function HomePage() {
  return (
    <>
      <Hero />
      <CapabilityRibbon />
      <ServicesBento />
      <IndustriesShowcase />
      <DigitalStage />
      <Worries />
      <AgentDemo />
      <Blueprints />
      <WorkStack />
      <ProcessFlow />
      <SavingsCalculator />
      <PlannerWindow />
      <Voices />
      <HomeFaq />
      <CtaStrip />
      <JsonLd data={faqSchema(homeFaqs)} />
    </>
  )
}
