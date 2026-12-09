import type { LegalSection } from "@/components/legal/legal-document-layout"
import { siteConfig } from "@/config/site"

/**
 * [REVIEW REQUIRED — LEGAL & GOVERNANCE CONFIRMATION BEFORE PUBLICATION]
 * Confirm alignment with internal client AI delivery guidelines and any sector-specific client policies.
 */
export const responsibleAiMeta = {
  title: "Responsible AI Policy",
  canonicalPath: "/responsible-ai-policy",
  effectiveDate: "[REVIEW REQUIRED — Confirm Effective Date]",
  lastUpdated: "December 9, 2026 (Draft pending legal review)",
  introduction:
    "This Responsible AI Policy outlines InDemandLabs' principles, safeguards, and practical boundaries for designing, integrating, and deploying artificial intelligence and intelligent automation systems.",
  draftNotice:
    "Draft Notice: This policy reflects InDemandLabs' engineering principles and does not claim formal third-party AI certifications, external audits, or regulatory pre-approvals that have not been independently obtained.",
} as const

export const responsibleAiSections: readonly LegalSection[] = [
  {
    id: "purpose-scope",
    title: "1. Purpose & Scope",
    paragraphs: [
      `Artificial intelligence and workflow automation are central to what ${siteConfig.name} builds. This Responsible AI Policy explains how we approach AI engineering for our own demonstrations and for client systems.`,
      "Our core philosophy is clear: AI solutions are engineered to support people and streamline business operations—not to automatically replace qualified professional judgment, human accountability, or regulated oversight.",
    ],
  },
  {
    id: "responsible-ai-principles",
    title: "2. Responsible AI Principles",
    paragraphs: ["Every AI-enabled capability we design is guided by five practical principles:"],
    bullets: [
      "Human-Centered Support: AI augments teams by reducing repetitive administrative tasks and accelerating information retrieval.",
      "Transparency: Users and operators should understand when they are interacting with an automated assistant or viewing AI-generated summaries.",
      "Proportionality & Guardrails: System permissions, tool calls, and data access are scoped strictly to the task at hand.",
      "Privacy & Minimization: Only necessary context is sent to AI pipelines, respecting client confidentiality and regional privacy frameworks.",
      "Continuous Validation: Prompt behavior, fallback paths, and edge cases are tested before deployment and monitored over time.",
    ],
  },
  {
    id: "ai-transparency",
    title: "3. AI Transparency",
    paragraphs: [
      "Where AI assistants, conversational bots, or automated workflows interact with end users or staff, we design clear UI labeling—such as identifying automated assistants and marking illustrative previews on our website—so users know when content is AI-assisted.",
      "In client solutions, we recommend clearly disclosing automated chat/voice interactions and providing accessible escalation paths to human staff.",
    ],
  },
  {
    id: "human-oversight",
    title: "4. Human Oversight",
    paragraphs: [
      "Automated AI systems should never operate without appropriate human-in-the-loop controls in sensitive or high-consequence contexts.",
      "Across healthcare, financial operations, legal administration, hiring, and customer escalations, we architect approval queues, confidence thresholds, and direct handoffs so qualified professionals retain final decision-making authority.",
    ],
  },
  {
    id: "ai-accuracy-limitations",
    title: "5. AI Accuracy & Limitations",
    paragraphs: [
      "Large language models and probabilistic AI components have well-known technical limitations that clients and users must understand:",
    ],
    bullets: [
      "Outputs may occasionally be inaccurate, incomplete, or misinterpret ambiguous prompts.",
      "Similar prompts may yield varying responses across executions or model updates.",
      "AI-generated summaries, classifications, or drafts should be reviewed by qualified personnel before external publication or operational execution.",
      "AI systems built by InDemandLabs are never intended as substitutes for licensed medical diagnosis, legal advice, financial compliance determinations, or safety-critical engineering.",
    ],
  },
  {
    id: "data-privacy-in-ai",
    title: "6. Data Privacy in AI Systems",
    paragraphs: [
      "When architecting AI workflows for clients, we prioritize data minimization, role-based access control, and tenant isolation so prompts and retrieved context remain scoped to authorized users.",
      "Data processing instructions, sub-processor approvals, and retention controls for client AI deployments are governed by written Client agreements and applicable privacy laws (including India's DPDP Act, 2023 and DPDP Rules, 2025, UK GDPR, and applicable US/Canadian requirements).",
    ],
  },
  {
    id: "security-risk-management",
    title: "7. Security & Risk Management",
    paragraphs: [
      "We apply practical application-security controls around AI integrations, including server-side API key management, input validation, prompt-boundary structuring, rate limiting, and logging of automated tool actions.",
      "For high-impact workflows, we evaluate failure modes—such as hallucinated actions, unauthorized data retrieval, or cascading automation loops—and implement deterministic fallbacks.",
    ],
  },
  {
    id: "prohibited-ai-uses",
    title: "8. Prohibited AI Uses",
    paragraphs: ["InDemandLabs will not knowingly design, build, or support AI systems intended for:"],
    bullets: [
      "Deceptive impersonation, fraud, phishing, or non-consensual synthetic media.",
      "Bypassing authentication, access controls, rate limits, or security safeguards.",
      "Autonomous clinical diagnosis, unreviewed prescribing, or unauthorized practice of law.",
      "Unlawful surveillance, discriminatory profiling, or violation of applicable human rights and privacy laws.",
      "Generating or distributing illegal, abusive, or harmful content.",
    ],
  },
  {
    id: "third-party-ai-providers",
    title: "9. Third-Party AI Providers",
    paragraphs: [
      "Client AI solutions may integrate with third-party foundation model APIs, vector stores, or orchestration platforms selected for the project's technical and compliance needs.",
      "We do not claim unverified guarantees regarding third-party provider retention or training practices; instead, provider selection, enterprise API terms, and zero-retention/opt-out configurations are evaluated and documented per Client engagement.",
    ],
  },
  {
    id: "contact-information",
    title: "10. Contact Information",
    paragraphs: [
      `Questions, feedback, or governance enquiries regarding this Responsible AI Policy may be sent to ${siteConfig.name} at ${siteConfig.contact.email} or ${siteConfig.contact.phone}.`,
    ],
  },
] as const
