import type { LegalSection } from "@/components/legal/legal-document-layout"
import { siteConfig } from "@/config/site"

/**
 * [REVIEW REQUIRED — LEGAL & BUSINESS CONFIRMATION NEEDED BEFORE FINAL PUBLICATION]
 * 1. Registered legal entity name (currently using brand name "InDemand Labs").
 * 2. Registered office address and company registration/CIN/tax identification number.
 * 3. Specific governing law and exclusive/non-exclusive court jurisdiction.
 * 4. Standard commercial invoicing currency, milestone schedules, and refund rules.
 */
export const termsMeta = {
  title: "Terms & Conditions",
  canonicalPath: "/terms-and-conditions",
  effectiveDate: "[REVIEW REQUIRED — Confirm Effective Date]",
  lastUpdated: "December 9, 2026 (Draft pending legal review)",
  introduction:
    "These Terms & Conditions govern your access to and use of the InDemandLabs website, services, digital solutions and related offerings. By accessing our website or engaging our services, you agree to these terms.",
  draftNotice:
    "Draft Notice: This document is provided as a structured draft requiring review and confirmation by qualified legal counsel and InDemand Labs leadership prior to final legal reliance. Public website terms do not replace a separately signed client Master Services Agreement (MSA) or Statement of Work (SOW).",
} as const

export const termsSections: readonly LegalSection[] = [
  {
    id: "introduction-agreement",
    title: "1. Introduction & Agreement",
    paragraphs: [
      `These Terms & Conditions ("Terms") govern your access to and use of the ${siteConfig.name} website (${siteConfig.url}), informational materials, consultation booking workflows, and general service descriptions.`,
      "By accessing, browsing, or submitting an enquiry through this website, you acknowledge that you have read, understood, and agree to be bound by these Terms. If you do not agree with any provision of these Terms, please discontinue using the website.",
      "Important Distinction: These public Terms & Conditions govern general website access and preliminary enquiries. Specific commercial engagements, software delivery, AI engineering, and digital marketing retainers are governed by separately executed written agreements (such as a Master Services Agreement and Statement of Work).",
    ],
  },
  {
    id: "about-indemandlabs",
    title: "2. About InDemandLabs",
    paragraphs: [
      `${siteConfig.name} ("InDemandLabs", "we", "our", or "us") is a technology and software engineering studio operating from India (${siteConfig.address.display}) and serving businesses globally, including clients in the United States, United Kingdom, Canada, and India.`,
      "[REVIEW REQUIRED]: Insert confirmed registered legal entity name, corporate registration number, and official registered office address here prior to final publication.",
    ],
  },
  {
    id: "definitions",
    title: "3. Definitions",
    paragraphs: ["In these Terms & Conditions, the following definitions apply:"],
    bullets: [
      '"Website" refers to the public web pages, interactive demonstrations, forms, and content hosted at indemandlabs.com and its associated subdomains.',
      '"Visitor" or "User" refers to any individual or organization browsing the Website or submitting an enquiry or consultation request.',
      '"Client" refers to an organization or authorized representative that enters into a separate written Service Agreement, Proposal, or Statement of Work with InDemandLabs.',
      '"Services" refers to AI and intelligent automation engineering, website development, web and mobile application development, digital marketing, and advisory engagements offered by InDemandLabs.',
      '"Service Agreement" refers to a separately signed Master Services Agreement (MSA), Statement of Work (SOW), or written commercial contract between InDemandLabs and a Client.',
      '"Deliverables" refers to agreed software, designs, documentation, or campaign assets specified in an executed Service Agreement.',
    ],
  },
  {
    id: "scope-of-services",
    title: "4. Scope of Services",
    paragraphs: [
      "InDemandLabs provides technology consulting, custom AI workflow and agent engineering, full-stack website and SaaS development, cross-platform mobile and web application engineering, and digital growth and marketing services.",
      "Descriptions of capabilities, illustrative workflows, industry use cases, and demo interfaces on this Website are informational and showcase typical engineering patterns. Exact deliverables, technical specifications, service levels, and exclusions for any client engagement are established strictly in a signed Service Agreement.",
    ],
  },
  {
    id: "website-usage-eligibility",
    title: "5. Website Usage & Eligibility",
    paragraphs: [
      "This Website is intended for business professionals, authorized organizational representatives, and individuals who are legally capable of entering into binding business discussions (and at least 18 years of age or the age of majority in their jurisdiction).",
      "You agree to use this Website solely for lawful informational, evaluation, and business enquiry purposes. You must not:",
    ],
    bullets: [
      "Attempt to probe, scan, or test the vulnerability of the Website or bypass rate-limiting, authentication, or security headers.",
      "Submit automated spam, malicious payloads, or misleading contact information through website forms.",
      "Scrape, mirror, or systematically extract website content or visual assets for competing commercial reuse without prior written permission.",
      "Use the Website in any manner that violates applicable local, national, or international laws or regulations.",
    ],
  },
  {
    id: "user-accounts-information",
    title: "6. User Accounts & Information",
    paragraphs: [
      "The public InDemandLabs Website does not currently require public visitor account registration. When you submit a contact form, book a consultation, or communicate with our team, you agree to provide accurate, current, and truthful business and contact information.",
      "If a separate client portal, staging environment, or project workspace is provisioned during a client engagement, you are responsible for maintaining the confidentiality of your access credentials and notifying us promptly of any unauthorized access.",
    ],
  },
  {
    id: "project-engagement-requirements",
    title: "7. Project Engagement & Requirements",
    paragraphs: [
      "Submitting a contact enquiry, requesting a quote, or scheduling a discovery consultation initiates a preliminary evaluation and does not create a binding obligation for either party to proceed with a project.",
      "Before formal engineering begins, both parties align on business objectives, functional scope, technical integrations, target user roles, security expectations, and operational constraints during discovery.",
    ],
  },
  {
    id: "proposals-service-agreements",
    title: "8. Proposals & Service Agreements",
    paragraphs: [
      "Following discovery, InDemandLabs may issue a written proposal, Statement of Work (SOW), or Master Services Agreement (MSA) detailing deliverables, milestones, timelines, fees, and assumptions.",
      "Where any conflict exists between general statements on this Website (including these Terms & Conditions) and an executed Service Agreement, the terms of the signed Service Agreement shall prevail for that project.",
    ],
  },
  {
    id: "payments-invoicing-taxes",
    title: "9. Payments, Invoicing & Taxes",
    paragraphs: [
      "Commercial fees, billing milestones, accepted payment methods, invoicing currencies, late-payment terms, and any applicable refund or cancellation conditions are governed exclusively by the relevant signed Proposal or Service Agreement.",
      "Unless explicitly stated otherwise in writing, quoted project fees exclude applicable taxes, duties, withholding taxes, third-party software licenses, cloud hosting usage, API token fees, and paid media budgets, which remain the Client's responsibility.",
      "[REVIEW REQUIRED]: Confirm standard payment terms, deposit structure, and refund/cancellation policy with finance and legal counsel.",
    ],
  },
  {
    id: "project-timelines-delivery",
    title: "10. Project Timelines & Delivery",
    paragraphs: [
      "Estimated delivery schedules depend on mutually agreed scope, timely Client feedback, access to required third-party accounts or APIs, and prompt provision of content or domain approvals.",
      "Delays in Client approvals, third-party vendor onboarding, or material changes to agreed specifications may require timeline adjustments documented in writing between both parties.",
    ],
  },
  {
    id: "revisions-change-requests",
    title: "11. Revisions & Change Requests",
    paragraphs: [
      "Agreed design and development phases typically include structured review cycles defined in the applicable Statement of Work.",
      "Requests that introduce new features, alter core architecture, or expand agreed scope beyond the documented baseline are handled through a formal Change Request process specifying updated effort, timeline, and fee impact prior to implementation.",
    ],
  },
  {
    id: "intellectual-property-rights",
    title: "12. Intellectual Property Rights",
    paragraphs: [
      "Website Content: All text, brand marks, visual compositions, custom illustrations, layouts, and source code published on this Website remain the intellectual property of InDemandLabs or its licensors. No license or ownership right is transferred to Website visitors.",
      "Client Project Intellectual Property: Ownership and licensing of custom project deliverables are governed by the applicable signed Service Agreement and are subject to the following principles:",
    ],
    bullets: [
      "Client-Specific Deliverables: Upon full settlement of agreed fees under a signed Service Agreement, custom application code and bespoke deliverables created specifically for the Client transfer to the Client as defined in that agreement.",
      "Pre-Existing & Reusable Components: InDemandLabs retains ownership of its pre-existing libraries, architectural templates, boilerplates, automation patterns, and non-client-specific utilities, granting the Client a non-exclusive license to use any such components embedded within the delivered project.",
      "Third-Party & Open-Source Software: Deliverables may incorporate open-source packages or commercial third-party SDKs, which remain governed by their respective licenses.",
      "Source Code Handover: Repository transfer, documentation handover, and environment credentials occur according to the handover milestones in the signed Service Agreement.",
      "Portfolio Display: Unless restricted by a written confidentiality or non-disclosure clause, InDemandLabs may reference the general nature of non-confidential work in its portfolio only with appropriate Client permission.",
    ],
  },
  {
    id: "third-party-services-integrations",
    title: "13. Third-Party Services & Integrations",
    paragraphs: [
      "Our Website and custom client solutions may integrate with third-party hosting providers, cloud platforms, payment gateways, CRMs, analytics tools, scheduling widgets, or AI model APIs.",
      "Third-party platforms operate under their own terms of service, pricing, uptime SLAs, and privacy policies. InDemandLabs is not responsible for outages, policy changes, API deprecations, or fee adjustments introduced by third-party vendors.",
    ],
  },
  {
    id: "ai-services-automation-disclaimer",
    title: "14. AI Services & Automation Disclaimer",
    paragraphs: [
      "InDemandLabs designs and integrates artificial intelligence agents, conversational assistants, and workflow automation systems. Because probabilistic AI models and automated pipelines carry inherent technical limitations, the following terms apply:",
    ],
    bullets: [
      "Inaccuracy & Completeness: AI-generated outputs may occasionally be inaccurate, incomplete, outdated, or reflect unintended interpretations of source prompts.",
      "Non-Deterministic Behavior: AI systems may generate different outputs for similar or identical requests over time or across model updates.",
      "Mandatory Human Oversight: High-impact, regulated, clinical, financial, legal, safety-critical, or irreversible business decisions must not rely solely on automated AI outputs without qualified human review.",
      "No Professional Advice Replacement: AI assistants and workflow tools built or demonstrated by InDemandLabs support operational efficiency and do not replace licensed medical, legal, financial, or compliance professionals.",
      "Client Governance: Clients deploying AI workflows are responsible for reviewing outputs, configuring appropriate guardrails, and validating results for their specific operational context.",
    ],
    note: "Please also review our Responsible AI Policy (/responsible-ai-policy) for our broader governance principles on human oversight, transparency, and prohibited uses.",
  },
  {
    id: "client-responsibilities",
    title: "15. Client Responsibilities",
    paragraphs: [
      "To enable smooth project delivery and ongoing digital operations, Clients are responsible for:",
    ],
    bullets: [
      "Designating an authorized point of contact for timely reviews, approvals, and scope sign-offs.",
      "Ensuring that all copy, datasets, brand assets, and customer lists supplied to InDemandLabs are lawfully obtained and do not infringe third-party rights.",
      "Maintaining direct ownership and billing of Client-owned domains, cloud accounts, advertising accounts, and third-party API subscriptions unless otherwise agreed in writing.",
      "Software & Development Scope: Reviewing staging builds against agreed acceptance criteria, funding ongoing third-party hosting/subscription costs, and confirming post-launch maintenance or support retainers if ongoing updates are required after any agreed post-launch bug-fix window.",
      "Marketing Services Scope: Retaining direct ownership of advertising accounts, funding media spend directly with ad platforms, complying with third-party advertising platform policies, and acknowledging that digital marketing services involve no guaranteed search rankings, lead volumes, ad approvals, or revenue outcomes.",
    ],
  },
  {
    id: "confidentiality",
    title: "16. Confidentiality",
    paragraphs: [
      "Both parties agree to treat non-public business, technical, commercial, and architectural information shared during discovery or project delivery as confidential, using it solely for evaluating or performing the engagement.",
      "Where formal mutual non-disclosure terms are required prior to sharing sensitive technical or business documentation, InDemandLabs is happy to execute a separate Non-Disclosure Agreement (NDA).",
    ],
  },
  {
    id: "data-protection-privacy",
    title: "17. Data Protection & Privacy",
    paragraphs: [
      "Our collection and handling of personal information submitted through this Website is governed by our Privacy Policy (/privacy-policy) and Cookie Policy (/cookie-policy).",
      "For client projects involving the processing of end-user or customer personal data, specific controller/processor roles, security safeguards, sub-processor approvals, and regional data protection obligations are governed by dedicated Data Processing terms in the applicable Client agreement.",
    ],
  },
  {
    id: "warranties-service-limitations",
    title: "18. Warranties & Service Limitations",
    paragraphs: [
      'This Website and its informational content are provided on an "as is" and "as available" basis without warranties of any kind, whether express or implied, including implied warranties of accuracy, fitness for a particular purpose, or non-infringement.',
      "Any project-specific technical warranties, post-launch defect remediation windows, or uptime commitments apply solely if and as expressly stated in a signed Service Agreement.",
    ],
  },
  {
    id: "limitation-of-liability",
    title: "19. Limitation of Liability",
    paragraphs: [
      "To the fullest extent permitted by applicable law, InDemandLabs and its team members shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or loss of profits, revenue, data, or business opportunity arising out of or related to your use of or inability to use this Website.",
      "Liability caps and remedies for contracted Client projects are governed exclusively by the applicable signed Service Agreement.",
    ],
  },
  {
    id: "indemnification",
    title: "20. Indemnification",
    paragraphs: [
      "You agree to indemnify and hold harmless InDemandLabs and its personnel from claims, damages, or expenses arising out of your unlawful use of this Website, breach of these Terms, or infringement of third-party intellectual property or privacy rights in materials you submit to us.",
    ],
  },
  {
    id: "suspension-termination",
    title: "21. Suspension & Termination",
    paragraphs: [
      "We reserve the right to restrict, suspend, or block access to this Website or reject submissions from users or automated systems that violate these Terms, abuse form endpoints, or pose security risks.",
      "Termination rights, notice periods, and wind-down handover obligations for active Client engagements are governed by the applicable signed Service Agreement.",
    ],
  },
  {
    id: "website-availability-maintenance",
    title: "22. Website Availability & Maintenance",
    paragraphs: [
      "While we strive to keep this Website reliable, fast, and up to date, we do not guarantee uninterrupted or error-free availability and may perform maintenance, content updates, or feature changes without prior notice.",
    ],
  },
  {
    id: "external-links-resources",
    title: "23. External Links & Resources",
    paragraphs: [
      "This Website may include links to external websites, social media profiles, or third-party scheduling and documentation tools. Such links are provided for convenience only, and InDemandLabs does not control or assume responsibility for external content or practices.",
    ],
  },
  {
    id: "force-majeure",
    title: "24. Force Majeure",
    paragraphs: [
      "Neither InDemandLabs nor a Website user or Client shall be held liable for delays or failure to perform obligations caused by events beyond reasonable control, including natural disasters, power or telecommunications outages, major cloud infrastructure disruptions, governmental actions, or public emergencies.",
    ],
  },
  {
    id: "governing-law-jurisdiction",
    title: "25. Governing Law & Jurisdiction",
    paragraphs: [
      "[REVIEW REQUIRED]: Confirm exact governing law (e.g., laws of India) and specific city/court jurisdiction with qualified legal counsel prior to final publication.",
      "Subject to mandatory statutory protections applicable to visitors in their local jurisdiction, these Terms & Conditions shall be interpreted in accordance with the governing law confirmed by InDemandLabs, and any project-specific disputes shall follow the jurisdiction and dispute resolution mechanism agreed in the relevant signed Service Agreement.",
    ],
  },
  {
    id: "changes-to-terms",
    title: "26. Changes to These Terms",
    paragraphs: [
      "We may revise these Terms & Conditions periodically to reflect updates to our Website, service offerings, or applicable legal requirements. The updated version will be published on this page with an updated revision date. Continued use of the Website after changes are posted constitutes acceptance of the revised Terms.",
    ],
  },
  {
    id: "contact-information",
    title: "27. Contact Information",
    paragraphs: [
      `If you have questions about these Terms & Conditions or wish to request formal contract documentation for an upcoming project, please contact ${siteConfig.name} at ${siteConfig.contact.email} or by phone at ${siteConfig.contact.phone}.`,
    ],
  },
] as const
