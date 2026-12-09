import type { ServiceSlug } from "./services"

/**
 * Long-form content for each service page. Edit copy here; pages render it.
 */
export type ServiceDetail = {
  metaTitle: string
  metaDescription: string
  headline: string
  /** Word in the headline to set in italic accent */
  accent: string
  intro: string
  idealFor: string[]
  included: { title: string; items: string[] }[]
  process: { name: string; detail: string }[]
  tech: string[]
  deliverables: string[]
  faqs: { q: string; a: string }[]
  related: ServiceSlug[]
  /** Planner project type to deep-link to */
  plannerType?: string
}

export const serviceDetails: Record<ServiceSlug, ServiceDetail> = {
  "web-apps-saas": {
    metaTitle: "Web App & SaaS Development Company in India",
    metaDescription:
      "Custom web app and SaaS development: multi-tenant platforms, dashboards, portals and internal tools built with Next.js, Node and Postgres by a senior team in India.",
    headline: "SaaS products and web apps, engineered to scale.",
    accent: "scale",
    intro:
      "From a first MVP to a multi-tenant platform with thousands of customers, we design and build web software that's fast, secure and easy to evolve — with architecture decisions you won't regret in year three.",
    idealFor: [
      "Founders launching a SaaS MVP",
      "SMBs replacing spreadsheets with a real system",
      "Enterprises modernising legacy portals",
    ],
    included: [
      {
        title: "Product & architecture",
        items: [
          "Discovery workshops and user stories",
          "Multi-tenant data model and architecture",
          "Technical specification and roadmap",
        ],
      },
      {
        title: "Core platform",
        items: [
          "Authentication, SSO and role-based access",
          "Subscription billing (Stripe, Razorpay)",
          "Admin panel, audit logs and reporting",
        ],
      },
      {
        title: "Integrations",
        items: [
          "REST and GraphQL APIs",
          "CRM, ERP and payment integrations",
          "Webhooks, queues and background jobs",
        ],
      },
      {
        title: "Quality & operations",
        items: [
          "Automated tests and CI/CD",
          "Observability, error tracking and alerts",
          "Security review and OWASP hardening",
        ],
      },
    ],
    process: [
      { name: "Discover", detail: "Map users, jobs-to-be-done and the smallest valuable v1." },
      { name: "Design", detail: "UX flows and UI in Figma, validated with a clickable prototype." },
      { name: "Build", detail: "Two-week sprints, weekly demos and a live staging environment." },
      {
        name: "Launch",
        detail: "Load testing, security checks, production deploy and monitoring.",
      },
      { name: "Scale", detail: "Analytics-driven iterations, performance work and new modules." },
    ],
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "NestJS",
      "PostgreSQL",
      "Redis",
      "Prisma",
      "Stripe",
      "AWS",
      "Vercel",
    ],
    deliverables: [
      "Production web app and admin panel",
      "Source code in your Git repository",
      "API documentation",
      "Infrastructure as code",
      "Runbook and handover session",
    ],
    faqs: [
      {
        q: "How long does it take to build a SaaS MVP?",
        a: "Typically 8–14 weeks for a focused MVP with authentication, billing, a core workflow and an admin panel. Discovery in week one gives you a precise timeline and fixed quote.",
      },
      {
        q: "Can you build a multi-tenant SaaS?",
        a: "Yes. We design tenant isolation from day one — shared database with row-level security, schema-per-tenant or database-per-tenant — based on your compliance and scale needs.",
      },
      {
        q: "Will the app scale if we grow quickly?",
        a: "We build on proven, horizontally scalable infrastructure with caching, background jobs and observability, and we load-test before launch so you know your limits.",
      },
      {
        q: "Do you work with our existing codebase?",
        a: "Yes. We start with a code and architecture audit, then stabilise, refactor where it matters and continue building features alongside your team.",
      },
    ],
    related: ["ui-ux-design", "ai-automation", "cloud-devops"],
    plannerType: "saas-mvp",
  },

  "ai-automation": {
    metaTitle: "AI Development & Automation Services",
    metaDescription:
      "AI development services: LLM-powered features, AI agents, RAG chatbots, document processing and workflow automation built safely on OpenAI, Claude and open-source models.",
    headline: "AI that does real work inside your business.",
    accent: "real work",
    intro:
      "We build practical AI — assistants grounded in your data, agents that complete multi-step tasks, and automations that remove hours of manual work — with evaluation, guardrails and cost controls built in from the start.",
    idealFor: [
      "SaaS products adding AI features",
      "Operations teams drowning in documents and email",
      "Enterprises piloting GenAI safely",
    ],
    included: [
      {
        title: "AI features",
        items: [
          "RAG assistants grounded in your knowledge base",
          "Summarisation, classification and extraction",
          "Semantic search and recommendations",
        ],
      },
      {
        title: "Agents & automation",
        items: [
          "Multi-step AI agents with tool use",
          "Email, document and ticket triage",
          "Workflow automation across your SaaS tools",
        ],
      },
      {
        title: "Safety & quality",
        items: [
          "Evaluation suites and regression tests",
          "Guardrails, PII redaction and access control",
          "Human-in-the-loop review flows",
        ],
      },
      {
        title: "Production readiness",
        items: [
          "Model selection and cost optimisation",
          "Latency, caching and fallbacks",
          "Usage analytics and monitoring",
        ],
      },
    ],
    process: [
      {
        name: "Use-case audit",
        detail: "Find the workflows where AI pays back fastest, with clear metrics.",
      },
      {
        name: "Prototype",
        detail: "A working proof-of-concept on your real data in about two weeks.",
      },
      { name: "Evaluate", detail: "Build an eval set so quality is measured, not guessed." },
      { name: "Productionise", detail: "Guardrails, integrations, monitoring and cost controls." },
      {
        name: "Improve",
        detail: "Review outputs, tune prompts and models, expand to new workflows.",
      },
    ],
    tech: [
      "OpenAI",
      "Anthropic Claude",
      "Gemini",
      "LangGraph",
      "LlamaIndex",
      "pgvector",
      "Pinecone",
      "Python",
      "FastAPI",
      "n8n",
    ],
    deliverables: [
      "Production AI feature or automation",
      "Evaluation dataset and quality report",
      "Prompt and model configuration",
      "Cost and usage dashboard",
      "Security and data-handling notes",
    ],
    faqs: [
      {
        q: "Is our data safe when using AI models?",
        a: "We use enterprise API tiers that don't train on your data, redact sensitive fields where needed, and can deploy open-source models in your own cloud for stricter requirements.",
      },
      {
        q: "Which model will you use?",
        a: "Whichever fits the task on quality, latency and cost. We commonly use OpenAI, Anthropic Claude and Gemini, and open-source models when data residency or cost matters.",
      },
      {
        q: "How do you stop the AI from making things up?",
        a: "We ground answers in your data with retrieval, require citations, constrain outputs with schemas, and measure accuracy against an evaluation set before and after every change.",
      },
      {
        q: "How quickly can we see results?",
        a: "Most clients see a working prototype on their own data within two weeks, and a production rollout in four to eight weeks.",
      },
    ],
    related: ["web-apps-saas", "cloud-devops", "ui-ux-design"],
    plannerType: "ai-automation",
  },

  websites: {
    metaTitle: "Website Development Company in India",
    metaDescription:
      "Fast, SEO-ready business websites and headless e-commerce built with Next.js and a CMS your team can edit. Lighthouse 95+, accessible and conversion-focused.",
    headline: "Websites that load fast, rank well and convert.",
    accent: "convert",
    intro:
      "Your website is your hardest-working salesperson. We design and build marketing sites and online stores that score 95+ on Lighthouse, meet accessibility standards and are easy for your team to update.",
    idealFor: [
      "Startups and agencies needing a premium brand site",
      "D2C brands moving to headless commerce",
      "Companies replacing a slow WordPress site",
    ],
    included: [
      {
        title: "Strategy & content",
        items: [
          "Sitemap and content plan",
          "SEO keyword and technical audit",
          "Conversion-focused copy support",
        ],
      },
      {
        title: "Design & build",
        items: [
          "Custom design, no templates",
          "Responsive, accessible front-end",
          "Motion and micro-interactions",
        ],
      },
      {
        title: "CMS & commerce",
        items: [
          "Headless CMS (Sanity, Strapi)",
          "Shopify or custom checkout",
          "Forms, CRM and analytics",
        ],
      },
      {
        title: "Launch & growth",
        items: [
          "Redirect and SEO migration",
          "Core Web Vitals optimisation",
          "A/B testing and CRO",
        ],
      },
    ],
    process: [
      { name: "Discover", detail: "Goals, audience, competitors and the content you'll need." },
      { name: "Design", detail: "Visual direction, key page designs and a component library." },
      { name: "Build", detail: "Front-end, CMS and integrations with weekly previews." },
      { name: "Launch", detail: "Performance, accessibility and SEO checks, then go-live." },
    ],
    tech: [
      "Next.js",
      "Astro",
      "Tailwind CSS",
      "Sanity",
      "Strapi",
      "Shopify",
      "Vercel",
      "Cloudflare",
    ],
    deliverables: [
      "Live website on your domain",
      "Editable CMS with training",
      "SEO setup: sitemap, schema, redirects",
      "Analytics and conversion tracking",
      "Design files and component library",
    ],
    faqs: [
      {
        q: "How long does a website take?",
        a: "Most marketing websites take 4–8 weeks from kickoff to launch, depending on the number of pages, content readiness and integrations.",
      },
      {
        q: "Will I be able to edit the website myself?",
        a: "Yes. We set up a headless CMS with structured content so your team can update pages, blog posts and case studies without touching code.",
      },
      {
        q: "Do you handle SEO?",
        a: "Technical SEO is built in: fast load times, semantic HTML, metadata, structured data, sitemaps and safe redirects when migrating from an old site.",
      },
      {
        q: "Can you migrate our WordPress site?",
        a: "Yes. We migrate content, preserve URLs or set up redirects, and keep your search rankings intact.",
      },
    ],
    related: ["ui-ux-design", "web-apps-saas", "cloud-devops"],
    plannerType: "website",
  },

  "mobile-apps": {
    metaTitle: "Mobile App Development Company — iOS & Android",
    metaDescription:
      "Cross-platform iOS and Android app development with React Native and Flutter: native-feeling apps with backends, push notifications, payments and analytics.",
    headline: "Mobile apps people keep on their home screen.",
    accent: "keep",
    intro:
      "We build iOS and Android apps from a single codebase that still feel native — smooth, offline-capable and accessible — together with the backend, admin tools and analytics they need.",
    idealFor: [
      "Startups launching a consumer or marketplace app",
      "Businesses giving customers a self-service app",
      "Teams with field staff who need mobile tools",
    ],
    included: [
      {
        title: "App experience",
        items: [
          "Native-feeling UI and navigation",
          "Offline support and sync",
          "Accessibility and dark mode",
        ],
      },
      {
        title: "Platform features",
        items: [
          "Push notifications and deep links",
          "In-app payments and subscriptions",
          "Maps, camera and device APIs",
        ],
      },
      {
        title: "Backend & admin",
        items: ["APIs and real-time updates", "Admin dashboard", "Analytics and crash reporting"],
      },
      {
        title: "Release",
        items: [
          "App Store and Play Store submission",
          "Over-the-air updates",
          "Beta testing with TestFlight",
        ],
      },
    ],
    process: [
      { name: "Discover", detail: "Core user journeys, platform needs and release plan." },
      { name: "Design", detail: "Native-feeling prototype tested on real devices." },
      { name: "Build", detail: "App and API in sprints, with installable builds every week." },
      { name: "Launch", detail: "Device testing, store listings and submission." },
      { name: "Grow", detail: "Analytics, OTA updates and feature releases." },
    ],
    tech: [
      "React Native",
      "Expo",
      "Flutter",
      "Swift",
      "Kotlin",
      "Firebase",
      "Node.js",
      "Supabase",
      "RevenueCat",
    ],
    deliverables: [
      "iOS and Android apps in the stores",
      "Backend API and admin panel",
      "Source code and build pipeline",
      "Store listing assets",
      "Analytics and crash reporting setup",
    ],
    faqs: [
      {
        q: "React Native or Flutter — which should we choose?",
        a: "Both are excellent. We usually recommend React Native with Expo when you also have a React web app, and Flutter for highly custom, animation-heavy interfaces. We'll advise based on your product.",
      },
      {
        q: "Do you build fully native apps?",
        a: "Yes, with Swift and Kotlin when you need deep platform integration or maximum performance. Most products are well served by cross-platform.",
      },
      {
        q: "Do you publish the app to the stores?",
        a: "Yes. We prepare store listings, handle review guidelines and submit under your developer accounts so you own everything.",
      },
    ],
    related: ["ui-ux-design", "web-apps-saas", "cloud-devops"],
    plannerType: "mobile-app",
  },

  "ui-ux-design": {
    metaTitle: "UI/UX Design & Design Systems",
    metaDescription:
      "UI/UX design services for SaaS, web and mobile products: user research, UX flows, UI design, prototyping and scalable design systems in Figma.",
    headline: "Product design that makes complex things feel simple.",
    accent: "simple",
    intro:
      "Good design is how software earns trust. We research how your users work, design flows that remove friction and build design systems your engineers can implement precisely.",
    idealFor: [
      "Founders validating a product idea",
      "SaaS teams with a cluttered, aging UI",
      "Companies needing a consistent design system",
    ],
    included: [
      {
        title: "Research",
        items: [
          "Stakeholder and user interviews",
          "Competitive and heuristic review",
          "Journey maps and personas",
        ],
      },
      {
        title: "UX",
        items: ["Information architecture", "User flows and wireframes", "Usability testing"],
      },
      {
        title: "UI",
        items: [
          "Visual design and branding",
          "Responsive web and mobile screens",
          "Interactive prototypes",
        ],
      },
      {
        title: "Design systems",
        items: ["Component library in Figma", "Design tokens", "Developer handoff and QA"],
      },
    ],
    process: [
      { name: "Understand", detail: "Interviews and analytics to find the real problems." },
      { name: "Structure", detail: "Information architecture, flows and wireframes." },
      { name: "Design", detail: "High-fidelity UI and a reusable component system." },
      { name: "Validate", detail: "Prototype testing with real users, then iterate." },
    ],
    tech: ["Figma", "FigJam", "Maze", "Framer", "Storybook", "Tokens Studio"],
    deliverables: [
      "Research findings and recommendations",
      "User flows and wireframes",
      "High-fidelity UI designs",
      "Clickable prototype",
      "Figma design system and handoff specs",
    ],
    faqs: [
      {
        q: "Can we hire you for design only?",
        a: "Yes. Many clients start with a design engagement and build in-house, or bring us in for development later. We hand off developer-ready Figma files and specs.",
      },
      {
        q: "Do you do user research?",
        a: "Yes — interviews, usability tests and analytics reviews. Even a few days of research usually changes what gets built first.",
      },
      {
        q: "Will the designs be accessible?",
        a: "We design to WCAG 2.1 AA: colour contrast, focus states, touch targets and clear content structure are part of every screen.",
      },
    ],
    related: ["web-apps-saas", "mobile-apps", "websites"],
  },

  "cloud-devops": {
    metaTitle: "Cloud, DevOps & Application Support Services",
    metaDescription:
      "Cloud and DevOps services: AWS and GCP infrastructure, CI/CD, monitoring, cost optimisation, security hardening and ongoing application support and maintenance.",
    headline: "Infrastructure you never have to think about.",
    accent: "never",
    intro:
      "We set up and run reliable, secure and cost-efficient cloud infrastructure — and keep your applications healthy after launch with monitoring, updates and a team that responds when it matters.",
    idealFor: [
      "Startups preparing for scale or a funding round",
      "Teams with no in-house DevOps",
      "Live products that need dependable support",
    ],
    included: [
      {
        title: "Cloud infrastructure",
        items: [
          "AWS, GCP and Azure setup",
          "Infrastructure as code (Terraform)",
          "Containers and Kubernetes",
        ],
      },
      {
        title: "DevOps",
        items: ["CI/CD pipelines", "Preview environments", "Automated backups and recovery"],
      },
      {
        title: "Reliability & security",
        items: [
          "Monitoring, logging and alerting",
          "Security hardening and audits",
          "Cloud cost optimisation",
        ],
      },
      {
        title: "Support & maintenance",
        items: [
          "Bug fixes and dependency updates",
          "Guaranteed response times",
          "Monthly health reports",
        ],
      },
    ],
    process: [
      { name: "Audit", detail: "Review current infrastructure, costs, risks and bottlenecks." },
      { name: "Plan", detail: "A prioritised roadmap for reliability, security and cost." },
      { name: "Implement", detail: "Infrastructure as code, pipelines and monitoring." },
      { name: "Operate", detail: "Ongoing support, updates and monthly reporting." },
    ],
    tech: [
      "AWS",
      "Google Cloud",
      "Azure",
      "Vercel",
      "Docker",
      "Kubernetes",
      "Terraform",
      "GitHub Actions",
      "Grafana",
      "Sentry",
    ],
    deliverables: [
      "Documented, reproducible infrastructure",
      "CI/CD pipelines",
      "Monitoring dashboards and alerts",
      "Security and cost report",
      "Support SLA",
    ],
    faqs: [
      {
        q: "Can you support an app you didn't build?",
        a: "Yes. We start with an audit to understand the codebase and infrastructure, then move to a support retainer with agreed response times.",
      },
      {
        q: "What response times do you offer?",
        a: "Retainers include guaranteed response times by severity — for example, critical production issues acknowledged within one hour during covered hours.",
      },
      {
        q: "Can you reduce our cloud bill?",
        a: "Usually, yes. Right-sizing, reserved capacity, storage lifecycle rules and architecture changes commonly cut costs significantly without hurting performance.",
      },
    ],
    related: ["web-apps-saas", "ai-automation", "websites"],
  },
  "digital-marketing": {
    metaTitle: "Digital Marketing & Growth Services — SEO, AEO/GEO & Paid Acquisition",
    metaDescription:
      "Full-funnel digital growth strategy: technical SEO, Answer Engine & Generative Engine Optimization (AEO/GEO), Google & Meta paid acquisition, and conversion rate optimization.",
    headline: "Digital strategies that drive measurable growth.",
    accent: "measurable growth",
    intro:
      "Full-funnel visibility across search engines, AI answer engines, paid acquisition, and conversion optimization — engineered around qualified pipeline rather than vanity impressions.",
    idealFor: [
      "Businesses with low search visibility or rising acquisition costs",
      "Teams launching new websites or apps that need qualified demand",
      "Brands preparing content for both Google and AI search (AEO/GEO)",
      "Companies needing unified GA4, GTM, and CRM attribution",
    ],
    included: [
      {
        title: "SEO, AEO & GEO",
        items: [
          "Technical SEO & Core Web Vitals",
          "On-page, local & eCommerce SEO",
          "Answer Engine Optimization (AEO)",
          "Generative Engine Optimization (GEO)",
          "Structured content & schema architecture",
        ],
      },
      {
        title: "Paid acquisition & CRO",
        items: [
          "Google Search, Display & YouTube Ads",
          "Meta (Facebook & Instagram) Ads",
          "Landing page & funnel optimization",
          "GA4, GTM & conversion tracking",
        ],
      },
    ],
    process: [
      { name: "Research & Audit", detail: "Market, audience, competitor, and tracking audit." },
      { name: "Growth Strategy", detail: "Prioritized channel mix across SEO, AEO/GEO, and paid." },
      { name: "Setup & Execution", detail: "Campaigns, structured content, and landing pages." },
      { name: "Optimize & Report", detail: "Ongoing CRO, bid tuning, and lead attribution." },
    ],
    tech: ["Google Analytics 4", "Google Tag Manager", "Google Ads", "Meta Ads", "Search Console"],
    deliverables: [
      "Technical SEO & AEO/GEO roadmap",
      "Configured GA4 & GTM conversion tracking",
      "Campaign & landing page optimization",
      "Monthly performance & lead attribution reports",
    ],
    faqs: [
      {
        q: "How is AEO/GEO different from traditional SEO?",
        a: "Traditional SEO targets rankings in search engine results pages, while Answer Engine Optimization (AEO) and Generative Engine Optimization (GEO) structure content and entity clarity so AI assistants and answer engines cite your brand accurately.",
      },
      {
        q: "How long does SEO take compared to paid ads?",
        a: "Paid search and social campaigns can generate traffic as soon as tracking and landing pages are live, while technical SEO and content authority compound over several months.",
      },
    ],
    related: ["ai-automation", "websites", "mobile-apps"],
  },
}
