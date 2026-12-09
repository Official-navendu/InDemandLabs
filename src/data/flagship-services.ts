import type { ServiceSlug } from "./services"

export type FlagshipSlug =
  "ai-automation" | "websites" | "mobile-apps" | "web-apps-saas" | "ui-ux-design" | "cloud-devops"

export type FlagshipServicePageData = {
  slug: FlagshipSlug
  name: string
  metaTitle: string
  metaDescription: string
  hero: {
    eyebrow: string
    headline: string
    accent: string
    intro: string
  }
  introBand?: {
    eyebrow: string
    title: string
    description: string
    points: readonly { title: string; detail: string }[]
  }
  challenges?: {
    eyebrow: string
    title: string
    intro: string
    items: readonly { problem: string; impact: string; solution?: string }[]
  }
  solutions?: {
    eyebrow: string
    title: string
    intro: string
    items: readonly { title: string; description: string; tag?: string }[]
  }
  capabilities: {
    eyebrow: string
    title: string
    intro: string
    items: readonly { title: string; description: string; tag?: string }[]
  }
  dedicatedFocus?: {
    eyebrow: string
    title: string
    intro: string
    columns?: 2 | 3
    items: readonly { title: string; description: string; tag?: string; scenario?: string }[]
  }
  featureSectionA?: {
    eyebrow: string
    title: string
    intro: string
    items?: readonly { title: string; description: string }[]
    workflows?: readonly { title: string; trigger: string; action: string; outcome: string }[]
  }
  featureSectionB?: {
    eyebrow: string
    title: string
    intro: string
    items: readonly { title: string; description: string }[]
  }
  useCases?: {
    eyebrow: string
    title: string
    intro: string
    cases: readonly { title: string; problem: string; solution: string; benefit: string }[]
  }
  industries: {
    eyebrow: string
    title: string
    intro: string
    items: readonly { name: string; description: string; href?: string }[]
  }
  process?: {
    eyebrow: string
    title: string
    intro: string
    steps: readonly { name: string; detail: string }[]
  }
  technologies?: {
    eyebrow: string
    title: string
    intro: string
    groups: readonly { category: string; items: readonly string[] }[]
  }
  integrations: {
    eyebrow: string
    title: string
    intro: string
    items: readonly { name: string; detail: string }[]
    securityPillars?: {
      eyebrow: string
      title: string
      items: readonly { title: string; detail: string }[]
    }
  }
  showcase: {
    eyebrow: string
    title: string
    intro: string
    concepts: readonly {
      badge: string
      title: string
      summary: string
      architecture: readonly string[]
    }[]
  }
  faqs: {
    title: string
    items: readonly { q: string; a: string }[]
  }
  related: readonly ServiceSlug[]
  finalCta: {
    headline: string
    accent: string
    text: string
  }
}

export const whyChooseInDemandLabs = [
  {
    title: "AI-First Approach",
    detail:
      "We architect workflows and products around practical intelligence rather than bolt-on widgets.",
  },
  {
    title: "Business-Focused Solutions",
    detail:
      "Every build starts with operational bottlenecks, customer journeys, and measurable outcomes.",
  },
  {
    title: "End-to-End Execution",
    detail:
      "Strategy, UI/UX, backend engineering, integrations, and deployment handled by one senior team.",
  },
  {
    title: "Practical Implementation",
    detail:
      "Reliable, maintainable systems built on proven tools with human oversight where it matters.",
  },
  {
    title: "Ongoing Support",
    detail:
      "Post-launch monitoring, iteration, and technical maintenance as your operations evolve.",
  },
] as const

export const flagshipServices: Record<FlagshipSlug, FlagshipServicePageData> = {
  "ai-automation": {
    slug: "ai-automation",
    name: "AI & Intelligent Automation",
    metaTitle: "AI & Intelligent Automation Services — Custom AI Agents & Workflows",
    metaDescription:
      "AI-powered business transformation beyond basic chatbots: custom AI agents, voice AI, CRM and WhatsApp workflow automation, and enterprise system integrations.",
    hero: {
      eyebrow: "AI & Intelligent Automation",
      headline: "Transform Your Business with AI-Powered Intelligence",
      accent: "AI-Powered Intelligence",
      intro:
        "InDemandLabs helps businesses use AI agents, intelligent automation and connected workflows to reduce repetitive work, improve customer interactions and build smarter business operations.",
    },
    challenges: {
      eyebrow: "The Challenges Businesses Face",
      title: "Where manual operations slow down growing teams.",
      intro:
        "Most teams lose momentum not from lack of effort, but from disconnected systems and repetitive coordination that pulls skilled staff away from high-value work.",
      items: [
        {
          problem: "Repetitive Manual Tasks",
          impact:
            "Teams spend hours copying data between spreadsheets, inboxes, and internal tools instead of serving customers.",
        },
        {
          problem: "Slow Customer Responses",
          impact:
            "Support and sales inquiries wait in queues outside business hours or during peak demand.",
        },
        {
          problem: "Missed Leads & Follow-Ups",
          impact:
            "Inbound enquiries go cold when qualification, routing, and follow-up messages depend on manual handoffs.",
        },
        {
          problem: "Disconnected Business Tools",
          impact:
            "CRM, ERP, email, WhatsApp, and scheduling platforms operate in silos without synchronized context.",
        },
        {
          problem: "Inefficient Operational Workflows",
          impact:
            "Multi-step approvals, onboarding checklists, and document reviews stall whenever one step is missed.",
        },
        {
          problem: "Time-Consuming Reporting & Admin",
          impact:
            "Managers wait on manual compilation for daily summaries, status updates, and operational visibility.",
        },
      ],
    },
    solutions: {
      eyebrow: "Intelligent Solutions We Build",
      title: "Practical AI systems engineered for real operational work.",
      intro:
        "Each system is scoped around a clear operational trigger, connected to your existing data sources, and built with predictable guardrails.",
      items: [
        {
          title: "Custom AI Agents",
          tag: "Autonomous execution",
          description:
            "Goal-driven agents that read context, call approved APIs, update records, and escalate edge cases to your team.",
        },
        {
          title: "AI Chatbots",
          tag: "Grounded support",
          description:
            "Knowledge-grounded web and messaging assistants trained on your approved documentation, policies, and catalog.",
        },
        {
          title: "AI Voice Agents",
          tag: "Conversational voice",
          description:
            "Natural-sounding inbound and outbound voice assistants for appointment booking, qualification, and routine enquiries.",
        },
        {
          title: "AI Applications",
          tag: "Custom software",
          description:
            "Dedicated internal tools, copilots, and customer-facing web apps with embedded LLM reasoning and structured outputs.",
        },
        {
          title: "Business Workflow Automation",
          tag: "End-to-end orchestration",
          description:
            "Event-driven pipelines connecting intake forms, documents, CRM stages, notifications, and approvals.",
        },
        {
          title: "AI Integrations",
          tag: "System connectivity",
          description:
            "Secure middleware linking AI models to your existing CRM, ERP, databases, WhatsApp, and email infrastructure.",
        },
      ],
    },
    capabilities: {
      eyebrow: "Our AI Capabilities",
      title: "Comprehensive AI engineering across channels and workflows.",
      intro:
        "From customer-facing conversational agents to back-office document and CRM automation.",
      items: [
        {
          title: "Custom AI Agent Development",
          description:
            "Multi-step reasoning agents with tool calling, memory, and human-in-the-loop approval checkpoints.",
        },
        {
          title: "AI Chatbot Development",
          description:
            "Context-aware web chat assistants grounded in your verified help docs, SOPs, and product data.",
        },
        {
          title: "Voice AI & Conversational Agents",
          description:
            "Low-latency voice workflows for call routing, appointment scheduling, and structured intake.",
        },
        {
          title: "AI Customer Support Automation",
          description:
            "Automated ticket triage, order lookups, policy-aware draft replies, and seamless human escalation.",
        },
        {
          title: "AI Sales & Lead Generation Agents",
          description:
            "Instant enquiry qualification, enrichment, and meeting scheduling synced directly with your sales team.",
        },
        {
          title: "AI Workflow Automation",
          description:
            "Cross-platform triggers and actions that keep operations moving reliably without manual copy-paste.",
        },
        {
          title: "WhatsApp & Email Automation",
          description:
            "Structured conversational follow-ups, reminders, and status updates across WhatsApp and email.",
        },
        {
          title: "CRM Automation",
          description:
            "Automatic lead logging, call/chat summaries, stage updates, and task creation inside your CRM.",
        },
        {
          title: "AI Application Development",
          description:
            "Custom SaaS and internal web applications powered by structured LLM extraction and synthesis.",
        },
        {
          title: "API & Third-Party AI Integrations",
          description:
            "Reliable connectors between OpenAI, Anthropic, or open-weight models and your core business APIs.",
        },
      ],
    },
    dedicatedFocus: {
      eyebrow: "AI Agents for Every Business Need",
      title: "Purpose-built agents designed around specific team roles.",
      intro:
        "Instead of a single generic bot, we deploy focused agents with clear permissions and escalation paths.",
      columns: 3,
      items: [
        {
          title: "Customer Support Agents",
          description:
            "Resolve common policy, order, and account questions from approved knowledge bases with instant ticket handoff.",
          scenario:
            "A D2C buyer asks about an exchange window and receives policy-verified steps while the ticket is logged.",
        },
        {
          title: "Sales Assistants",
          description:
            "Answer product capability questions, share relevant resources, and prepare tailored discovery briefs for reps.",
          scenario:
            "A prospect asks about enterprise integrations on your site and receives accurate documentation plus a booking link.",
        },
        {
          title: "Lead Qualification Agents",
          description:
            "Capture budget, timeline, and use-case criteria conversationally and route qualified leads to the right owner.",
          scenario:
            "Inbound form submissions are enriched, scored against your criteria, and routed to regional sales.",
        },
        {
          title: "Appointment Booking Agents",
          description:
            "Check real-time calendar availability, confirm slots, and send automated reminders across email or WhatsApp.",
          scenario:
            "A clinic patient reschedules a consultation via WhatsApp without waiting on hold.",
        },
        {
          title: "Voice Calling Agents",
          description:
            "Handle inbound FAQs, qualification calls, and appointment confirmations with structured post-call summaries.",
          scenario:
            "After-hours service enquiries are answered immediately and summarized in your CRM for morning review.",
        },
        {
          title: "Internal Knowledge Assistants",
          description:
            "Let staff query SOPs, onboarding manuals, and technical docs in natural language with source citations.",
          scenario:
            "Support engineers look up troubleshooting runbooks in seconds without searching across multiple folders.",
        },
        {
          title: "Virtual Business Assistants",
          description:
            "Summarize inbox threads, prepare daily operational digests, and coordinate routine internal follow-ups.",
          scenario:
            "Operations leads receive a structured morning summary of open blockers and pending client approvals.",
        },
      ],
    },
    featureSectionA: {
      eyebrow: "Business Process Automation",
      title: "Realistic workflows from trigger to action to outcome.",
      intro:
        "Every automation pipeline follows a deterministic path with logging, retries, and clear human visibility.",
      workflows: [
        {
          title: "Lead Capture & Qualification",
          trigger: "New enquiry arrives via web form, WhatsApp, or email.",
          action:
            "AI extracts intent, qualifies requirements, checks CRM for duplicates, and assigns an owner.",
          outcome:
            "Qualified leads receive an immediate tailored response and calendar link while CRM stays clean.",
        },
        {
          title: "CRM Data Updates",
          trigger: "Customer call, chat transcript, or support email concludes.",
          action:
            "Workflow summarizes key decisions, extracts next steps, and updates contact/deal properties.",
          outcome: "Sales and account teams have accurate deal context without manual data entry.",
        },
        {
          title: "Email & WhatsApp Follow-Ups",
          trigger: "Proposal sent, demo booked, or onboarding step stalls.",
          action:
            "Orchestrator sends context-aware check-ins and pauses automatically when the customer replies.",
          outcome: "Consistent, timely follow-ups without prospects slipping through the cracks.",
        },
        {
          title: "Appointment Scheduling",
          trigger: "Customer requests a consultation or reschedules via chat or voice.",
          action:
            "Agent queries calendar availability, books the slot, and triggers confirmation notifications.",
          outcome: "Reduced back-and-forth scheduling friction and fewer missed appointments.",
        },
        {
          title: "Customer Onboarding",
          trigger: "New client agreement or signup is confirmed.",
          action:
            "Automation provisions workspace tasks, sends welcome checklists, and collects required assets.",
          outcome: "Predictable, repeatable onboarding experience from day one.",
        },
        {
          title: "Document Processing",
          trigger: "PDFs, invoices, applications, or forms are uploaded.",
          action:
            "Extraction pipeline validates fields, flags anomalies, and pushes structured JSON to your database.",
          outcome: "Faster back-office turnaround with human review focused only on exceptions.",
        },
        {
          title: "Reporting & Notifications",
          trigger: "Scheduled daily/weekly cadence or threshold event.",
          action:
            "System aggregates operational metrics from connected tools and posts concise summaries to Slack or email.",
          outcome: "Leadership stays informed without manual spreadsheet assembly.",
        },
      ],
    },
    useCases: {
      eyebrow: "AI Use Cases & Applications",
      title: "Problem → AI Solution → Business Benefit.",
      intro: "Practical applications built around clear operational bottlenecks.",
      cases: [
        {
          title: "24/7 Grounded Customer Support Triage",
          problem:
            "Support teams are overwhelmed by repetitive status, policy, and troubleshooting questions.",
          solution:
            "RAG-powered support agent connected to help docs and order APIs with confidence-based human handoff.",
          benefit:
            "Faster customer answers around the clock while human agents focus on complex cases.",
        },
        {
          title: "Automated Inbound Lead Routing",
          problem:
            "Website and WhatsApp leads wait hours for manual qualification and calendar coordination.",
          solution:
            "Conversational qualification agent that captures requirements, updates CRM, and books qualified calls.",
          benefit: "Higher responsiveness during peak interest and cleaner pipeline data.",
        },
        {
          title: "Back-Office Document Extraction",
          problem:
            "Staff manually key data from vendor PDFs, intake forms, and operational records.",
          solution:
            "Structured AI document parser with schema validation and exception review queue.",
          benefit: "Reduced manual transcription errors and faster processing cycles.",
        },
        {
          title: "Internal SOP & Knowledge Copilot",
          problem: "Institutional knowledge is scattered across PDFs, wikis, and Slack threads.",
          solution:
            "Role-scoped internal assistant indexing approved company documents with exact source links.",
          benefit: "Faster staff onboarding and consistent adherence to operational procedures.",
        },
      ],
    },
    industries: {
      eyebrow: "Industries We Empower",
      title: "AI automation tailored to industry workflows.",
      intro: "Every sector has distinct compliance, communication, and system integration needs.",
      items: [
        {
          name: "Healthcare",
          description:
            "Patient intake triage, appointment scheduling, and internal clinical documentation assistants.",
          href: "/industries/healthcare",
        },
        {
          name: "E-commerce & Retail",
          description:
            "Order tracking assistants, return policy automation, catalog Q&A, and post-purchase WhatsApp flows.",
          href: "/industries/retail-d2c",
        },
        {
          name: "Real Estate",
          description:
            "Instant buyer enquiry qualification, property matching, and site-visit booking assistants.",
          href: "/industries/real-estate",
        },
        {
          name: "Education",
          description:
            "Admissions enquiry assistants, course guidance, and student support knowledge bases.",
          href: "/industries/education",
        },
        {
          name: "Finance",
          description:
            "Document intake parsing, onboarding checklists, and structured client query routing.",
          href: "/industries/fintech",
        },
        {
          name: "Travel & Hospitality",
          description:
            "Multilingual booking enquiries, itinerary updates, and concierge request routing.",
          href: "/industries/hospitality",
        },
        {
          name: "Legal & Professional Services",
          description:
            "Client intake automation, document classification workflows, and internal knowledge search.",
          href: "/industries/legal-services",
        },
        {
          name: "Logistics",
          description:
            "Shipment status lookups, dispatch notifications, and carrier document extraction.",
          href: "/industries/logistics",
        },
      ],
    },
    integrations: {
      eyebrow: "Seamless AI Integrations",
      title: "Connects cleanly with the systems you already run.",
      intro:
        "We build API-first integrations into your existing tools rather than forcing a rip-and-replace.",
      items: [
        {
          name: "CRM Platforms",
          detail: "Two-way lead, deal, and activity syncing via official REST and webhook APIs.",
        },
        {
          name: "ERP Systems",
          detail: "Order, inventory, and invoice lookups integrated with strict role permissions.",
        },
        {
          name: "Business Databases",
          detail: "Read/write connectors to PostgreSQL, MySQL, and internal data warehouses.",
        },
        {
          name: "Custom APIs",
          detail:
            "Secure wrappers around internal microservices with validation and rate limiting.",
        },
        {
          name: "WhatsApp",
          detail:
            "Automated conversational support, reminders, and lead follow-ups via WhatsApp Business APIs.",
        },
        {
          name: "Email Platforms",
          detail:
            "Inbound email triage, structured extraction, and drafted or automated responses.",
        },
        {
          name: "Scheduling Systems",
          detail: "Real-time slot lookup, booking, and rescheduling synced with team calendars.",
        },
        {
          name: "Third-Party Business Apps",
          detail:
            "Helpdesks, Slack, project trackers, and billing tools connected into one workflow.",
        },
      ],
      securityPillars: {
        eyebrow: "Security, Reliability & Scalability",
        title: "Engineered with operational guardrails and human oversight.",
        items: [
          {
            title: "Data Handling & Access Control",
            detail:
              "Scoped API credentials, least-privilege tool access, and role-based boundaries on what agents can read or write.",
          },
          {
            title: "Secure Integrations",
            detail:
              "Schema-validated payloads, encrypted transport, and server-side secret management for all external calls.",
          },
          {
            title: "Monitoring & Error Handling",
            detail:
              "Structured execution logs, retries, fallback paths, and alerts when an upstream API or model step fails.",
          },
          {
            title: "Human Handoff & Scale",
            detail:
              "Clear escalation triggers so complex or sensitive decisions route straight to your team as volume grows.",
          },
        ],
      },
    },
    process: {
      eyebrow: "Our AI Implementation Process",
      title: "Seven structured stages from discovery to live operations.",
      intro: "We validate every workflow against real business edge cases before full rollout.",
      steps: [
        {
          name: "Discovery & Business Analysis",
          detail: "Understand your operational goals, customer touchpoints, and bottlenecks.",
        },
        {
          name: "Workflow Assessment",
          detail:
            "Map current manual steps, data sources, and decision rules to identify high-leverage automation.",
        },
        {
          name: "AI Strategy & Solution Design",
          detail:
            "Define agent responsibilities, model choices, guardrails, and human handoff points.",
        },
        {
          name: "Agent & Automation Development",
          detail:
            "Build agents, prompts, tool schemas, and orchestration pipelines with clean code.",
        },
        {
          name: "System Integration",
          detail: "Connect securely to your CRM, databases, WhatsApp, email, and internal APIs.",
        },
        {
          name: "Testing & Optimization",
          detail: "Run evaluation scenarios, edge-case checks, and latency tuning before launch.",
        },
        {
          name: "Deployment & Ongoing Support",
          detail: "Monitor production runs, refine prompts and workflows, and scale new use cases.",
        },
      ],
    },
    technologies: {
      eyebrow: "Technology Behind Our AI Solutions",
      title: "Proven AI frameworks, backends, and cloud infrastructure.",
      intro:
        "We choose maintainable, well-supported technologies your engineering team can rely on.",
      groups: [
        {
          category: "Large Language Models",
          items: ["OpenAI GPT Models", "Anthropic Claude", "Gemini", "Open-Weight Models"],
        },
        {
          category: "AI APIs & Retrieval",
          items: [
            "Structured Tool Calling",
            "Vector Search (pgvector)",
            "RAG Pipelines",
            "Voice & Realtime APIs",
          ],
        },
        {
          category: "AI Agent Frameworks",
          items: ["LangGraph", "Custom TypeScript Agents", "Python Agent Orchestration"],
        },
        {
          category: "Python & Backend Systems",
          items: [
            "Python (FastAPI)",
            "Node.js / TypeScript",
            "Next.js API Routes",
            "Webhooks & Queues",
          ],
        },
        {
          category: "Workflow Automation",
          items: ["n8n", "Event-Driven Workers", "Scheduled Jobs", "Email & WhatsApp APIs"],
        },
        {
          category: "Databases & Cloud",
          items: ["PostgreSQL", "Redis", "AWS", "Vercel", "Docker"],
        },
      ],
    },
    showcase: {
      eyebrow: "AI Projects & Demonstrations",
      title: "Architecture concepts showing how our AI systems operate.",
      intro: "Clearly labeled demonstration concepts illustrating production workflow patterns.",
      concepts: [
        {
          badge: "Demonstration Concept",
          title: "Multi-Channel Support & Order Triage Agent",
          summary:
            "A grounded support copilot that checks order status via API, cites return policies from indexed docs, logs CRM notes, and escalates refund exceptions to a human.",
          architecture: ["RAG + pgvector", "Tool Calling", "CRM Webhook", "Human Handoff"],
        },
        {
          badge: "Demonstration Concept",
          title: "WhatsApp & Web Lead Qualification Pipeline",
          summary:
            "An intake agent that qualifies prospect requirements conversationally, prevents duplicate CRM entries, and books confirmed discovery slots on team calendars.",
          architecture: ["WhatsApp API", "Calendar Sync", "CRM Enrichment", "Auto Follow-Up"],
        },
        {
          badge: "Demonstration Concept",
          title: "Automated Document & Invoice Extraction",
          summary:
            "A back-office pipeline that parses incoming PDFs into validated JSON, flags missing line items for review, and syncs approved records to accounting.",
          architecture: [
            "Document Parsing",
            "Schema Validation",
            "Exception Queue",
            "Database Sync",
          ],
        },
      ],
    },
    faqs: {
      title: "AI & Intelligent Automation questions",
      items: [
        {
          q: "What is an AI agent?",
          a: "An AI agent is a software system powered by a language model that can understand a goal, retrieve relevant context, call approved tools or APIs (like your CRM or calendar), and complete multi-step tasks with defined guardrails.",
        },
        {
          q: "How is AI automation different from a chatbot?",
          a: "A basic chatbot only answers questions in a chat box. AI automation connects reasoning directly to your business workflows — updating CRMs, qualifying leads, processing documents, triggering WhatsApp/email follow-ups, and coordinating across tools.",
        },
        {
          q: "Can AI connect with our existing CRM?",
          a: "Yes. As long as your CRM provides an API or webhooks, we can read context from it and write structured summaries, lead scores, and stage updates back automatically.",
        },
        {
          q: "Can AI automate WhatsApp and email workflows?",
          a: "Yes. We build compliant WhatsApp Business and email automation for instant enquiry responses, appointment reminders, onboarding sequences, and support triage.",
        },
        {
          q: "Can we train an AI assistant using our documents?",
          a: "Yes. Using retrieval-augmented generation (RAG), we index your approved PDFs, SOPs, product catalogs, and help articles so the assistant answers strictly from your verified content with source references.",
        },
        {
          q: "How long does implementation take?",
          a: "Focused single-workflow automations or grounded assistants typically launch in a few weeks, while multi-system agent architectures with custom integrations are scoped in clear phases.",
        },
        {
          q: "Can a human take over when required?",
          a: "Yes. Every customer-facing and operational agent includes explicit escalation rules, confidence thresholds, and one-click human handoff so your team stays in control.",
        },
        {
          q: "Can the system scale as the business grows?",
          a: "Yes. Because we build on decoupled queues, cloud backends, and modular API connectors, you can handle higher volume and add new workflows without rebuilding from scratch.",
        },
      ],
    },
    related: ["websites", "mobile-apps", "web-apps-saas"],
    finalCta: {
      headline: "Let's automate your business.",
      accent: "automate",
      text: "Share the workflows slowing your team down. We'll map out practical AI agents and integrations tailored to your stack.",
    },
  },

  websites: {
    slug: "websites",
    name: "Website Development",
    metaTitle: "Website Development Services — High-Performance Business Websites",
    metaDescription:
      "Business-focused website development with Next.js, React, WordPress, Shopify, and WooCommerce — engineered for credibility, speed, Core Web Vitals, and conversion.",
    hero: {
      eyebrow: "Website Development",
      headline: "Digital Experiences Designed to Move Businesses Forward",
      accent: "Move Businesses Forward",
      intro:
        "Your website is your digital first impression and hardest-working sales channel. We build fast, credible, conversion-focused websites across Next.js, WordPress, and Shopify.",
    },
    introBand: {
      eyebrow: "Your Digital First Impression",
      title: "Why performance, clarity, and user experience decide whether visitors convert.",
      description:
        "A slow or confusing website erodes trust before a prospect ever reads your offer. We treat website development as business-focused digital experience engineering.",
      points: [
        {
          title: "Brand Credibility",
          detail:
            "Cohesive typography, structured messaging, and refined visual polish that reflect your real quality.",
        },
        {
          title: "Customer Experience",
          detail:
            "Intuitive navigation and clear pathways that help buyers find answers without friction.",
        },
        {
          title: "Lead Generation",
          detail:
            "Purpose-built landing flows, enquiry forms, and booking touchpoints integrated with your CRM.",
        },
        {
          title: "Mobile Responsiveness & Speed",
          detail: "Clean layouts and fast load times across desktop, tablet, and mobile viewports.",
        },
      ],
    },
    solutions: {
      eyebrow: "Website Solutions We Build",
      title: "Tailored web experiences for every stage of growth.",
      intro: "From high-converting marketing sites to full e-commerce storefronts.",
      items: [
        {
          title: "Corporate & Business Websites",
          description:
            "Authoritative multi-page websites built to communicate complex offerings and capture qualified B2B/B2C leads.",
        },
        {
          title: "Professional Portfolio Websites",
          description:
            "Editorial showcases for studios, consultancies, and agencies highlighting case work with clarity.",
        },
        {
          title: "Landing Pages",
          description:
            "Focused campaign and product launch pages designed for paid acquisition and conversion clarity.",
        },
        {
          title: "E-commerce Websites",
          description:
            "Fast storefronts with intuitive product discovery, smooth checkout, and inventory integrations.",
        },
        {
          title: "CMS Websites",
          description:
            "Flexible content-driven platforms empowering marketing teams to publish and update pages independently.",
        },
        {
          title: "Custom Web Experiences",
          description:
            "Interactive calculators, product demos, and bespoke frontends engineered with modern React and Next.js.",
        },
      ],
    },
    capabilities: {
      eyebrow: "Our Website Development Services",
      title: "Platform flexibility matched to your team's workflow.",
      intro:
        "We recommend the right platform — custom Next.js, WordPress, or Shopify — based on how your team operates.",
      items: [
        {
          title: "Custom Website Development",
          description:
            "Bespoke React and Next.js websites built for top speed, technical SEO, and custom interactivity.",
        },
        {
          title: "WordPress Development",
          description:
            "Clean, maintainable custom themes and block-based editing without bloated page builders.",
        },
        {
          title: "Shopify Development",
          description:
            "Custom storefronts, theme engineering, and headless commerce experiences on Shopify.",
        },
        {
          title: "WooCommerce Development",
          description:
            "Flexible WordPress-powered e-commerce stores tailored to custom catalog and checkout rules.",
        },
        {
          title: "CMS Development",
          description:
            "Structured content models using headless CMS platforms or WordPress for effortless publishing.",
        },
        {
          title: "Website Redesign",
          description:
            "Modernizing outdated sites with stronger visual hierarchy, cleaner UX, and preserved SEO equity.",
        },
        {
          title: "Website Speed Optimization",
          description:
            "Asset, script, and rendering optimization targeting strong Core Web Vitals.",
        },
        {
          title: "Website Maintenance & Support",
          description:
            "Ongoing updates, security patches, backups, and iterative feature enhancements.",
        },
      ],
    },
    featureSectionA: {
      eyebrow: "Design & User Experience",
      title: "Structured around real visitor journeys.",
      intro: "Every layout is planned to guide visitors from initial curiosity to clear action.",
      items: [
        {
          title: "UI/UX Research",
          description:
            "Understanding visitor intent, objections, and decision criteria before wireframing.",
        },
        {
          title: "Wireframes & Information Architecture",
          description: "Clear page hierarchies and sitemaps so every section earns its place.",
        },
        {
          title: "Responsive Layouts",
          description:
            "Carefully tuned breakpoints across mobile phones, tablets, and large desktops.",
        },
        {
          title: "User Journeys",
          description:
            "Logical internal linking and clear next steps from every service or product page.",
        },
        {
          title: "Design Systems",
          description:
            "Reusable typography, spacing, color tokens, and components for long-term consistency.",
        },
        {
          title: "Conversion-Focused Interfaces",
          description: "Clear calls to action, readable contrast, and low-friction enquiry forms.",
        },
      ],
    },
    featureSectionB: {
      eyebrow: "Built for Performance & Visibility",
      title: "Technical foundations that search engines and users reward.",
      intro: "Performance, semantic markup, and accessibility are built in from line one.",
      items: [
        {
          title: "Website Speed Optimization",
          description:
            "Minimal client JavaScript, efficient caching, and fast server/static delivery.",
        },
        {
          title: "Core Web Vitals",
          description: "Optimizing LCP, INP, and CLS so pages feel instantaneous and stable.",
        },
        {
          title: "Technical SEO",
          description:
            "Clean URLs, canonical tags, XML sitemaps, Open Graph metadata, and structured data.",
        },
        {
          title: "Responsive Performance",
          description: "Fast rendering on mobile networks as well as desktop connections.",
        },
        {
          title: "Accessibility",
          description:
            "Semantic landmarks, keyboard navigation, focus states, and readable color contrast.",
        },
        {
          title: "Image & Asset Optimization",
          description: "Modern image formats, responsive sizing, and lazy-loading below the fold.",
        },
      ],
    },
    dedicatedFocus: {
      eyebrow: "Website Features & Functionality",
      title: "Everything a modern business website needs to operate.",
      intro: "Practical interactive capabilities engineered directly into your site.",
      columns: 3,
      items: [
        {
          title: "Contact & Lead Forms",
          description:
            "Validated multi-step or single-step enquiry forms routed directly to email and CRM.",
        },
        {
          title: "Booking Systems",
          description:
            "Embedded consultation scheduling synced with your team's real-time calendar.",
        },
        {
          title: "Admin Dashboards",
          description:
            "Clean internal views to manage submissions, content, or operational listings.",
        },
        {
          title: "Content Management (CMS)",
          description:
            "Intuitive editing workflows for landing pages, case studies, and blog posts.",
        },
        {
          title: "E-commerce & Cart Flows",
          description:
            "Product filtering, variant selection, cart drawers, and streamlined checkout.",
        },
        {
          title: "Payment Integrations",
          description:
            "Secure checkout with leading payment gateways for products, bookings, or retainers.",
        },
        {
          title: "Search & Filtering",
          description:
            "Fast client or server-side filtering across large catalogs, directories, or articles.",
        },
        {
          title: "API Integrations",
          description:
            "Connect external data feeds, CRM pipelines, and marketing automation tools.",
        },
      ],
    },
    industries: {
      eyebrow: "Industries We Build For",
      title: "Websites crafted for diverse business models.",
      intro: "Tailored structure, compliance awareness, and conversion flows per industry.",
      items: [
        {
          name: "Healthcare & Medical",
          description: "Clinic websites, doctor directories, and patient appointment portals.",
          href: "/industries/healthcare",
        },
        {
          name: "Education & E-learning",
          description: "Institutional sites, course catalogs, and admissions enquiry funnels.",
          href: "/industries/education",
        },
        {
          name: "E-commerce & Retail",
          description: "High-converting storefronts and brand-led D2C experiences.",
          href: "/industries/retail-d2c",
        },
        {
          name: "Real Estate & Construction",
          description: "Property showcases, project galleries, and site-visit booking flows.",
          href: "/industries/real-estate",
        },
        {
          name: "Finance & Consulting",
          description: "Trust-focused corporate sites with clear service positioning.",
          href: "/industries/fintech",
        },
        {
          name: "Hospitality & Travel",
          description: "Destination showcases, room/package browsing, and booking enquiries.",
        },
        {
          name: "Manufacturing & Industrial",
          description: "B2B product catalogs, technical spec downloads, and RFQ forms.",
        },
        {
          name: "Professional Services",
          description: "Law, accounting, and advisory websites built around credibility.",
        },
        {
          name: "Technology & SaaS",
          description: "Product marketing sites, interactive demos, and documentation hubs.",
        },
        {
          name: "Logistics & Transportation",
          description: "Service coverage portals, quote requests, and fleet capability pages.",
          href: "/industries/logistics",
        },
      ],
    },
    process: {
      eyebrow: "Our Development Process",
      title: "Seven clear phases from discovery to launch.",
      intro: "Transparent milestones with early staging previews so you can review as we build.",
      steps: [
        {
          name: "Discovery",
          detail: "Align on business goals, target audience, and conversion objectives.",
        },
        {
          name: "Research & Planning",
          detail: "Define sitemap, content structure, platform choice, and technical architecture.",
        },
        {
          name: "UI/UX Design",
          detail: "Create wireframes, visual direction, and responsive component systems.",
        },
        {
          name: "Development",
          detail: "Build clean, modular frontend, CMS integration, and interactive features.",
        },
        {
          name: "Content & SEO Setup",
          detail: "Configure semantic headings, metadata, structured data, and alt attributes.",
        },
        {
          name: "Testing & Optimization",
          detail: "Verify cross-browser responsiveness, accessibility, forms, and Core Web Vitals.",
        },
        {
          name: "Launch & Support",
          detail: "Deploy smoothly with redirects, analytics, and ongoing maintenance.",
        },
      ],
    },
    technologies: {
      eyebrow: "Technologies We Work With",
      title: "Modern web frameworks and proven CMS platforms.",
      intro: "Selected to match your performance, editing, and scalability requirements.",
      groups: [
        {
          category: "Modern Frontend",
          items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "HTML, CSS & JavaScript"],
        },
        {
          category: "CMS & E-commerce",
          items: ["WordPress", "Shopify", "WooCommerce", "Sanity / Headless CMS"],
        },
        {
          category: "Backend & Data",
          items: ["Node.js", "PHP", "PostgreSQL", "REST & GraphQL APIs"],
        },
      ],
    },
    integrations: {
      eyebrow: "Integrations & Third-Party Services",
      title: "Connected to your sales, payment, and analytics stack.",
      intro: "Seamless data flow from visitor interaction to your internal tools.",
      items: [
        {
          name: "Payment Gateways",
          detail: "Stripe, Razorpay, and platform-native checkout integrations.",
        },
        {
          name: "CRM Platforms",
          detail: "Direct lead capture and UTM attribution synced to your CRM.",
        },
        {
          name: "Third-Party APIs",
          detail: "Booking engines, inventory feeds, and custom backend endpoints.",
        },
        {
          name: "Analytics",
          detail: "GA4, Google Tag Manager, and privacy-respecting conversion events.",
        },
        {
          name: "Email Services",
          detail: "Transactional form notifications and newsletter list integrations.",
        },
        {
          name: "Marketing Platforms",
          detail: "Pixel tracking, campaign landing attribution, and automation webhooks.",
        },
      ],
    },
    showcase: {
      eyebrow: "Website Projects & Case Studies",
      title: "Representative website architectures we deliver.",
      intro:
        "Demonstration concepts showing how we structure speed, CMS flexibility, and conversion.",
      concepts: [
        {
          badge: "Demonstration Concept",
          title: "Next.js B2B Service & Lead Platform",
          summary:
            "Static-first corporate site with interactive service flows, dynamic Open Graph images, structured schema, and CRM-connected consultation forms.",
          architecture: ["Next.js", "TypeScript", "Technical SEO", "CRM Forms"],
        },
        {
          badge: "Demonstration Concept",
          title: "Headless Shopify D2C Storefront",
          summary:
            "Custom editorial storefront paired with Shopify checkout, instant collection filtering, and optimized mobile product pages.",
          architecture: ["Shopify", "Custom Storefront", "Speed Opt", "Analytics"],
        },
        {
          badge: "Demonstration Concept",
          title: "Modular WordPress Editorial & Resource Hub",
          summary:
            "Clean custom-coded WordPress theme with structured custom post types, fast caching, and easy editorial publishing.",
          architecture: ["WordPress", "PHP", "Custom Blocks", "SEO Setup"],
        },
      ],
    },
    faqs: {
      title: "Website Development questions",
      items: [
        {
          q: "How long does it take to build a business website?",
          a: "Focused marketing websites typically take 3 to 5 weeks from discovery to launch, while larger custom sites or e-commerce builds take 6 to 10 weeks depending on content and integrations.",
        },
        {
          q: "Should we choose Next.js, WordPress, or Shopify?",
          a: "We choose based on your goals: Next.js excels for maximum speed, custom UI, and web-app readiness; WordPress fits content-heavy editorial teams; Shopify and WooCommerce are ideal for e-commerce catalogs.",
        },
        {
          q: "Will we own the code, domain, and website?",
          a: "Yes. You retain full ownership of your domain, hosting accounts, source code, and content.",
        },
        {
          q: "Can we update text and images ourselves?",
          a: "Yes. Whether via WordPress, Shopify, or a headless CMS, we set up clean editing workflows so your team can publish updates without developer help.",
        },
        {
          q: "Do you handle SEO setup during development?",
          a: "Yes. Every site includes semantic HTML, clean URLs, meta titles/descriptions, Open Graph tags, XML sitemaps, and Core Web Vitals optimization.",
        },
        {
          q: "Can you redesign our existing website without losing search rankings?",
          a: "Yes. We audit existing indexed URLs and configure proper 301 redirects, metadata parity, and improved page speed during launch.",
        },
        {
          q: "Do you provide hosting guidance and post-launch maintenance?",
          a: "Yes. We help configure reliable hosting (such as Vercel or managed cloud) and offer ongoing maintenance for updates, monitoring, and improvements.",
        },
      ],
    },
    related: ["ai-automation", "mobile-apps", "web-apps-saas"],
    finalCta: {
      headline: "Let's build your website.",
      accent: "website",
      text: "Tell us about your business goals and timeline. We'll recommend the right architecture and UX approach.",
    },
  },

  "mobile-apps": {
    slug: "mobile-apps",
    name: "App Development",
    metaTitle: "App Development Services — Web, SaaS & Mobile Applications",
    metaDescription:
      "Custom web applications, SaaS platforms, and iOS/Android mobile apps built around your business processes, user experience, and scalable cloud architecture.",
    hero: {
      eyebrow: "App Development",
      headline: "Building Mobile Experiences That Connect People and Business",
      accent: "People and Business",
      intro:
        "We design and engineer both custom web applications and mobile apps (iOS, Android, and cross-platform) — turning operational ideas into reliable digital products.",
    },
    introBand: {
      eyebrow: "From Ideas to Digital Products",
      title: "Software tailored to your processes, customers, and operational scale.",
      description:
        "Off-the-shelf tools force your team into rigid workarounds. Custom web and mobile applications streamline operations, elevate customer experience, and create durable digital assets.",
      points: [
        {
          title: "Web & Mobile Under One Roof",
          detail:
            "Shared architecture, APIs, and design language across browser SaaS dashboards and native mobile apps.",
        },
        {
          title: "Process Automation Built In",
          detail:
            "Replace fragmented spreadsheets and manual approvals with structured, role-aware workflows.",
        },
        {
          title: "Customer-Ready Experience",
          detail:
            "Fast, intuitive interfaces engineered for daily engagement on phones, tablets, and desktops.",
        },
        {
          title: "Built to Evolve",
          detail:
            "Clean, modular codebases ready for new features, integrations, and growing user bases.",
        },
      ],
    },
    solutions: {
      eyebrow: "Application Development Solutions",
      title: "Full-spectrum product engineering across web and mobile.",
      intro: "Whether your users live in a browser, on iOS/Android, or both.",
      items: [
        {
          title: "Web Applications",
          description:
            "Interactive browser-based applications, portals, and internal operational tools.",
        },
        {
          title: "Mobile Applications",
          description:
            "Dedicated iOS and Android apps built for smooth performance, offline resilience, and native feel.",
        },
        {
          title: "Cross-Platform Applications",
          description:
            "Unified React Native and Flutter codebases shipping simultaneously to iOS and Android.",
        },
        {
          title: "SaaS Applications",
          description:
            "Multi-tenant subscription platforms with billing, workspaces, permissions, and analytics.",
        },
        {
          title: "Custom Business Applications",
          description:
            "Tailored operational software solving industry-specific scheduling, inventory, or service workflows.",
        },
      ],
    },
    capabilities: {
      eyebrow: "Our App Development Capabilities",
      title: "End-to-end engineering from mobile UI to cloud APIs.",
      intro: "Every layer designed, built, tested, and maintained by one cohesive team.",
      items: [
        {
          title: "Android App Development",
          description:
            "Responsive, Play Store-ready Android applications tested across diverse screen sizes and OS versions.",
        },
        {
          title: "iOS App Development",
          description:
            "Polished iOS experiences following platform conventions and App Store review guidelines.",
        },
        {
          title: "Cross-Platform App Development",
          description:
            "Efficient shared mobile codebases using React Native or Flutter without compromising responsiveness.",
        },
        {
          title: "Web Application Development",
          description:
            "Modern React and Next.js web apps with fast navigation, real-time state, and rich dashboards.",
        },
        {
          title: "SaaS Application Development",
          description:
            "End-to-end SaaS architecture covering onboarding, multi-tenancy, roles, and subscription billing.",
        },
        {
          title: "E-commerce Applications",
          description:
            "Mobile shopping apps and custom commerce portals with saved carts, push updates, and payments.",
        },
        {
          title: "API & Backend Development",
          description:
            "Secure REST/GraphQL APIs, background workers, and relational database design.",
        },
      ],
    },
    dedicatedFocus: {
      eyebrow: "Applications We Can Build",
      title: "Practical product categories tailored to real business models.",
      intro: "Structured around how customers book, buy, collaborate, and manage work.",
      columns: 3,
      items: [
        {
          title: "Booking & Appointment Apps",
          description: "Real-time slot discovery, provider calendars, reminders, and rescheduling.",
        },
        {
          title: "Marketplace Applications",
          description: "Multi-sided buyer and seller flows with listings, messaging, and payouts.",
        },
        {
          title: "Delivery Applications",
          description:
            "Order dispatch, live status tracking, driver workflows, and customer notifications.",
        },
        {
          title: "E-commerce Applications",
          description: "Fast product browsing, wishlists, order history, and integrated checkout.",
        },
        {
          title: "SaaS Platforms",
          description:
            "Subscription software products with team workspaces, usage tracking, and billing.",
        },
        {
          title: "Business Management Apps",
          description:
            "Internal operations tools for inventory, field service, approvals, and reporting.",
        },
        {
          title: "Customer Portals",
          description:
            "Self-service portals for invoices, project status, documents, and support requests.",
        },
        {
          title: "Employee Portals",
          description: "Internal hubs for schedules, SOPs, leave requests, and team communication.",
        },
        {
          title: "Analytics & Ops Dashboards",
          description:
            "Live operational visibility aggregating key metrics from your databases and APIs.",
        },
      ],
    },
    featureSectionA: {
      eyebrow: "Features & Functionalities",
      title: "Core product capabilities engineered reliably.",
      intro: "Essential building blocks implemented with clean security and UX standards.",
      items: [
        {
          title: "User Authentication",
          description: "Email/password, OTP, magic links, and OAuth sign-in flows.",
        },
        {
          title: "Role-Based Access",
          description: "Granular permissions for admins, staff, managers, and end customers.",
        },
        {
          title: "Payment Integration",
          description: "Subscriptions, one-time checkouts, invoices, and webhook reconciliation.",
        },
        {
          title: "Push Notifications",
          description: "Timely iOS, Android, and web alerts for bookings, orders, and messages.",
        },
        {
          title: "Admin Dashboards",
          description: "Centralized control panels to manage users, content, orders, and settings.",
        },
        {
          title: "Search & Filtering",
          description: "Fast, indexed search and multi-facet filtering across large datasets.",
        },
        {
          title: "API Connectivity",
          description: "Clean integrations with external SaaS tools, ERPs, and partner webhooks.",
        },
        {
          title: "Database Management",
          description: "Well-modeled relational schemas, migrations, and reliable backups.",
        },
        {
          title: "In-App Analytics",
          description:
            "Event tracking and funnel telemetry to guide post-launch product decisions.",
        },
      ],
    },
    featureSectionB: {
      eyebrow: "Designed for Every Device",
      title: "Consistent usability across mobile, tablet, and desktop.",
      intro: "Great software feels effortless regardless of screen size or input method.",
      items: [
        {
          title: "Mobile-First UI/UX",
          description: "Thumb-friendly touch targets, clear hierarchy, and fast mobile navigation.",
        },
        {
          title: "Responsive Interfaces",
          description:
            "Fluid layouts adapting smoothly from compact phones to wide desktop monitors.",
        },
        {
          title: "Usability & Clarity",
          description: "Minimal friction across onboarding, forms, and daily repetitive actions.",
        },
        {
          title: "Accessibility",
          description: "Readable contrast, screen-reader labels, and full keyboard support on web.",
        },
        {
          title: "Cross-Device Continuity",
          description:
            "Shared data models so users can start on mobile and continue on desktop seamlessly.",
        },
      ],
    },
    industries: {
      eyebrow: "Industries We Develop For",
      title: "Web and mobile apps tailored to industry operations.",
      intro: "Built around the compliance, UX, and workflow demands of each sector.",
      items: [
        {
          name: "Healthcare",
          description: "Patient booking apps, telehealth portals, and care coordination tools.",
          href: "/industries/healthcare",
        },
        {
          name: "E-commerce & Retail",
          description: "Mobile shopping apps, loyalty portals, and order management.",
          href: "/industries/retail-d2c",
        },
        {
          name: "Education",
          description: "Learning apps, student portals, and course progress dashboards.",
          href: "/industries/education",
        },
        {
          name: "Real Estate",
          description: "Property discovery apps, agent portals, and inspection checklists.",
          href: "/industries/real-estate",
        },
        {
          name: "Food & Restaurant",
          description: "Direct ordering apps, table reservations, and kitchen dispatch views.",
        },
        {
          name: "Finance",
          description: "Client portals, onboarding workflows, and financial tracking apps.",
          href: "/industries/fintech",
        },
        {
          name: "Travel & Hospitality",
          description: "Itinerary companions, booking portals, and guest service apps.",
        },
        {
          name: "Logistics & Delivery",
          description: "Driver companion apps, proof-of-delivery capture, and dispatch hubs.",
          href: "/industries/logistics",
        },
        {
          name: "Fitness & Wellness",
          description: "Class booking, coaching programs, and habit-tracking apps.",
        },
        {
          name: "Enterprise & Business Services",
          description: "Internal operational portals, field service apps, and approval tools.",
        },
      ],
    },
    process: {
      eyebrow: "Our App Development Process",
      title: "Eight structured phases from discovery to ongoing updates.",
      intro: "Iterative builds with testable staging releases throughout development.",
      steps: [
        {
          name: "Discovery & Planning",
          detail: "Clarify business objectives, user personas, and core MVP scope.",
        },
        {
          name: "Requirements Analysis",
          detail: "Document user flows, data models, API contracts, and platform targets.",
        },
        {
          name: "Wireframing & Prototyping",
          detail: "Validate screen flows and interactions before committing to visual design.",
        },
        {
          name: "UI/UX Design",
          detail: "Craft a cohesive design system across mobile and web viewports.",
        },
        {
          name: "Application Development",
          detail: "Build frontend, mobile clients, backend APIs, and database layers.",
        },
        {
          name: "QA & Testing",
          detail: "Test across real devices, edge cases, authentication, and payment flows.",
        },
        {
          name: "Deployment",
          detail: "Release to web cloud infrastructure, Apple App Store, and Google Play.",
        },
        {
          name: "Maintenance & Updates",
          detail: "Monitor crashes, update OS compatibility, and ship iterative features.",
        },
      ],
    },
    technologies: {
      eyebrow: "Technology & Development Stack",
      title: "Proven mobile, web, and cloud technologies.",
      intro: "Chosen for developer velocity, reliability, and long-term maintainability.",
      groups: [
        {
          category: "Mobile Apps",
          items: ["React Native", "Expo", "Flutter", "iOS & Android Tooling"],
        },
        { category: "Web & SaaS", items: ["Next.js", "React", "TypeScript", "Tailwind CSS"] },
        {
          category: "Backend, Data & Cloud",
          items: ["Node.js", "Python", "PostgreSQL", "Redis", "AWS", "Vercel"],
        },
      ],
    },
    integrations: {
      eyebrow: "Integrations & Infrastructure",
      title: "Built to connect cleanly with essential third-party services.",
      intro: "Reliable API integrations and cloud foundations built for production.",
      items: [
        {
          name: "Payment Systems",
          detail: "Stripe, Razorpay, and in-app purchase flows with webhook verification.",
        },
        {
          name: "Maps & Location APIs",
          detail: "Address autocomplete, routing, and live delivery/field tracking.",
        },
        {
          name: "CRM Systems",
          detail: "Sync user signups, trial activity, and support tickets with your CRM.",
        },
        {
          name: "Cloud Services",
          detail: "Managed object storage, queues, serverless workers, and CDNs.",
        },
        {
          name: "Third-Party APIs",
          detail: "SMS, WhatsApp, email delivery, and industry-specific partner APIs.",
        },
        {
          name: "Authentication Providers",
          detail: "OAuth, SSO, OTP verification, and secure session management.",
        },
      ],
      securityPillars: {
        eyebrow: "Security, Scalability & Maintenance",
        title: "Engineered for dependable day-to-day production use.",
        items: [
          {
            title: "Authentication & Access",
            detail: "Token-based auth, role-based permissions, and protected API routes.",
          },
          {
            title: "Data Protection",
            detail:
              "Encrypted transit, parameterized queries, and careful handling of sensitive fields.",
          },
          {
            title: "Performance & Scale",
            detail:
              "Indexed database queries, caching, and stateless API scaling as user volume grows.",
          },
          {
            title: "Ongoing Maintenance",
            detail:
              "Dependency updates, OS/store compliance updates, and proactive error monitoring.",
          },
        ],
      },
    },
    showcase: {
      eyebrow: "Our Applications & Case Studies",
      title: "Representative application architectures we build.",
      intro: "Demonstration concepts showing how web, mobile, and backend systems fit together.",
      concepts: [
        {
          badge: "Demonstration Concept",
          title: "Multi-Tenant SaaS Operations Platform",
          summary:
            "A Next.js and PostgreSQL web app with workspace isolation, role-based permissions, subscription billing, and automated reporting exports.",
          architecture: ["Next.js", "PostgreSQL", "RBAC", "Billing Webhooks"],
        },
        {
          badge: "Demonstration Concept",
          title: "Cross-Platform Service Booking Mobile App",
          summary:
            "A React Native iOS/Android app for scheduling appointments, receiving push reminders, and managing bookings alongside a web admin dashboard.",
          architecture: ["React Native", "Push Notifications", "Calendar API", "Admin Portal"],
        },
        {
          badge: "Demonstration Concept",
          title: "Field Dispatch & Delivery Companion",
          summary:
            "A mobile-first workflow app with offline-tolerant status updates, location check-ins, and live customer portal visibility.",
          architecture: ["Flutter / RN", "Maps API", "Real-Time Sync", "Customer Portal"],
        },
      ],
    },
    faqs: {
      title: "App Development questions",
      items: [
        {
          q: "Should we build a web app, a mobile app, or both?",
          a: "If users primarily work at a desk or need instant browser access without installing anything, start with a responsive web app. If they need push notifications, offline access, camera/GPS workflows, or daily mobile habits, add iOS and Android apps sharing the same backend.",
        },
        {
          q: "Do you build native iOS/Android or cross-platform apps?",
          a: "Most clients choose React Native or Flutter so one codebase delivers smooth performance on both iOS and Android, reducing build and maintenance overhead.",
        },
        {
          q: "How long does it take to launch an MVP application?",
          a: "Focused MVP web or mobile applications typically take 6 to 12 weeks depending on integrations, user roles, and app store review timelines.",
        },
        {
          q: "Can our app integrate with our existing ERP, CRM, or database?",
          a: "Yes. We build API middleware and sync jobs to connect new web or mobile apps directly with your existing internal systems.",
        },
        {
          q: "Who owns the source code and intellectual property?",
          a: "You do. All custom source code, repositories, and cloud accounts belong to your business.",
        },
        {
          q: "Do you handle App Store and Google Play submission?",
          a: "Yes. We prepare store builds, guide you through store account requirements, and support the review process.",
        },
        {
          q: "What happens after the app launches?",
          a: "We offer ongoing maintenance for bug fixes, iOS/Android OS updates, server monitoring, and iterative new feature releases.",
        },
      ],
    },
    related: ["ai-automation", "websites", "web-apps-saas"],
    finalCta: {
      headline: "Let's build your next application.",
      accent: "next application",
      text: "Share your product idea or operational workflow. We'll help scope the right web or mobile architecture.",
    },
  },
  "web-apps-saas": {
    slug: "web-apps-saas",
    name: "Web Apps & SaaS",
    metaTitle: "Web App & SaaS Development — Multi-Tenant Platforms, Portals and Dashboards",
    metaDescription:
      "Custom web applications and SaaS platforms: multi-tenant architecture, billing, role-based access, dashboards and internal tools, built by a senior team with code you own.",
    hero: { eyebrow: "Web Apps & SaaS", headline: "", accent: "", intro: "" },
    challenges: {
      eyebrow: "Where growing products get stuck",
      title: "The problems we usually walk into.",
      intro:
        "Most teams come to us when spreadsheets, a no-code prototype or an ageing codebase can no longer keep up with the business.",
      items: [
        {
          problem: "Outgrown spreadsheets and no-code tools",
          impact:
            "Data lives in five places, nobody trusts the numbers and every change needs a workaround.",
        },
        {
          problem: "An MVP that can't scale",
          impact:
            "The first version worked for ten customers but slows down, breaks or gets expensive at a hundred.",
        },
        {
          problem: "No clean way to onboard new customers",
          impact: "Each new client needs manual setup, custom data copies and separate logins.",
        },
        {
          problem: "Billing and plans handled by hand",
          impact: "Invoices, upgrades and trial expiries are tracked in email, so revenue leaks.",
        },
        {
          problem: "Access control as an afterthought",
          impact:
            "Everyone can see everything, which blocks enterprise deals and security reviews.",
        },
        {
          problem: "Slow releases and fragile deployments",
          impact: "Small fixes take weeks because there are no tests, no staging and no rollback.",
        },
      ],
    },
    capabilities: {
      eyebrow: "What we deliver",
      title: "Everything a serious web product needs.",
      intro:
        "From the first working version to a multi-tenant platform with billing, roles and reporting, one team designs, builds and runs it.",
      items: [
        {
          title: "SaaS platforms",
          description: "Multi-tenant products with plans, billing and onboarding.",
        },
        {
          title: "Customer portals",
          description: "Secure self-service for orders, documents and support.",
        },
        {
          title: "Internal tools",
          description: "Admin panels and dashboards that replace spreadsheets.",
        },
      ],
    },
    useCases: {
      eyebrow: "Real-world use cases",
      title: "Problem, solution and what changes.",
      intro: "Typical projects for growing businesses. Illustrative examples, not client results.",
      cases: [
        {
          title: "Spreadsheet to operations platform",
          problem:
            "Orders, stock and staff schedules are tracked in shared spreadsheets that break weekly.",
          solution:
            "A web app with one database, role-based screens for each team and live dashboards.",
          benefit:
            "One source of truth, fewer errors and managers who can see the business at a glance.",
        },
        {
          title: "Service business turned SaaS",
          problem: "A company runs its own software for itself and wants to sell it to others.",
          solution:
            "Multi-tenant architecture, self-serve signup, subscription billing and per-customer branding.",
          benefit: "A new recurring revenue line without rebuilding from scratch.",
        },
        {
          title: "B2B customer portal",
          problem:
            "Clients email for invoices, order status and documents, tying up the support team.",
          solution:
            "A secure portal with single sign-on, order tracking, document downloads and ticketing.",
          benefit:
            "Customers serve themselves and support handles exceptions, not routine questions.",
        },
        {
          title: "MVP rebuilt for scale",
          problem: "A prototype built quickly is slow, hard to change and costly to host.",
          solution:
            "A staged rebuild with typed APIs, tests, caching and a proper deployment pipeline.",
          benefit: "Faster pages, safer releases and room to grow without another rewrite.",
        },
      ],
    },
    industries: {
      eyebrow: "Industry applications",
      title: "Web platforms shaped around your industry.",
      intro: "We bring domain context, so the first version fits how your users actually work.",
      items: [
        {
          name: "Healthcare",
          description: "Patient portals, clinic operations and scheduling.",
          href: "/industries/healthcare",
        },
        {
          name: "Education",
          description: "Learning platforms, admissions and student portals.",
          href: "/industries/education",
        },
        {
          name: "Fintech",
          description: "Onboarding, lending workflows and reporting dashboards.",
          href: "/industries/fintech",
        },
        {
          name: "Logistics",
          description: "Dispatch, tracking and operations dashboards.",
          href: "/industries/logistics",
        },
        {
          name: "Real Estate",
          description: "Listing portals, CRMs and property management.",
          href: "/industries/real-estate",
        },
        {
          name: "Retail & D2C",
          description: "Order, inventory and loyalty platforms.",
          href: "/industries/retail-d2c",
        },
      ],
    },
    integrations: {
      eyebrow: "Integrations",
      title: "Connected to the tools you already run.",
      intro: "Your platform should share data with your business systems, not become another silo.",
      items: [
        {
          name: "Payments & billing",
          detail: "Stripe and Razorpay subscriptions, invoices and webhooks.",
        },
        { name: "CRM", detail: "HubSpot, Zoho and Salesforce sync for leads and accounts." },
        { name: "Accounting", detail: "Tally, Zoho Books and QuickBooks exports and sync." },
        { name: "Messaging", detail: "Email, SMS and WhatsApp notifications from real events." },
        { name: "Identity", detail: "Google, Microsoft and SAML single sign-on." },
        { name: "Analytics", detail: "Product analytics and audit logs you can query." },
      ],
      securityPillars: {
        eyebrow: "Security by default",
        title: "Built to pass a customer's security review.",
        items: [
          {
            title: "Tenant isolation",
            detail: "Each customer's data is separated at the database level.",
          },
          {
            title: "Role-based access",
            detail: "Fine-grained permissions with an audit trail of changes.",
          },
          {
            title: "Encryption",
            detail: "Data encrypted in transit and at rest, secrets kept server-side.",
          },
        ],
      },
    },
    showcase: {
      eyebrow: "Solution demonstrations",
      title: "Representative platforms we build.",
      intro: "Demonstration concepts showing how we structure web products. Not client projects.",
      concepts: [
        {
          badge: "Demonstration Concept",
          title: "Multi-tenant B2B SaaS",
          summary:
            "Organisation workspaces, invites, roles, subscription billing and per-tenant settings on one codebase.",
          architecture: ["Next.js", "Postgres", "Stripe", "RBAC"],
        },
        {
          badge: "Demonstration Concept",
          title: "Operations dashboard",
          summary:
            "Live KPIs, exception queues and drill-down tables replacing a set of shared spreadsheets.",
          architecture: ["React", "Node.js", "Charts", "Exports"],
        },
        {
          badge: "Demonstration Concept",
          title: "Customer self-service portal",
          summary:
            "Single sign-on, order tracking, documents and support tickets connected to the CRM.",
          architecture: ["SSO", "CRM Sync", "Webhooks", "Audit Log"],
        },
      ],
    },
    faqs: {
      title: "Web Apps & SaaS questions",
      items: [
        {
          q: "How long does a first working version take?",
          a: "A focused MVP usually takes 8 to 12 weeks. You see a working demo every week, starting in the first fortnight.",
        },
        {
          q: "Can you take over an existing codebase?",
          a: "Yes. We start with a short audit, fix the riskiest issues first and improve the code in stages rather than forcing a full rewrite.",
        },
        {
          q: "What does multi-tenant mean for us?",
          a: "One platform serves many customers, each with their own isolated data, users and settings. It keeps hosting costs low and makes onboarding new customers quick.",
        },
        {
          q: "Who owns the code and the data?",
          a: "You do. The code lives in your repository and the infrastructure in your cloud account from day one.",
        },
        {
          q: "Do you handle hosting and support after launch?",
          a: "Yes. We can run monitoring, backups, updates and new features on a monthly plan, or hand over cleanly to your team.",
        },
      ],
    },
    related: ["ui-ux-design", "ai-automation", "cloud-devops"],
    finalCta: {
      headline: "Let's build your platform.",
      accent: "platform",
      text: "Share what you need to build and we'll reply within one business day with questions, a rough plan and next steps.",
    },
  },
  "ui-ux-design": {
    slug: "ui-ux-design",
    name: "UI/UX Design",
    metaTitle: "UI/UX Design Services — Product Design, Research and Design Systems",
    metaDescription:
      "Product design for web and mobile: user research, UX flows, interface design, prototypes and design systems that developers can build from directly.",
    hero: { eyebrow: "UI/UX Design", headline: "", accent: "", intro: "" },
    challenges: {
      eyebrow: "Where products lose users",
      title: "Design problems that quietly cost you customers.",
      intro:
        "Most of what we fix isn't about colours. It's about people not understanding what to do next.",
      items: [
        {
          problem: "Users drop off before finishing",
          impact: "Sign-up, checkout or onboarding flows have too many steps and unclear choices.",
        },
        {
          problem: "Features nobody can find",
          impact:
            "Useful functionality is buried, so customers ask support or assume it doesn't exist.",
        },
        {
          problem: "Every screen looks a bit different",
          impact:
            "Buttons, spacing and wording drift, so the product feels unfinished and slows developers down.",
        },
        {
          problem: "Decisions based on opinions",
          impact:
            "The loudest voice wins because there's no research or testing to settle questions.",
        },
        {
          problem: "Designs developers can't build",
          impact: "Static mockups miss states, edge cases and mobile layouts, causing rework.",
        },
        {
          problem: "Not usable for everyone",
          impact:
            "Low contrast, tiny targets and keyboard traps shut out users and fail accessibility checks.",
        },
      ],
    },
    capabilities: {
      eyebrow: "What we deliver",
      title: "Design that holds up from research to release.",
      intro:
        "We design with real users and real constraints in mind, then stay close while it's built.",
      items: [
        { title: "Research & UX", description: "Interviews, flows and usability testing." },
        {
          title: "Interface design",
          description: "Screens for web and mobile, every state covered.",
        },
        { title: "Design systems", description: "Reusable components, tokens and guidelines." },
      ],
    },
    useCases: {
      eyebrow: "Real-world use cases",
      title: "Problem, solution and what changes.",
      intro: "Typical design projects. Illustrative examples, not client results.",
      cases: [
        {
          title: "Onboarding redesign",
          problem: "New users sign up but never reach the moment the product becomes useful.",
          solution:
            "Research to find the sticking points, then a shorter guided flow with sensible defaults.",
          benefit: "More users reach the first success, so fewer churn in week one.",
        },
        {
          title: "Dashboard simplification",
          problem: "A data-heavy admin screen shows everything at once and overwhelms staff.",
          solution:
            "Task-based layouts, clear hierarchy and progressive disclosure for advanced options.",
          benefit: "Common tasks take fewer clicks and new staff learn the tool faster.",
        },
        {
          title: "Design system for a growing team",
          problem: "Three squads build screens that look and behave differently.",
          solution: "A shared component library in Figma and code, with tokens and usage rules.",
          benefit:
            "Consistent UI and faster delivery, because teams stop rebuilding the same parts.",
        },
        {
          title: "Mobile checkout",
          problem: "Most traffic is on phones but the checkout was designed for desktop.",
          solution:
            "A mobile-first checkout with fewer fields, wallet payments and clear error messages.",
          benefit: "A smoother purchase path on the devices customers actually use.",
        },
      ],
    },
    industries: {
      eyebrow: "Industry applications",
      title: "Design shaped by how your users work.",
      intro:
        "Clinicians, students, drivers and shoppers have very different days. We design for theirs.",
      items: [
        {
          name: "Healthcare",
          description: "Calm, accessible patient and clinic interfaces.",
          href: "/industries/healthcare",
        },
        {
          name: "Education",
          description: "Learning experiences for students and parents.",
          href: "/industries/education",
        },
        {
          name: "Fintech",
          description: "Clear, trustworthy onboarding and money flows.",
          href: "/industries/fintech",
        },
        {
          name: "Retail & D2C",
          description: "Product discovery and mobile checkout.",
          href: "/industries/retail-d2c",
        },
        {
          name: "Logistics",
          description: "Fast, glanceable screens for field teams.",
          href: "/industries/logistics",
        },
        {
          name: "Legal Services",
          description: "Structured portals for documents and matters.",
          href: "/industries/legal-services",
        },
      ],
    },
    integrations: {
      eyebrow: "Hand-off & tools",
      title: "Designs your developers can build from directly.",
      intro:
        "We work in the tools your team already uses and hand over everything needed to build.",
      items: [
        { name: "Figma", detail: "Organised files, components, variants and auto layout." },
        { name: "Prototypes", detail: "Clickable flows for testing and stakeholder review." },
        { name: "Design tokens", detail: "Colours, type and spacing exported for code." },
        { name: "Specs & states", detail: "Empty, loading, error and edge cases documented." },
        { name: "Storybook", detail: "Components mirrored in code when we build too." },
        { name: "Analytics", detail: "Event plans so you can measure design changes." },
      ],
      securityPillars: {
        eyebrow: "Accessible by default",
        title: "Usable by everyone, checked before hand-off.",
        items: [
          { title: "Contrast", detail: "Text and controls meet WCAG AA contrast." },
          {
            title: "Keyboard & screen readers",
            detail: "Focus order, labels and landmarks planned in design.",
          },
          { title: "Touch targets", detail: "Comfortable tap sizes and spacing on phones." },
        ],
      },
    },
    showcase: {
      eyebrow: "Solution demonstrations",
      title: "Representative design work we deliver.",
      intro:
        "Demonstration concepts showing how we structure design projects. Not client projects.",
      concepts: [
        {
          badge: "Demonstration Concept",
          title: "SaaS onboarding & activation flow",
          summary:
            "Research-led sign-up and guided setup with progress, defaults and in-context help.",
          architecture: ["User Research", "UX Flows", "Prototype", "Usability Tests"],
        },
        {
          badge: "Demonstration Concept",
          title: "Component-based design system",
          summary:
            "Tokens, components and guidelines shared between Figma and a coded component library.",
          architecture: ["Figma", "Tokens", "Components", "Storybook"],
        },
        {
          badge: "Demonstration Concept",
          title: "Mobile-first commerce experience",
          summary: "Product discovery, filters and a short checkout designed for one-handed use.",
          architecture: ["Mobile UX", "Checkout", "Accessibility", "Prototype"],
        },
      ],
    },
    faqs: {
      title: "UI/UX Design questions",
      items: [
        {
          q: "Can we hire you for design only?",
          a: "Yes. Many clients start with design and build in-house, or bring us in for development later. We hand off developer-ready Figma files and specs.",
        },
        {
          q: "Do you do user research?",
          a: "Yes: interviews, usability tests and analytics reviews. Even a few days of research usually changes what gets built first.",
        },
        {
          q: "Can you improve an existing product rather than redesign it all?",
          a: "Yes. We usually start with an audit of the key journeys and fix the highest-impact problems first, in small releases.",
        },
        {
          q: "What do we receive at the end?",
          a: "Organised Figma files, clickable prototypes, a component library or design system, and documented states and specs for developers.",
        },
        {
          q: "Will the designs be accessible?",
          a: "Yes. We design for WCAG AA contrast, keyboard use, screen readers and comfortable touch targets from the start.",
        },
      ],
    },
    related: ["web-apps-saas", "mobile-apps", "websites"],
    finalCta: {
      headline: "Let's make it simple to use.",
      accent: "simple",
      text: "Tell us what your users struggle with and we'll reply within one business day with questions and a suggested starting point.",
    },
  },
  "cloud-devops": {
    slug: "cloud-devops",
    name: "Cloud, DevOps & Support",
    metaTitle: "Cloud, DevOps & Support — Hosting, CI/CD, Monitoring and Maintenance",
    metaDescription:
      "Cloud infrastructure on AWS, Google Cloud and Vercel, CI/CD pipelines, monitoring, backups, security updates and ongoing support for live products.",
    hero: { eyebrow: "Cloud, DevOps & Support", headline: "", accent: "", intro: "" },
    challenges: {
      eyebrow: "Where live products struggle",
      title: "Operational problems that keep founders up at night.",
      intro: "Most of these only show up after launch, usually at the worst possible moment.",
      items: [
        {
          problem: "Deployments are scary",
          impact: "Releases are manual, done late at night and occasionally take the site down.",
        },
        {
          problem: "You find out about outages from customers",
          impact:
            "There's no monitoring or alerting, so problems run for hours before anyone notices.",
        },
        {
          problem: "Cloud bills keep climbing",
          impact:
            "Oversized servers and forgotten resources cost more each month with no clear owner.",
        },
        {
          problem: "Backups nobody has tested",
          impact: "Data might be backed up, but no one knows if it can actually be restored.",
        },
        {
          problem: "Security updates fall behind",
          impact:
            "Outdated dependencies and open access create real risk and fail customer reviews.",
        },
        {
          problem: "Only one person knows the setup",
          impact:
            "Infrastructure lives in someone's head, so holidays and departures become emergencies.",
        },
      ],
    },
    capabilities: {
      eyebrow: "What we deliver",
      title: "Infrastructure and support that stay out of your way.",
      intro:
        "We set things up properly once, automate the routine work and keep watching after launch.",
      items: [
        { title: "Cloud setup", description: "Secure, documented infrastructure as code." },
        { title: "CI/CD", description: "Automated tests and safe, repeatable releases." },
        { title: "Support", description: "Monitoring, updates and fixes on a monthly plan." },
      ],
    },
    useCases: {
      eyebrow: "Real-world use cases",
      title: "Problem, solution and what changes.",
      intro: "Typical infrastructure and support work. Illustrative examples, not client results.",
      cases: [
        {
          title: "From manual to automated releases",
          problem: "A developer copies files to a server by hand and hopes nothing breaks.",
          solution:
            "A pipeline that runs tests, deploys to staging, then production, with one-click rollback.",
          benefit: "Releases become routine, frequent and reversible.",
        },
        {
          title: "Monitoring and on-call basics",
          problem: "Outages are reported by customers on WhatsApp.",
          solution:
            "Uptime checks, error tracking, dashboards and alerts routed to the right people.",
          benefit: "Problems are spotted and fixed before most users notice.",
        },
        {
          title: "Cloud cost clean-up",
          problem: "The monthly cloud bill has doubled without more customers.",
          solution: "Right-sizing, autoscaling, storage lifecycle rules and budget alerts.",
          benefit: "Lower, predictable costs with a clear view of what each part costs.",
        },
        {
          title: "Migration to managed cloud",
          problem: "An app runs on one ageing server that nobody wants to touch.",
          solution: "A staged move to managed services with backups, staging and documentation.",
          benefit: "Better reliability and a setup any engineer can understand.",
        },
      ],
    },
    industries: {
      eyebrow: "Industry applications",
      title: "Reliability matched to what's at stake.",
      intro:
        "A clinic booking system and a busy online store have different risks. We plan for yours.",
      items: [
        {
          name: "Healthcare",
          description: "Audit logs, backups and access control.",
          href: "/industries/healthcare",
        },
        {
          name: "Fintech",
          description: "Secure environments and change tracking.",
          href: "/industries/fintech",
        },
        {
          name: "Retail & D2C",
          description: "Scaling for sales and seasonal peaks.",
          href: "/industries/retail-d2c",
        },
        {
          name: "Logistics",
          description: "Always-on tracking and dispatch systems.",
          href: "/industries/logistics",
        },
        {
          name: "Education",
          description: "Handling exam and admission-day traffic.",
          href: "/industries/education",
        },
        {
          name: "Hospitality",
          description: "Booking systems that stay up at peak times.",
          href: "/industries/hospitality",
        },
      ],
    },
    integrations: {
      eyebrow: "Platforms & tools",
      title: "Built on proven cloud platforms.",
      intro: "We choose the simplest setup that meets your needs and keep it in your own accounts.",
      items: [
        { name: "AWS & Google Cloud", detail: "Managed databases, storage, queues and compute." },
        { name: "Vercel", detail: "Fast hosting and previews for web front ends." },
        { name: "Docker", detail: "Consistent environments from laptop to production." },
        { name: "GitHub Actions", detail: "Automated tests, builds and deployments." },
        { name: "Terraform", detail: "Infrastructure as code, reviewed like any other change." },
        { name: "Monitoring", detail: "Uptime checks, error tracking, logs and alerts." },
      ],
      securityPillars: {
        eyebrow: "Secure by default",
        title: "The basics done properly from day one.",
        items: [
          {
            title: "Least-privilege access",
            detail: "People and services get only the access they need.",
          },
          {
            title: "Secrets management",
            detail: "Keys and passwords kept out of code and rotated.",
          },
          { title: "Tested backups", detail: "Automatic backups with restores checked regularly." },
        ],
      },
    },
    showcase: {
      eyebrow: "Solution demonstrations",
      title: "Representative setups we build.",
      intro: "Demonstration concepts showing how we structure infrastructure. Not client projects.",
      concepts: [
        {
          badge: "Demonstration Concept",
          title: "CI/CD with staging and rollback",
          summary:
            "Every change is tested, previewed on staging and released to production with a one-click rollback.",
          architecture: ["GitHub Actions", "Docker", "Staging", "Rollback"],
        },
        {
          badge: "Demonstration Concept",
          title: "Observability baseline",
          summary:
            "Uptime checks, error tracking, structured logs and alerts with a simple incident routine.",
          architecture: ["Uptime", "Error Tracking", "Logs", "Alerts"],
        },
        {
          badge: "Demonstration Concept",
          title: "Cost-aware cloud foundation",
          summary:
            "Infrastructure as code with right-sized services, autoscaling and monthly budget alerts.",
          architecture: ["Terraform", "AWS / GCP", "Autoscaling", "Budgets"],
        },
      ],
    },
    faqs: {
      title: "Cloud, DevOps & Support questions",
      items: [
        {
          q: "Can you support an app you didn't build?",
          a: "Yes. We start with a short audit of the code and infrastructure, fix the riskiest issues first, then take over day-to-day support.",
        },
        {
          q: "Which cloud do you recommend?",
          a: "The simplest one that fits. Many products run well on Vercel plus a managed database; larger systems usually suit AWS or Google Cloud.",
        },
        {
          q: "Who owns the cloud accounts?",
          a: "You do. Everything runs in your own accounts, and we document the setup so any engineer can understand it.",
        },
        {
          q: "What does ongoing support include?",
          a: "Monitoring, security updates, backups and fixes, plus a set number of hours each month for improvements.",
        },
        {
          q: "Can you reduce our cloud bill?",
          a: "Usually. We review what's running, right-size it, remove unused resources and add budget alerts so costs stay predictable.",
        },
      ],
    },
    related: ["web-apps-saas", "ai-automation", "websites"],
    finalCta: {
      headline: "Let's make releases boring.",
      accent: "boring",
      text: "Tell us about your current setup and we'll reply within one business day with questions and the first things we'd fix.",
    },
  },
}
