import type { LegalSection } from "@/components/legal/legal-document-layout"
import { siteConfig } from "@/config/site"

/**
 * [REVIEW REQUIRED — LEGAL & BUSINESS CONFIRMATION NEEDED BEFORE FINAL PUBLICATION]
 * 1. Registered legal entity name and official registered office address.
 * 2. Designated privacy contact / Grievance Officer / Data Protection Officer details (if applicable under DPDP / UK / EU rules).
 * 3. Exact retention durations matching CRM, email inbox, and backup policies.
 * 4. Verified list of third-party email, CRM, scheduling, and AI providers actually in production use.
 */
export const privacyMeta = {
  title: "Privacy Policy",
  canonicalPath: "/privacy-policy",
  effectiveDate: "[REVIEW REQUIRED — Confirm Effective Date]",
  lastUpdated: "December 9, 2026 (Draft pending legal review)",
  introduction:
    "At InDemandLabs, we respect your privacy and are committed to protecting the personal information you share with us. This Privacy Policy explains how we collect, use, store, process and protect information when you visit our website, contact us or use our services.",
  draftNotice:
    "Draft Notice: This Privacy Policy is a structured draft awaiting final confirmation of legal entity details, exact retention periods, and counsel review. Statements reflect only capabilities and storage mechanisms verified on the InDemandLabs website.",
} as const

export const privacySections: readonly LegalSection[] = [
  {
    id: "introduction",
    title: "1. Introduction",
    paragraphs: [
      `At ${siteConfig.name} ("InDemandLabs", "we", "our", or "us"), we respect your privacy and are committed to handling personal information transparently and responsibly.`,
      "This Privacy Policy describes how we collect, use, store, process, and protect information when you visit our website, submit an enquiry, book a consultation, or communicate with our team.",
    ],
  },
  {
    id: "about-indemandlabs",
    title: "2. About InDemandLabs",
    paragraphs: [
      `${siteConfig.name} is an AI-first software engineering, web platform, mobile application, and digital growth studio based in India (${siteConfig.address.display}) serving businesses across India, the United States, the United Kingdom, Canada, and other international regions.`,
      "[REVIEW REQUIRED]: Confirm registered legal entity name, corporate address, and designated privacy/grievance contact details.",
    ],
  },
  {
    id: "scope-of-policy",
    title: "3. Scope of This Policy",
    paragraphs: [
      "This Policy applies to information collected through our public website (indemandlabs.com), contact and consultation enquiry forms, direct business email or phone communications, and optional analytics enabled through our cookie consent controls.",
      "It does not govern third-party websites linked from our pages or private end-user data processed inside client-owned production environments, which are governed by each client's own privacy notices and applicable Data Processing terms.",
    ],
  },
  {
    id: "information-we-collect",
    title: "4. Information We Collect",
    paragraphs: [
      "We collect personal information only where it is relevant to our business communications, website security, or optional consented analytics. We do not sell personal information or collect unnecessary sensitive personal data on our public website.",
    ],
  },
  {
    id: "information-you-provide",
    title: "5. Information You Provide to Us",
    paragraphs: [
      "When you submit our contact form, request a project consultation, apply for an open role, or contact us by email, phone, or WhatsApp, you may voluntarily provide:",
    ],
    bullets: [
      "Full name.",
      "Business or company name.",
      "Work email address.",
      "Phone number (where provided).",
      "Project requirements, service or industry interest, target region, and free-text message details.",
      "Communication records when you correspond with our team.",
    ],
  },
  {
    id: "automatically-collected-information",
    title: "6. Automatically Collected Information",
    paragraphs: [
      "When you browse our website, standard web infrastructure and security mechanisms may process limited technical data:",
    ],
    bullets: [
      "IP address and request metadata processed temporarily by server infrastructure and rate-limiting controls to protect forms against automated abuse.",
      "Browser type, device viewport, and referrer information where standard HTTP headers are sent by your browser.",
      "Website usage and page-interaction data only if optional analytics are configured and you explicitly grant consent via our Cookie Preferences panel.",
    ],
  },
  {
    id: "cookies-tracking-technologies",
    title: "7. Cookies & Tracking Technologies",
    paragraphs: [
      "Our website uses strictly necessary browser localStorage (key `idl-cookie-consent-v2`) to remember your cookie consent preferences and version state.",
      "Optional Analytics, Functional, and Marketing categories remain disabled by default until you explicitly opt in. Where optional analytics (such as Google Analytics 4 or Plausible, when configured via environment variables) or embedded scheduling widgets (such as Calendly, when configured) are enabled, they operate in accordance with your consent choices and browser controls.",
      "For complete details and preference management controls, please visit our Cookie Policy (/cookie-policy).",
    ],
  },
  {
    id: "how-we-use-information",
    title: "8. How We Use Your Information",
    paragraphs: ["We use collected information strictly for legitimate business and operational purposes, including:"],
    bullets: [
      "Responding to contact enquiries, consultation requests, and candidate applications.",
      "Evaluating technical requirements and preparing project proposals or scope estimates.",
      "Delivering contracted engineering, design, and advisory services and managing client relationships.",
      "Sending project updates and service-related communications.",
      "Improving website usability, navigation clarity, and content performance (when analytics consent is granted).",
      "Sending permitted business updates or marketing communications where lawful and subject to opt-out.",
      "Maintaining website security, enforcing rate limits, and preventing spam or misuse.",
    ],
  },
  {
    id: "legal-basis-for-processing",
    title: "9. Legal Basis for Processing",
    paragraphs: [
      "Depending on the jurisdiction applicable to your interaction with us, we rely on one or more recognized legal grounds to process personal information:",
    ],
    bullets: [
      "Consent: Such as when you opt in to optional analytics/marketing cookies or submit an enquiry expecting a response.",
      "Contractual or Pre-Contractual Necessity: Processing information needed to prepare a proposal, schedule a requested consultation, or perform a signed Service Agreement.",
      "Legitimate Business Interests: Maintaining website security, preventing automated abuse, and improving our digital presence in a manner proportionate to visitor expectations.",
      "Legal Obligations: Retaining records or responding to lawful requests where required by applicable law.",
    ],
  },
  {
    id: "ai-automated-processing",
    title: "10. AI & Automated Processing",
    paragraphs: [
      "Because InDemandLabs specializes in AI and intelligent automation, we clearly distinguish three separate contexts in which AI or automated tools may relate to data:",
      "1. Data Collected Directly by InDemandLabs: Our public website contact and consultation forms do not make automated binding decisions about visitors. Enquiries are reviewed by human team members.",
      "2. Data Processed Through InDemandLabs' Internal Business Tools: Where our team uses internal productivity, drafting, or workflow tools to organize non-confidential project notes or prepare proposals, we apply internal access controls and avoid exposing sensitive personal data to unauthorized systems. [REVIEW REQUIRED]: Confirm exact internal AI/CRM providers and data-retention controls before final publication.",
      "3. Data Processed by AI Systems Developed or Integrated for Clients: Client projects may involve building or integrating AI workflows that process the Client's own customer interactions or operational records. In those engagements, the Client's instructions, third-party AI provider selections, retention settings, human-review checkpoints, and controller/processor responsibilities are defined explicitly in the applicable Client Service Agreement and Data Processing terms.",
    ],
    note: "We do not invent or claim unverified third-party AI provider retention guarantees. High-impact or regulated decisions should always remain subject to qualified human review.",
  },
  {
    id: "information-sharing-disclosure",
    title: "11. Information Sharing & Disclosure",
    paragraphs: [
      "We do not sell, rent, or trade your personal information. We may share information only in limited, purposeful circumstances:",
    ],
    bullets: [
      "With authorized engineering, design, or project management personnel within InDemandLabs who need access to respond to your enquiry or deliver services.",
      "With essential infrastructure, hosting, email delivery, or scheduling service providers acting on our behalf under appropriate confidentiality and security expectations.",
      "When required to comply with applicable law, regulation, legal process, or enforceable governmental request, or to protect the security and rights of InDemandLabs and our visitors.",
    ],
  },
  {
    id: "third-party-services",
    title: "12. Third-Party Services",
    paragraphs: [
      "Our website may integrate with third-party hosting, email transport, rate-limiting, optional scheduling (such as Calendly when configured), and optional consented analytics services.",
      "Each third-party provider processes data under its own privacy terms. [REVIEW REQUIRED]: Maintain an updated internal sub-processor list matching active production integrations.",
    ],
  },
  {
    id: "international-data-transfers",
    title: "13. International Data Transfers",
    paragraphs: [
      "InDemandLabs operates from India and serves clients globally, including organizations in the United States, United Kingdom, and Canada. Consequently, information you share with us may be transferred to and processed in countries outside your home jurisdiction.",
      "Where cross-border transfers occur, we seek to apply appropriate contractual, technical, and organizational safeguards aligned with applicable regional frameworks—without claiming formal certifications or adequacy status that have not been independently verified:",
    ],
    bullets: [
      "India: Accounting for the Digital Personal Data Protection Act, 2023 (DPDP Act) and the notified Digital Personal Data Protection Rules, 2025, including their phased commencement requirements regarding notice, consent, security safeguards, and grievance redressal.",
      "United Kingdom: Addressing UK GDPR and Data Protection Act 2018 principles, including purpose limitation and appropriate transfer mechanisms where applicable.",
      "United States: Respecting applicable federal and state privacy obligations (such as transparent notice and opt-out expectations where triggered by state thresholds).",
      "Canada: Aligning with PIPEDA and applicable provincial privacy principles regarding consent, safeguarding, and access requests.",
    ],
  },
  {
    id: "data-storage-retention",
    title: "14. Data Storage & Retention",
    paragraphs: [
      "We retain enquiry records, consultation notes, and business correspondence only for as long as reasonably necessary to respond to your request, evaluate or perform a project engagement, maintain security logs, or fulfill legal and accounting obligations.",
      "[REVIEW REQUIRED]: Confirm exact retention periods (in months/years) for contact enquiries, CRM leads, server logs, and project archives before final publication.",
    ],
  },
  {
    id: "data-security",
    title: "15. Data Security",
    paragraphs: [
      "We implement practical technical and organizational measures to help protect personal information against unauthorized access, alteration, or disclosure, including encrypted HTTPS/TLS transport, server-side input validation, Content Security Policy (CSP) headers, and form rate limiting.",
      "While we work to protect data responsibly, no internet transmission or electronic storage system can be guaranteed 100% secure.",
    ],
  },
  {
    id: "your-privacy-rights",
    title: "16. Your Privacy Rights",
    paragraphs: [
      "Depending on where you are located and the specific laws that apply to your relationship with us, you may have rights to:",
    ],
    bullets: [
      "Request access to personal information we hold about you.",
      "Request correction or updating of inaccurate or incomplete personal information.",
      "Request deletion or erasure of personal information where no lawful retention basis remains.",
      "Withdraw consent where processing is based on consent (including optional cookie categories).",
      "Object to or request restriction of certain processing activities where applicable.",
      "Opt out of eligible marketing communications at any time.",
      "Lodge a privacy-related enquiry or complaint with us or, where applicable, a relevant data protection authority.",
    ],
    note: "Privacy rights vary by jurisdiction and do not apply identically in every country. We review and respond to verified requests in accordance with applicable law.",
  },
  {
    id: "marketing-communication-preferences",
    title: "17. Marketing & Communication Preferences",
    paragraphs: [
      "We primarily contact visitors in direct response to project enquiries or scheduled consultations. If we send permitted business updates or informational emails, you may opt out at any time by replying to the email or contacting us at info@indemandlabs.com.",
    ],
  },
  {
    id: "childrens-privacy",
    title: "18. Children's Privacy",
    paragraphs: [
      "Our website and B2B technology services are intended for adult professionals and organizations. We do not knowingly collect personal information from children under 16 (or the applicable age of digital consent in your jurisdiction, including under India's DPDP framework). If you believe a child has submitted personal data to us, please contact us so we can delete it promptly.",
    ],
  },
  {
    id: "external-website-links",
    title: "19. External Website Links",
    paragraphs: [
      "Our website may contain links to third-party platforms, social media channels, or external resources. We are not responsible for the content, security, or privacy practices of external websites.",
    ],
  },
  {
    id: "data-breach-incident-handling",
    title: "20. Data Breach & Incident Handling",
    paragraphs: [
      "We maintain internal procedures to investigate suspected security incidents affecting systems we control, mitigate potential impact, and—where required by applicable law or Client agreement—notify affected individuals, Clients, or relevant authorities within required timelines.",
    ],
  },
  {
    id: "changes-to-privacy-policy",
    title: "21. Changes to This Privacy Policy",
    paragraphs: [
      "We may update this Privacy Policy periodically to reflect changes in our website features, operational practices, or legal requirements. Material updates will be posted on this page with a revised Last Updated date.",
    ],
  },
  {
    id: "contact-privacy-requests",
    title: "22. Contact & Privacy Requests",
    paragraphs: [
      `To exercise applicable privacy rights, ask questions about this Privacy Policy, or submit a privacy concern, please contact ${siteConfig.name} at ${siteConfig.contact.email} or ${siteConfig.contact.phone}.`,
      "[REVIEW REQUIRED]: Add designated Grievance Officer / Data Protection Officer name and postal address if required prior to final publication.",
    ],
  },
] as const
