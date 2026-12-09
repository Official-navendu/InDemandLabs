import type { LegalSection } from "@/components/legal/legal-document-layout"
import { siteConfig } from "@/config/site"

/**
 * [REVIEW REQUIRED]: Confirm any additional third-party analytics, marketing, or scheduling tools
 * added to production environment variables before final legal sign-off.
 */
export const cookieMeta = {
  title: "Cookie Policy",
  canonicalPath: "/cookie-policy",
  effectiveDate: "[REVIEW REQUIRED — Confirm Effective Date]",
  lastUpdated: "December 9, 2026 (Draft pending legal review)",
  introduction:
    "This Cookie Policy explains how InDemandLabs uses strictly necessary browser storage and optional cookie categories on our website, and how you can accept, reject, or customize your preferences at any time.",
  draftNotice:
    "Draft Notice: This Cookie Policy documents only browser storage and optional analytics/scheduling mechanisms actually supported in the InDemandLabs codebase, without inventing cookie names, unconfigured vendors, or unverified expiration schedules.",
} as const

export const cookieSections: readonly LegalSection[] = [
  {
    id: "what-are-cookies",
    title: "1. What Are Cookies?",
    paragraphs: [
      "Cookies and similar browser storage technologies (such as `localStorage`) are small text files or structured entries saved on your device by your web browser when you visit a website.",
      "They allow websites to maintain essential state, remember user consent selections, support security controls, and—only where permitted and consented—understand aggregate site usage.",
    ],
  },
  {
    id: "types-of-cookies-we-use",
    title: "2. Types of Cookies We Use",
    paragraphs: [
      "InDemandLabs organizes browser storage and optional cookies into four transparent categories inside our Cookie Consent & Preferences panel:",
    ],
    bullets: [
      "Essential (Strictly Necessary): Always enabled to support core website operation and store your consent decision.",
      "Analytics: Disabled by default; enabled only when you explicitly consent.",
      "Functional: Disabled by default; supports optional embedded interface preferences when enabled.",
      "Marketing & Advertising: Disabled by default; enabled only when you explicitly consent.",
    ],
  },
  {
    id: "essential-cookies",
    title: "3. Essential Cookies",
    paragraphs: [
      "Strictly necessary storage is required for the core operation and security of the website and cannot be disabled through our preference toggles.",
      "Specifically, our consent manager stores your selected category preferences, consent version (`1`), and consent timestamp in browser `localStorage` under the key `idl-cookie-consent-v2` so your privacy choice is remembered across page loads.",
    ],
  },
  {
    id: "analytics-cookies",
    title: "4. Analytics Cookies",
    paragraphs: [
      "Optional analytics tools—specifically Google Analytics 4 (`NEXT_PUBLIC_GA_ID`) or Plausible (`NEXT_PUBLIC_PLAUSIBLE_DOMAIN`) when configured in our deployment environment—help us understand aggregate page visits and navigation patterns.",
      "Analytics scripts are never loaded before you grant explicit consent for the Analytics category. If you decline or withdraw consent, analytics scripts remain inactive.",
    ],
  },
  {
    id: "functional-cookies",
    title: "5. Functional Cookies",
    paragraphs: [
      "Optional functional preferences support enhanced interactive widgets and embedded experience preferences when configured and enabled.",
      "Like analytics and marketing, functional storage remains off unless you choose to accept all cookies or enable the Functional toggle in Cookie Preferences.",
    ],
  },
  {
    id: "marketing-advertising-cookies",
    title: "6. Marketing & Advertising Cookies",
    paragraphs: [
      "Optional marketing cookies are reserved for measuring campaign attribution or advertising performance if advertising tags are configured in the future.",
      "Currently, marketing cookies remain disabled unless explicitly enabled through your consent selection.",
    ],
  },
  {
    id: "third-party-cookies",
    title: "7. Third-Party Cookies",
    paragraphs: [
      "If you enable optional analytics or interact with embedded third-party scheduling tools (such as Calendly on our consultation booking page when configured via `NEXT_PUBLIC_CALENDLY_URL`), or follow outbound links to external platforms, those third-party services may set cookies governed by their own privacy and cookie policies.",
      "[REVIEW REQUIRED]: Verify any active third-party scripts or embeds enabled in production environment variables.",
    ],
  },
  {
    id: "cookie-consent-preferences",
    title: "8. Cookie Consent & Preferences",
    paragraphs: [
      "On your first visit (and whenever our consent version is updated), our Cookie Preferences popup lets you choose to Accept All, Reject Optional cookies, or Customize individual categories (Analytics, Functional, Marketing).",
      "You can reopen the preference panel at any time by clicking the Manage Cookie Preferences button on this page or the Cookie Settings control in the website footer.",
    ],
  },
  {
    id: "how-to-manage-cookies",
    title: "9. How to Manage Cookies",
    paragraphs: [
      "In addition to using our on-site Cookie Preferences panel, you can clear `localStorage` entries or block/delete cookies directly through your browser privacy settings (Chrome, Safari, Firefox, Edge).",
      "Note that clearing browser storage or blocking strictly necessary storage may reset your saved consent choice and cause the consent prompt to appear again on your next visit.",
    ],
  },
  {
    id: "policy-updates",
    title: "10. Policy Updates",
    paragraphs: [
      "We may update this Cookie Policy whenever we add, remove, or modify supported browser technologies or when legal requirements change. Material updates increment our consent version so visitors can review and reconfirm preferences.",
    ],
  },
  {
    id: "contact-information",
    title: "11. Contact Information",
    paragraphs: [
      `If you have questions about how ${siteConfig.name} uses browser storage or cookies, please email ${siteConfig.contact.email} or call ${siteConfig.contact.phone}. You may also review our Privacy Policy (/privacy-policy) and Terms & Conditions (/terms-and-conditions).`,
    ],
  },
] as const
