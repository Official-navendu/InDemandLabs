import type { InteractiveTabItem } from "@/components/detail/interactive-tabs"
import type { FlagshipSlug } from "./flagship-services"

export type ServiceVisualSpec = {
  heroStrip: readonly string[]
  solutionBlueprint: {
    title: string
    summary: string
    pillars: readonly string[]
  }
  interactiveTabs: readonly InteractiveTabItem[]
  deviceShowcase: {
    eyebrow: string
    title: string
    description: string
    highlights: readonly string[]
    desktopUrl: string
    desktopTitle: string
    desktopMetrics: readonly [string, string][]
    mobileLabel: string
    mobileRows: readonly string[]
  }
  workflowDiagram: {
    eyebrow: string
    title: string
    intro: string
    steps: readonly { stage: string; title: string; detail: string }[]
    oversightNote: string
  }
}

export const serviceVisualSpecs: Record<FlagshipSlug, ServiceVisualSpec> = {
  "ai-automation": {
    heroStrip: [
      "Custom AI Agents",
      "Workflow Orchestration",
      "Document Processing",
      "CRM & WhatsApp Sync",
      "Human-in-the-Loop",
    ],
    solutionBlueprint: {
      title: "Connected AI systems engineered around deterministic operational rules.",
      summary:
        "Rather than deploying isolated chat widgets, we connect language models to your approved documentation, CRM, and APIs with explicit validation and human escalation.",
      pillars: [
        "Grounded answers from your verified knowledge base (RAG)",
        "Two-way CRM, calendar, WhatsApp, and email synchronization",
        "Role-scoped tool access with human approval checkpoints",
        "Structured logging, retries, and transparent fallback handling",
      ],
    },
    interactiveTabs: [
      {
        id: "agents",
        label: "Custom AI Agents",
        headline: "Goal-driven agents for support, sales, and internal ops.",
        description:
          "Website AI assistants, customer support agents, and internal business assistants grounded in your approved SOPs and connected to live APIs.",
        bullets: [
          "Website & WhatsApp AI assistants",
          "Customer support triage agents",
          "Internal company knowledge copilots",
          "One-click human handoff rules",
        ],
        mockupChrome: "agent.orchestrator · live",
        mockupStatus: "Grounded + Escalation Ready",
        mockupRows: [
          ["Intent Detected", "Order & Policy Enquiry"],
          ["Knowledge Source", "support-sop-v3.pdf"],
          ["CRM Sync", "Ticket Logged + Tagged"],
          ["Escalation Policy", "Human Handoff Available"],
        ],
      },
      {
        id: "workflows",
        label: "Process Automation",
        headline: "Eliminate manual handoffs across disconnected tools.",
        description:
          "Event-driven pipelines handling repetitive tasks, approval notifications, onboarding checklists, and cross-platform data updates.",
        bullets: [
          "Lead capture & CRM auto-updates",
          "Approval & notification workflows",
          "Cross-platform API orchestration",
          "Scheduled operational summaries",
        ],
        mockupChrome: "workflow.runner · queue",
        mockupStatus: "Deterministic Pipeline",
        mockupRows: [
          ["Trigger", "Inbound Lead Form"],
          ["Enrichment", "Duplicate Check + Score"],
          ["Calendar Action", "Slot Reserved"],
          ["Notification", "Slack + WhatsApp Sent"],
        ],
      },
      {
        id: "documents",
        label: "Document AI",
        headline: "Structured extraction, classification, and Q&A over documents.",
        description:
          "Parse PDFs, invoices, and intake forms into validated JSON records while flagging exceptions for human review.",
        bullets: [
          "PDF & form data extraction",
          "Automated document classification",
          "Source-cited document Q&A",
          "Schema validation & exception queue",
        ],
        mockupChrome: "doc.parser · schema-check",
        mockupStatus: "JSON Validated",
        mockupRows: [
          ["Input Document", "Vendor-Invoice-402.pdf"],
          ["Extracted Fields", "Line Items + Tax ID"],
          ["Validation", "Schema Passed"],
          ["Destination", "ERP / Review Queue"],
        ],
      },
      {
        id: "knowledge",
        label: "Knowledge Systems",
        headline: "Turn internal documentation into instant, cited answers.",
        description:
          "Index company policies, product manuals, and onboarding guides with permission-scoped retrieval.",
        bullets: [
          "Company knowledge base indexing",
          "Internal documentation assistants",
          "Semantic search & retrieval (pgvector)",
          "Access-controlled role permissions",
        ],
        mockupChrome: "rag.index · pgvector",
        mockupStatus: "Source Cited",
        mockupRows: [
          ["Indexed Collections", "SOPs · Guides · FAQs"],
          ["Retrieval Mode", "Hybrid Vector + Keyword"],
          ["Citation Check", "Page & Section Linked"],
          ["Access Scope", "Role-Authenticated"],
        ],
      },
    ],
    deviceShowcase: {
      eyebrow: "AI Agent Workspace & Channel Preview",
      title: "One orchestration core powering web chat, WhatsApp, and internal ops.",
      description:
        "Customers interact naturally on your website or WhatsApp while your internal team sees structured summaries, CRM updates, and escalation queues in real time.",
      highlights: [
        "Unified conversation history across channels",
        "Structured tool calls logged for full auditability",
        "Seamless takeover by human support or sales reps",
      ],
      desktopUrl: "ops.indemandlabs.ai/agents",
      desktopTitle: "Agent Activity & Human Handoff Queue",
      desktopMetrics: [
        ["Active Channels", "Web · WhatsApp · Email"],
        ["CRM Synchronization", "Two-Way Webhook"],
        ["Human Escalation", "Threshold & Keyword"],
      ],
      mobileLabel: "whatsapp-assistant",
      mobileRows: [
        "Enquiry received",
        "Knowledge base checked",
        "Calendar slot offered",
        "Synced to CRM",
      ],
    },
    workflowDiagram: {
      eyebrow: "Practical Automation Workflow",
      title: "Customer enquiry to verified action — with human oversight.",
      intro:
        "Every automated interaction follows an observable, controllable sequence from intake to resolution.",
      steps: [
        { stage: "01 Intake", title: "Customer Enquiry", detail: "Message arrives via web chat, WhatsApp, form, or email." },
        { stage: "02 Parse", title: "AI Understanding", detail: "Intent, language, and required parameters are extracted." },
        { stage: "03 Ground", title: "Information Retrieval", detail: "Approved docs and live APIs provide verified context." },
        { stage: "04 Execute", title: "Action or Response", detail: "Tailored reply sent and CRM/calendar updated cleanly." },
        { stage: "05 Control", title: "Human Handoff", detail: "Complex or sensitive requests escalate straight to your team." },
      ],
      oversightNote:
        "Data handling & limitations: AI assistants operate within scoped API permissions, cite approved sources, and route edge cases or regulated decisions to qualified human staff.",
    },
  },

  websites: {
    heroStrip: [
      "Corporate Websites",
      "Next.js & React",
      "Shopify & WooCommerce",
      "Technical SEO",
      "Core Web Vitals",
    ],
    solutionBlueprint: {
      title: "Digital experiences engineered for credibility, speed, and conversion.",
      summary:
        "We combine editorial UI/UX design with clean frontend engineering so your website loads fast on mobile, ranks cleanly in search, and converts visitors into enquiries.",
      pillars: [
        "Platform matched to your team: Next.js, WordPress, or Shopify",
        "Responsive layouts tuned across mobile, tablet, and desktop",
        "Built-in technical SEO, semantic markup, and Core Web Vitals",
        "Direct CRM, calendar, and analytics attribution integration",
      ],
    },
    interactiveTabs: [
      {
        id: "corporate",
        label: "Business & Corporate",
        headline: "Authoritative brand websites built to convert B2B and B2C buyers.",
        description:
          "Clear information architecture, service hubs, and low-friction consultation flows built on Next.js or WordPress.",
        bullets: [
          "Custom Next.js marketing sites",
          "WordPress & headless CMS builds",
          "High-converting landing pages",
          "CRM-connected enquiry forms",
        ],
        mockupChrome: "yourcompany.com · nextjs",
        mockupStatus: "CWV Optimized",
        mockupRows: [
          ["Architecture", "Static + Edge Cached"],
          ["Technical SEO", "Canonical · Schema · Sitemap"],
          ["Lead Routing", "Form → CRM + Email"],
          ["Accessibility", "Semantic Landmarks + WCAG"],
        ],
      },
      {
        id: "ecommerce",
        label: "Shopify & Commerce",
        headline: "Fast storefronts engineered for product discovery and checkout.",
        description:
          "Shopify, WooCommerce, and headless storefronts built for smooth mobile browsing and clean catalog filtering.",
        bullets: [
          "Shopify & Shopify Plus storefronts",
          "WooCommerce custom builds",
          "Headless Next.js commerce",
          "Payment & shipping integrations",
        ],
        mockupChrome: "store.yourbrand.com",
        mockupStatus: "Storefront Ready",
        mockupRows: [
          ["Platform", "Shopify / WooCommerce"],
          ["Catalog UX", "Instant Search & Filters"],
          ["Checkout Flow", "Streamlined Mobile Cart"],
          ["Tracking", "GA4 + Purchase Events"],
        ],
      },
      {
        id: "redesign",
        label: "Redesign & Speed",
        headline: "Modernize legacy websites without losing hard-earned SEO equity.",
        description:
          "Upgrade outdated layouts, eliminate script bloat, and map 301 redirects cleanly during launch.",
        bullets: [
          "Full UI/UX & layout modernization",
          "Core Web Vitals optimization",
          "URL parity & 301 redirect mapping",
          "Ongoing maintenance & support",
        ],
        mockupChrome: "audit.web-vitals · check",
        mockupStatus: "Speed Tuned",
        mockupRows: [
          ["Media Pipeline", "Responsive Image Sizing"],
          ["Script Hygiene", "Zero Bloat Bundles"],
          ["SEO Migration", "301 Redirect Map"],
          ["Monitoring", "Uptime & Link Checks"],
        ],
      },
    ],
    deviceShowcase: {
      eyebrow: "Desktop & Mobile Responsive Preview",
      title: "Consistent visual polish from widescreen monitors to mobile phones.",
      description:
        "Every breakpoint is designed intentionally — preserving typography hierarchy, tap targets, and fast asset loading on mobile networks.",
      highlights: [
        "Mobile-first layouts tested across phones, tablets, and desktops",
        "Interactive booking, search, and lead capture built cleanly",
        "Easy CMS workflows so your team can publish independently",
      ],
      desktopUrl: "brand.indemandlabs.dev",
      desktopTitle: "Responsive Marketing & Lead System",
      desktopMetrics: [
        ["Page Delivery", "Edge-Cached Static"],
        ["Responsive Grid", "Mobile · Tablet · Desktop"],
        ["CMS Editing", "Structured Content Blocks"],
      ],
      mobileLabel: "mobile-viewport",
      mobileRows: [
        "Hero CTA above fold",
        "Clean accordion nav",
        "Fast image loading",
        "One-tap consultation",
      ],
    },
    workflowDiagram: {
      eyebrow: "Website Delivery Flow",
      title: "Discovery to launch — structured for predictable delivery.",
      intro:
        "Every stage includes clear review checkpoints so design, content, and SEO stay aligned.",
      steps: [
        { stage: "01 Align", title: "Discovery", detail: "Goals, audience intent, and conversion priorities." },
        { stage: "02 Map", title: "UX Planning", detail: "Sitemap, user journeys, and wireframe hierarchy." },
        { stage: "03 Craft", title: "UI Design", detail: "Design tokens, typography, and responsive layouts." },
        { stage: "04 Build", title: "Development", detail: "Clean Next.js, WordPress, or Shopify engineering." },
        { stage: "05 Ship", title: "Test & Launch", detail: "QA, SEO checks, launch, and ongoing optimization." },
      ],
      oversightNote:
        "Full ownership: your business retains ownership of domains, repositories, CMS content, and hosting accounts.",
    },
  },

  "mobile-apps": {
    heroStrip: [
      "iOS & Android",
      "React Native & Flutter",
      "SaaS & Web Apps",
      "Booking & Portals",
      "APIs & Maintenance",
    ],
    solutionBlueprint: {
      title: "Unified web and mobile product engineering built to scale.",
      summary:
        "We build mobile applications and companion web dashboards sharing clean APIs, role-based security, and intuitive device-native UX.",
      pillars: [
        "Cross-platform iOS & Android delivery with native responsiveness",
        "Shared backend APIs powering mobile apps and web admin panels",
        "Push notifications, offline resilience, and payment integrations",
        "App Store & Play Store submission support plus ongoing updates",
      ],
    },
    interactiveTabs: [
      {
        id: "mobile",
        label: "iOS & Android Apps",
        headline: "Customer-facing and operational apps built for daily use.",
        description:
          "Smooth mobile applications using React Native or Flutter for bookings, commerce, loyalty, and field operations.",
        bullets: [
          "Android & iOS app development",
          "Cross-platform shared codebases",
          "Push notifications & deep links",
          "Store submission & maintenance",
        ],
        mockupChrome: "mobile.build · ios-android",
        mockupStatus: "Cross-Platform",
        mockupRows: [
          ["Targets", "iOS App Store · Google Play"],
          ["Core UX", "Thumb-Friendly Navigation"],
          ["Offline Mode", "Local Queue + Auto Sync"],
          ["Notifications", "Real-Time Push Alerts"],
        ],
      },
      {
        id: "saas",
        label: "Web & SaaS Apps",
        headline: "Multi-tenant web platforms, portals, and internal tools.",
        description:
          "Browser-based SaaS products and SaaS companion portals with authentication, roles, billing, and analytics.",
        bullets: [
          "SaaS platforms & portals",
          "Role-based access control",
          "Subscription & payment billing",
          "Admin & analytics dashboards",
        ],
        mockupChrome: "app.yourplatform.io",
        mockupStatus: "Multi-Tenant",
        mockupRows: [
          ["Auth Layer", "SSO · OTP · Session Security"],
          ["Permissions", "Admin · Staff · Customer"],
          ["Billing", "Subscriptions + Webhooks"],
          ["Database", "PostgreSQL + Migrations"],
        ],
      },
      {
        id: "apis",
        label: "APIs & Integrations",
        headline: "Reliable backend foundations connecting apps to your business.",
        description:
          "REST and GraphQL APIs, payment gateways, maps, CRMs, and third-party services integrated cleanly.",
        bullets: [
          "REST & GraphQL backend APIs",
          "Maps, GPS & booking engines",
          "CRM & ERP synchronization",
          "Automated monitoring & backups",
        ],
        mockupChrome: "api.gateway · healthy",
        mockupStatus: "API Connected",
        mockupRows: [
          ["Backend", "Node.js / Python Services"],
          ["Integrations", "Payments · Maps · CRM"],
          ["Validation", "Schema-Checked Payloads"],
          ["Reliability", "Logging & Error Alerts"],
        ],
      },
    ],
    deviceShowcase: {
      eyebrow: "Mobile + Web Companion Architecture",
      title: "One connected backend serving mobile users and web operators.",
      description:
        "Customers book, order, or manage accounts from iOS and Android while operations teams manage schedules, approvals, and analytics from a web dashboard.",
      highlights: [
        "Real-time state synchronization between mobile and web",
        "Clean onboarding, authentication, and notification flows",
        "Built for long-term OS updates and feature iteration",
      ],
      desktopUrl: "admin.yourapp.com",
      desktopTitle: "Operations Dashboard & Booking Control",
      desktopMetrics: [
        ["Mobile Clients", "iOS & Android Synced"],
        ["Backend Stack", "API + Relational DB"],
        ["Role Scopes", "Customer · Staff · Admin"],
      ],
      mobileLabel: "ios-android-app",
      mobileRows: [
        "Secure OTP / SSO login",
        "Live booking & status",
        "In-app notifications",
        "Instant payment flow",
      ],
    },
    workflowDiagram: {
      eyebrow: "Mobile User & Delivery Journey",
      title: "From interactive prototype to live store deployment.",
      intro:
        "Iterative engineering milestones tested on real devices at every sprint.",
      steps: [
        { stage: "01 Scope", title: "Discovery", detail: "User personas, MVP features, and platform targets." },
        { stage: "02 Prototype", title: "Wireframes & UI", detail: "Interactive screen flows and mobile design system." },
        { stage: "03 Engineer", title: "App & API Build", detail: "Mobile clients, backend APIs, and database schemas." },
        { stage: "04 Verify", title: "Device QA", detail: "Cross-device testing, auth, payments, and edge cases." },
        { stage: "05 Sustain", title: "Store Launch & Ops", detail: "Store release, crash monitoring, and OS updates." },
      ],
      oversightNote:
        "Post-launch continuity: we support ongoing OS compatibility updates, dependency maintenance, and new feature releases.",
    },
  },

  "digital-marketing": {
    heroStrip: [
      "Technical & Local SEO",
      "AEO & GEO (AI Search)",
      "Google & Meta Ads",
      "Conversion Optimization",
      "GA4 & Attribution",
    ],
    solutionBlueprint: {
      title: "Connecting visibility, qualified acquisition, conversion, and retention.",
      summary:
        "Isolated ads or social posts waste budget. We align technical SEO, AI search readiness (AEO/GEO), targeted paid campaigns, and fast landing pages into one measurable funnel.",
      pillars: [
        "Technical, on-page, and local SEO built on clean site architecture",
        "Answer Engine & Generative Engine Optimization (AEO/GEO) for AI search",
        "Intent-segmented Google Search, YouTube, and Meta ad campaigns",
        "GA4, Tag Manager, and CRM attribution tracking real enquiries",
      ],
    },
    interactiveTabs: [
      {
        id: "seo-geo",
        label: "SEO, AEO & GEO",
        headline: "Win visibility across both traditional search and AI answer engines.",
        description:
          "Combine technical SEO foundations with structured AEO/GEO content so buyers and AI assistants find accurate answers about your brand.",
        bullets: [
          "Technical & local SEO audits",
          "Answer Engine Optimization (AEO)",
          "Generative Engine Optimization (GEO)",
          "Schema markup & intent mapping",
        ],
        mockupChrome: "search.visibility · seo-geo",
        mockupStatus: "Structured Schema",
        mockupRows: [
          ["Technical SEO", "Core Web Vitals + Crawl"],
          ["AEO Format", "Direct Q&A + FAQ Schema"],
          ["GEO Clarity", "Entity & Service Context"],
          ["Search Console", "Index & Query Monitoring"],
        ],
      },
      {
        id: "paid",
        label: "Performance Ads",
        headline: "Targeted Google & Meta acquisition measured on real leads.",
        description:
          "Capture active search intent and build demand with disciplined audience segmentation, negative keywords, and conversion tracking.",
        bullets: [
          "Google Search, Display & YouTube",
          "Meta (Facebook & Instagram) Ads",
          "Remarketing & retargeting flows",
          "Verified conversion tracking",
        ],
        mockupChrome: "ads.attribution · ppc",
        mockupStatus: "Conversion Tracked",
        mockupRows: [
          ["Search Intent", "Exact & Phrase Match"],
          ["Retargeting", "High-Intent Page Visitors"],
          ["Tag Hygiene", "GA4 + GTM Events"],
          ["Lead Quality", "UTM → CRM Pipeline"],
        ],
      },
      {
        id: "cro",
        label: "CRO & Content",
        headline: "Turn existing traffic into more qualified consultations.",
        description:
          "Refine landing pages, forms, CTAs, and lifecycle nurture content so acquired visitors convert smoothly.",
        bullets: [
          "Landing page & funnel CRO",
          "Content & email nurture strategy",
          "Social media planning & creative",
          "User journey & drop-off audits",
        ],
        mockupChrome: "funnel.cro · analytics",
        mockupStatus: "Funnel Audited",
        mockupRows: [
          ["Landing Speed", "Optimized Mobile UX"],
          ["Form Friction", "Streamlined Fields"],
          ["CTA Clarity", "Intent-Matched Offers"],
          ["Reporting", "Channel Attribution View"],
        ],
      },
    ],
    deviceShowcase: {
      eyebrow: "Marketing Analytics & Funnel Preview",
      title: "Clear visibility from first search impression to CRM enquiry.",
      description:
        "No vanity metrics — every channel is instrumented with GA4, Google Tag Manager, and UTM attribution so you see which campaigns drive real pipeline.",
      highlights: [
        "Unified view across organic search, AEO/GEO, and paid media",
        "Dedicated, fast-loading landing pages matched to ad intent",
        "Honest reporting without inflated vanity numbers",
      ],
      desktopUrl: "analytics.indemandlabs.com/growth",
      desktopTitle: "Full-Funnel Attribution & Channel Mix",
      desktopMetrics: [
        ["Organic Channel", "Technical SEO + AEO/GEO"],
        ["Paid Acquisition", "Google Search + Meta Ads"],
        ["Instrumentation", "GA4 · GTM · CRM UTMs"],
      ],
      mobileLabel: "landing-funnel",
      mobileRows: [
        "Intent-matched headline",
        "Fast mobile load",
        "Clear consultation CTA",
        "UTM tracked on submit",
      ],
    },
    workflowDiagram: {
      eyebrow: "Full-Funnel Growth Loop",
      title: "Visibility → Acquisition → Conversion → Retention.",
      intro:
        "Each stage reinforces the next so growth compounds over time instead of resetting every month.",
      steps: [
        { stage: "01 Audit", title: "Research & Setup", detail: "Market demand, competitor gaps, and GA4/GTM tracking." },
        { stage: "02 Discover", title: "SEO & AEO/GEO", detail: "Technical hygiene and structured intent content." },
        { stage: "03 Acquire", title: "Targeted Paid Ads", detail: "Google and Meta campaigns reaching high-intent buyers." },
        { stage: "04 Convert", title: "Landing & CRO", detail: "Fast pages, clear offers, and low-friction forms." },
        { stage: "05 Retain", title: "Analyze & Optimize", detail: "Attribution reporting, nurture, and iterative tuning." },
      ],
      oversightNote:
        "Transparent reporting: we never guarantee arbitrary rankings or fabricate performance numbers — optimization is driven by verified tracking data.",
    },
  },
}
