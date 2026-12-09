export type BuildCategoryId =
  | "ai-automation"
  | "website-development"
  | "app-development"
  | "digital-marketing"

export type BuildFeature = {
  id: string
  title: string
  description: string
  badge: string
  metricLabel: string
  metricValue: string
  highlights: string[]
}

export type BuildCategory = {
  id: BuildCategoryId
  label: string
  title: string
  description: string
  exploreHref: string
  miniWidget: {
    label: string
    status: string
    rows: [string, string][]
  }
  features: [BuildFeature, BuildFeature, BuildFeature, BuildFeature]
}

export const buildCategories: BuildCategory[] = [
  {
    id: "ai-automation",
    label: "AI & Intelligent Automation",
    title: "AI & Intelligent Automation",
    description:
      "Deploy production-ready AI agents, LLM-powered document extraction, and deterministic workflow automation across your operations.",
    exploreHref: "/services/ai-automation",
    miniWidget: {
      label: "pipeline.orchestrator",
      status: "99.4% accuracy",
      rows: [
        ["Invoices parsed", "14,280 / mo"],
        ["Avg. latency", "1.4s"],
      ],
    },
    features: [
      {
        id: "workflow-automation",
        title: "AI Workflow Automation",
        description:
          "Connect CRMs, ERPs, email and Slack into self-healing workflows with human-in-the-loop checkpoints.",
        badge: "Orchestration",
        metricLabel: "Manual hours saved",
        metricValue: "38 hrs / wk",
        highlights: ["Event-driven triggers", "Automatic retries", "Full audit trail"],
      },
      {
        id: "process-automation",
        title: "Business Process Automation",
        description:
          "Automate approvals, onboarding, billing reconciliation and reporting across departments without replacing legacy tools.",
        badge: "Operations",
        metricLabel: "Cycle time reduction",
        metricValue: "74% faster",
        highlights: ["Role-based approvals", "ERP & accounting sync", "Zero-downtime rollout"],
      },
      {
        id: "document-processing",
        title: "Intelligent Document Processing",
        description:
          "Extract structured data from invoices, contracts, PDFs and scanned forms with schema validation and confidence scoring.",
        badge: "Extraction",
        metricLabel: "Field accuracy",
        metricValue: "99.4%",
        highlights: ["Multi-page PDFs", "JSON schema output", "Exception flagging"],
      },
      {
        id: "decision-making",
        title: "AI-Powered Decision Making",
        description:
          "Turn scattered operational data into real-time scoring, anomaly alerts and actionable next-best-action recommendations.",
        badge: "Intelligence",
        metricLabel: "Response speed",
        metricValue: "< 400ms",
        highlights: ["Predictive scoring", "Live anomaly alerts", "Executive digests"],
      },
    ],
  },
  {
    id: "website-development",
    label: "Website Development",
    title: "Website Development",
    description:
      "High-converting marketing sites, SaaS web applications and headless commerce built on modern Next.js architecture.",
    exploreHref: "/services/websites",
    miniWidget: {
      label: "lighthouse.audit",
      status: "100 / 100",
      rows: [
        ["LCP speed", "0.7s"],
        ["Core Web Vitals", "All green"],
      ],
    },
    features: [
      {
        id: "business-websites",
        title: "Business Websites",
        description:
          "Editorial-grade brand websites with clean CMS workflows, technical SEO and conversion-focused messaging.",
        badge: "Brand & Marketing",
        metricLabel: "Lighthouse score",
        metricValue: "100 / 100",
        highlights: ["Headless CMS", "Schema & SEO", "Sub-second loads"],
      },
      {
        id: "saas-web-apps",
        title: "SaaS & Web Applications",
        description:
          "Multi-tenant SaaS platforms, analytics dashboards and client portals with role-based access and billing.",
        badge: "SaaS",
        metricLabel: "Uptime SLA",
        metricValue: "99.98%",
        highlights: ["Multi-tenancy", "Stripe / Razorpay", "Type-safe APIs"],
      },
      {
        id: "ecommerce-dev",
        title: "eCommerce Development",
        description:
          "Fast headless storefronts and custom checkout experiences engineered for higher average order value.",
        badge: "Commerce",
        metricLabel: "Checkout lift",
        metricValue: "+31%",
        highlights: ["Shopify headless", "Custom checkout", "Inventory sync"],
      },
      {
        id: "web-performance",
        title: "Website Performance & Optimization",
        description:
          "Core Web Vitals tuning, edge caching, bundle reduction and accessibility audits for measurable ranking gains.",
        badge: "Speed & A11y",
        metricLabel: "Speed index",
        metricValue: "0.8s",
        highlights: ["Edge caching", "WCAG 2.1 AA", "Zero CLS"],
      },
    ],
  },
  {
    id: "app-development",
    label: "App Development",
    title: "App Development",
    description:
      "Native-feeling mobile apps, enterprise software and resilient backend APIs designed to scale from launch to millions of users.",
    exploreHref: "/services/mobile-apps",
    miniWidget: {
      label: "release.pipeline",
      status: "iOS + Android",
      rows: [
        ["Crash-free", "99.94%"],
        ["API p95", "48ms"],
      ],
    },
    features: [
      {
        id: "custom-mobile",
        title: "Custom Mobile Applications",
        description:
          "Consumer and B2B mobile apps with offline-first sync, push notifications, biometrics and smooth 60fps gestures.",
        badge: "Mobile",
        metricLabel: "Crash-free rate",
        metricValue: "99.94%",
        highlights: ["Offline sync", "Biometric auth", "App Store ready"],
      },
      {
        id: "cross-platform",
        title: "Cross-Platform Development",
        description:
          "Shared React Native and Expo codebases that ship simultaneously to iOS and Android without sacrificing native feel.",
        badge: "React Native",
        metricLabel: "Delivery speed",
        metricValue: "2x faster",
        highlights: ["Single codebase", "OTA updates", "Native modules"],
      },
      {
        id: "enterprise-apps",
        title: "Enterprise Applications",
        description:
          "Secure internal operations suites, field-force apps and role-gated portals built for complex compliance needs.",
        badge: "Enterprise",
        metricLabel: "SSO & RBAC",
        metricValue: "SOC2-ready",
        highlights: ["SAML / OIDC SSO", "Audit logging", "Granular RBAC"],
      },
      {
        id: "api-backend",
        title: "API & Backend Integration",
        description:
          "Scalable REST and GraphQL services, webhooks, payment gateways and third-party ERP/CRM integrations.",
        badge: "Backend",
        metricLabel: "API p95 latency",
        metricValue: "48ms",
        highlights: ["Postgres & Redis", "Queue workers", "Webhook security"],
      },
    ],
  },
  {
    id: "digital-marketing",
    label: "Digital Marketing",
    title: "Digital Marketing",
    description:
      "Full-funnel acquisition, technical SEO, conversion optimization and automated lifecycle marketing that compound revenue.",
    exploreHref: "/services/digital-marketing",
    miniWidget: {
      label: "growth.attribution",
      status: "+42% pipeline",
      rows: [
        ["Organic traffic", "+168%"],
        ["Landing CVR", "4.9%"],
      ],
    },
    features: [
      {
        id: "seo",
        title: "Search Engine Optimization",
        description:
          "Technical SEO architecture, programmatic landing pages, structured data and content velocity built for organic compounding.",
        badge: "Organic",
        metricLabel: "Organic growth",
        metricValue: "+168% YoY",
        highlights: ["Schema markup", "Programmatic SEO", "Core Web Vitals"],
      },
      {
        id: "performance-marketing",
        title: "Performance Marketing",
        description:
          "Data-backed paid search and social acquisition paired with server-side conversion tracking and clear ROAS attribution.",
        badge: "Acquisition",
        metricLabel: "Blended ROAS",
        metricValue: "4.2x",
        highlights: ["Server-side CAPI", "Funnel analytics", "Creative testing"],
      },
      {
        id: "cro",
        title: "Conversion Rate Optimization",
        description:
          "A/B experimentation, onboarding friction removal and high-intent landing pages that convert more existing traffic.",
        badge: "Conversion",
        metricLabel: "Signup lift",
        metricValue: "+34%",
        highlights: ["A/B experiments", "Heatmap insights", "Checkout flows"],
      },
      {
        id: "marketing-automation",
        title: "Marketing Automation",
        description:
          "Behavior-triggered email, WhatsApp and CRM nurture sequences that qualify leads and reactivate dormant accounts.",
        badge: "Lifecycle",
        metricLabel: "Lead-to-call",
        metricValue: "2.6x",
        highlights: ["CRM triggers", "Lead scoring", "Retention flows"],
      },
    ],
  },
]
