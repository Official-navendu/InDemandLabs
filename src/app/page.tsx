import type { Metadata } from "next"

import { AgentDemo } from "@/components/home/agent-demo"
import { CapabilityRibbon } from "@/components/home/capability-ribbon"
import { Hero } from "@/components/home/hero"
import { HomeFaq } from "@/components/home/home-faq"
import { IndustriesGrid } from "@/components/home/industries-grid"
import { PlannerWindow } from "@/components/home/planner-window"
import { ProcessFlow } from "@/components/home/process-flow"
import { WhatWeBuild } from "@/components/home/what-we-build"
import { Voices } from "@/components/home/voices"
import { WorkStack } from "@/components/home/work-stack"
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
      <WhatWeBuild />
      <AgentDemo />
      <WorkStack />
      <IndustriesGrid />
      <ProcessFlow />
      <PlannerWindow />
      <Voices />
      <HomeFaq />
      <CtaStrip />
      <JsonLd data={faqSchema(homeFaqs)} />
    </>
  )
}
