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
        {
          stage: "01 Intake",
          title: "Customer Enquiry",
          detail: "Message arrives via web chat, WhatsApp, form, or email.",
        },
        {
          stage: "02 Parse",
          title: "AI Understanding",
          detail: "Intent, language, and required parameters are extracted.",
        },
        {
          stage: "03 Ground",
          title: "Information Retrieval",
          detail: "Approved docs and live APIs provide verified context.",
        },
        {
          stage: "04 Execute",
          title: "Action or Response",
          detail: "Tailored reply sent and CRM/calendar updated cleanly.",
        },
        {
          stage: "05 Control",
          title: "Human Handoff",
          detail: "Complex or sensitive requests escalate straight to your team.",
        },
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
        {
          stage: "01 Align",
          title: "Discovery",
          detail: "Goals, audience intent, and conversion priorities.",
        },
        {
          stage: "02 Map",
          title: "UX Planning",
          detail: "Sitemap, user journeys, and wireframe hierarchy.",
        },
        {
          stage: "03 Craft",
          title: "UI Design",
          detail: "Design tokens, typography, and responsive layouts.",
        },
        {
          stage: "04 Build",
          title: "Development",
          detail: "Clean Next.js, WordPress, or Shopify engineering.",
        },
        {
          stage: "05 Ship",
          title: "Test & Launch",
          detail: "QA, SEO checks, launch, and ongoing optimization.",
        },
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
      intro: "Iterative engineering milestones tested on real devices at every sprint.",
      steps: [
        {
          stage: "01 Scope",
          title: "Discovery",
          detail: "User personas, MVP features, and platform targets.",
        },
        {
          stage: "02 Prototype",
          title: "Wireframes & UI",
          detail: "Interactive screen flows and mobile design system.",
        },
        {
          stage: "03 Engineer",
          title: "App & API Build",
          detail: "Mobile clients, backend APIs, and database schemas.",
        },
        {
          stage: "04 Verify",
          title: "Device QA",
          detail: "Cross-device testing, auth, payments, and edge cases.",
        },
        {
          stage: "05 Sustain",
          title: "Store Launch & Ops",
          detail: "Store release, crash monitoring, and OS updates.",
        },
      ],
      oversightNote:
        "Post-launch continuity: we support ongoing OS compatibility updates, dependency maintenance, and new feature releases.",
    },
  },
  "web-apps-saas": {
    heroStrip: [
      "Multi-Tenant SaaS",
      "Customer Portals",
      "Internal Dashboards",
      "Billing & Roles",
      "Code You Own",
    ],
    solutionBlueprint: {
      title: "One reliable platform instead of scattered tools.",
      summary:
        "We design the data model first, then build typed APIs and clean interfaces on top, so the product stays fast and easy to change as you grow.",
      pillars: [
        "Multi-tenant data model with isolation per customer",
        "Role-based access, audit logs and single sign-on",
        "Subscription billing, plans and usage limits",
        "Weekly demos, staging links and automated tests",
      ],
    },
    interactiveTabs: [
      {
        id: "saas",
        label: "SaaS Platforms",
        headline: "Products you can sell to many customers from one codebase.",
        description: "Workspaces, invites, roles, plans and billing built in from the start.",
        bullets: [
          "Self-serve signup & onboarding",
          "Subscription billing",
          "Per-tenant settings",
          "Usage analytics",
        ],
        mockupChrome: "app.yourproduct.com · admin",
        mockupStatus: "Multi-Tenant",
        mockupRows: [
          ["Tenants", "Isolated per Org"],
          ["Billing", "Plans · Trials · Invoices"],
          ["Access", "Roles + SSO"],
          ["Releases", "Staging → Production"],
        ],
      },
      {
        id: "portals",
        label: "Customer Portals",
        headline: "Self-service that takes routine requests off your team.",
        description:
          "Customers track orders, download documents and raise requests without emailing you.",
        bullets: [
          "Secure login & SSO",
          "Order & request tracking",
          "Document centre",
          "CRM-connected tickets",
        ],
        mockupChrome: "portal.yourcompany.com",
        mockupStatus: "Self-Service",
        mockupRows: [
          ["Orders", "Live Status"],
          ["Documents", "Permission-Scoped"],
          ["Support", "Tickets → CRM"],
          ["Notifications", "Email · WhatsApp"],
        ],
      },
      {
        id: "internal",
        label: "Internal Tools",
        headline: "Dashboards and admin panels that replace spreadsheets.",
        description: "One source of truth for operations, with screens built for each team's job.",
        bullets: [
          "Operations dashboards",
          "Approval workflows",
          "Bulk import & export",
          "Role-based screens",
        ],
        mockupChrome: "ops.yourcompany.internal",
        mockupStatus: "Live Data",
        mockupRows: [
          ["KPIs", "Updated in Real Time"],
          ["Approvals", "Multi-Step Flows"],
          ["Exports", "CSV · Excel · PDF"],
          ["History", "Full Audit Trail"],
        ],
      },
    ],
    deviceShowcase: {
      eyebrow: "Desktop & mobile",
      title: "Designed for the desk and the field.",
      description:
        "Data-heavy screens stay readable on large monitors and usable on a phone between meetings.",
      highlights: [
        "Responsive tables and filters",
        "Fast search across records",
        "Keyboard-friendly admin screens",
      ],
      desktopUrl: "app.indemandlabs.dev",
      desktopTitle: "Operations & Account Dashboard",
      desktopMetrics: [
        ["Active Accounts", "Per-Tenant View"],
        ["Open Requests", "Queue by Priority"],
        ["Billing", "Plan & Usage"],
      ],
      mobileLabel: "mobile-app-view",
      mobileRows: [
        "Today's approvals",
        "New customer signups",
        "Overdue invoices",
        "Recent activity",
      ],
    },
    workflowDiagram: {
      eyebrow: "How a request flows",
      title: "From a customer action to an updated business.",
      intro: "Every step is logged, so your team can see what happened and why.",
      steps: [
        {
          stage: "01 Action",
          title: "Customer request",
          detail: "A user signs up, orders or raises a request.",
        },
        {
          stage: "02 Check",
          title: "Rules & access",
          detail: "Permissions, plan limits and validation run.",
        },
        {
          stage: "03 Process",
          title: "Business logic",
          detail: "Records update and background jobs start.",
        },
        {
          stage: "04 Sync",
          title: "Integrations",
          detail: "CRM, billing and accounting stay in step.",
        },
        {
          stage: "05 Notify",
          title: "Notifications",
          detail: "The right people hear about it instantly.",
        },
      ],
      oversightNote: "Admins can review, override and roll back changes from the audit log.",
    },
  },
  "ui-ux-design": {
    heroStrip: ["User Research", "UX Flows", "Interface Design", "Design Systems", "Accessibility"],
    solutionBlueprint: {
      title: "Design decisions backed by users, not guesses.",
      summary:
        "We start with the people using the product, map the journeys that matter most, then design and test before anything is built.",
      pillars: [
        "Research and usability testing at key moments",
        "Every state designed: empty, loading, error and success",
        "Reusable components and design tokens",
        "Developer-ready hand-off and design QA during build",
      ],
    },
    interactiveTabs: [
      {
        id: "research",
        label: "Research & UX",
        headline: "Find out what users actually need before designing.",
        description:
          "Interviews, journey maps and usability tests that settle debates with evidence.",
        bullets: [
          "User interviews",
          "Journey & flow mapping",
          "Usability testing",
          "Analytics review",
        ],
        mockupChrome: "research · onboarding-study",
        mockupStatus: "Insights Ready",
        mockupRows: [
          ["Interviews", "8 Users · 2 Segments"],
          ["Top Friction", "Step 3 of Sign-up"],
          ["Tested Flows", "3 Prototypes"],
          ["Next", "Prioritised Fixes"],
        ],
      },
      {
        id: "interface",
        label: "Interface Design",
        headline: "Clear, consistent screens for web and mobile.",
        description:
          "Layouts with strong hierarchy, readable type and every interaction state covered.",
        bullets: [
          "Responsive web screens",
          "iOS & Android layouts",
          "Interactive prototypes",
          "Micro-interactions",
        ],
        mockupChrome: "figma · app-screens",
        mockupStatus: "Prototype Live",
        mockupRows: [
          ["Screens", "Desktop · Tablet · Mobile"],
          ["States", "Empty · Loading · Error"],
          ["Prototype", "Clickable Flow"],
          ["Review", "Stakeholder Comments"],
        ],
      },
      {
        id: "system",
        label: "Design Systems",
        headline: "One shared language for designers and developers.",
        description:
          "Tokens, components and guidelines that keep products consistent as teams grow.",
        bullets: ["Design tokens", "Component library", "Usage guidelines", "Figma ↔ code parity"],
        mockupChrome: "design-system · v1",
        mockupStatus: "Tokens Synced",
        mockupRows: [
          ["Tokens", "Colour · Type · Spacing"],
          ["Components", "Variants & States"],
          ["Docs", "Do / Don't Examples"],
          ["Code", "Mirrored in Storybook"],
        ],
      },
    ],
    deviceShowcase: {
      eyebrow: "Desktop & mobile",
      title: "Designed for every screen it will live on.",
      description:
        "We design the mobile and desktop versions together, so neither feels like an afterthought.",
      highlights: [
        "Mobile-first layouts and tap targets",
        "Consistent components across screens",
        "Accessible contrast and focus states",
      ],
      desktopUrl: "design.indemandlabs.dev",
      desktopTitle: "Product Screens & Components",
      desktopMetrics: [
        ["Hierarchy", "Clear Primary Action"],
        ["Components", "Shared Library"],
        ["Accessibility", "WCAG AA Contrast"],
      ],
      mobileLabel: "mobile-prototype",
      mobileRows: [
        "Guided onboarding",
        "One-thumb navigation",
        "Clear error messages",
        "Saved progress",
      ],
    },
    workflowDiagram: {
      eyebrow: "How we design",
      title: "From a fuzzy problem to screens ready to build.",
      intro: "Each step ends with something you can review, so feedback arrives early.",
      steps: [
        {
          stage: "01 Understand",
          title: "Research",
          detail: "Users, goals and current pain points.",
        },
        {
          stage: "02 Map",
          title: "UX flows",
          detail: "Journeys, information architecture and wireframes.",
        },
        {
          stage: "03 Design",
          title: "Interfaces",
          detail: "High-fidelity screens and every state.",
        },
        { stage: "04 Test", title: "Prototype", detail: "Clickable flows tested with real users." },
        {
          stage: "05 Hand off",
          title: "Build support",
          detail: "Specs, tokens and design QA during development.",
        },
      ],
      oversightNote: "You review and approve at the end of every step before we move on.",
    },
  },
  "cloud-devops": {
    heroStrip: [
      "Cloud Setup",
      "CI/CD Pipelines",
      "Monitoring & Alerts",
      "Backups",
      "Ongoing Support",
    ],
    solutionBlueprint: {
      title: "Reliable infrastructure you don't have to babysit.",
      summary:
        "We define infrastructure as code, automate testing and releases, and watch everything in production so problems are caught early.",
      pillars: [
        "Infrastructure as code in your own cloud accounts",
        "Automated tests, staging and one-click rollback",
        "Monitoring, alerts and tested backups",
        "Security updates and cost reviews every month",
      ],
    },
    interactiveTabs: [
      {
        id: "cloud",
        label: "Cloud Setup",
        headline: "A clean, documented foundation on AWS, Google Cloud or Vercel.",
        description:
          "Right-sized managed services, secure networking and access, all defined as code.",
        bullets: [
          "Infrastructure as code",
          "Managed databases",
          "Secure access & secrets",
          "Cost-aware sizing",
        ],
        mockupChrome: "infra · production",
        mockupStatus: "Healthy",
        mockupRows: [
          ["Environments", "Dev · Staging · Prod"],
          ["Database", "Managed + Backups"],
          ["Access", "Least Privilege"],
          ["Config", "Terraform"],
        ],
      },
      {
        id: "cicd",
        label: "CI/CD",
        headline: "Every change tested and released the same safe way.",
        description:
          "Pipelines that build, test and deploy automatically, with previews and rollback.",
        bullets: [
          "Automated test runs",
          "Preview environments",
          "Staged releases",
          "One-click rollback",
        ],
        mockupChrome: "pipeline · main",
        mockupStatus: "Deploy Passed",
        mockupRows: [
          ["Tests", "All Checks Passed"],
          ["Staging", "Preview Ready"],
          ["Production", "Released"],
          ["Rollback", "Available"],
        ],
      },
      {
        id: "support",
        label: "Monitoring & Support",
        headline: "Problems caught early, updates never skipped.",
        description:
          "Uptime checks, error tracking and alerts, plus monthly maintenance and improvements.",
        bullets: [
          "Uptime & error tracking",
          "Alerting to the right people",
          "Security patching",
          "Monthly hours for fixes",
        ],
        mockupChrome: "status · all-systems",
        mockupStatus: "All Operational",
        mockupRows: [
          ["Uptime", "Checked Every Minute"],
          ["Errors", "Tracked & Triaged"],
          ["Backups", "Restore Tested"],
          ["Updates", "Applied Monthly"],
        ],
      },
    ],
    deviceShowcase: {
      eyebrow: "Visibility",
      title: "See the health of your product at a glance.",
      description:
        "Dashboards and alerts show what matters, whether you're at your desk or on your phone.",
      highlights: [
        "Live status and uptime",
        "Alerts by email, Slack or WhatsApp",
        "Clear monthly reports",
      ],
      desktopUrl: "ops.indemandlabs.dev",
      desktopTitle: "Infrastructure & Release Dashboard",
      desktopMetrics: [
        ["Status", "All Systems Operational"],
        ["Last Release", "Tested & Deployed"],
        ["Backups", "Daily · Restore Checked"],
      ],
      mobileLabel: "on-call-view",
      mobileRows: ["Uptime alerts", "Error spikes", "Deploy status", "Monthly report"],
    },
    workflowDiagram: {
      eyebrow: "How a change ships",
      title: "From a code change to production, safely.",
      intro: "Every release follows the same automated path, so nothing depends on memory.",
      steps: [
        { stage: "01 Commit", title: "Code change", detail: "A developer opens a pull request." },
        {
          stage: "02 Verify",
          title: "Automated checks",
          detail: "Tests, linting and security scans run.",
        },
        {
          stage: "03 Preview",
          title: "Staging",
          detail: "The change is reviewed on a live preview.",
        },
        {
          stage: "04 Release",
          title: "Production",
          detail: "Deployed automatically after approval.",
        },
        {
          stage: "05 Watch",
          title: "Monitoring",
          detail: "Errors and performance tracked after release.",
        },
      ],
      oversightNote: "Any release can be rolled back in one step if monitoring spots a problem.",
    },
  },
}
