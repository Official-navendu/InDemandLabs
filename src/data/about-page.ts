import type { ServiceSlug } from "./services"

export const aboutHeroData = {
  eyebrow: "About InDemandLabs",
  headline: "Building Intelligent Solutions for a Smarter Future",
  accent: "Intelligent Solutions",
  description:
    "We are an AI-first technology company helping businesses transform operations, embrace innovation and achieve sustainable growth through intelligent automation and modern digital solutions.",
} as const

export const aboutIntroData = {
  eyebrow: "About InDemandLabs",
  tagline: "Building Intelligence. Creating Impact.",
  title: "Combining artificial intelligence, software engineering, and digital growth.",
  paragraphs: [
    "InDemandLabs is an AI-first technology partner focused on turning complex operational bottlenecks into reliable, connected digital systems.",
    "By uniting intelligent automation, custom web and mobile software engineering, and performance-driven digital growth strategies under one roof, we help businesses streamline daily operations and deliver stronger customer experiences.",
  ],
} as const

export const whoWeAreData = {
  eyebrow: "Who We Are",
  title: "Technology engineering grounded in practical business thinking.",
  pillars: [
    {
      title: "Who We Are",
      detail:
        "A dedicated team of engineers, designers, and automation specialists building modern digital systems for ambitious organizations.",
    },
    {
      title: "Problems We Solve",
      detail:
        "Manual coordination, disconnected business tools, slow customer response times, and outdated web or mobile experiences.",
    },
    {
      title: "Technology + Business Thinking",
      detail:
        "We never recommend tools for their own sake — every architecture decision starts with operational clarity and user experience.",
    },
    {
      title: "Who We Help",
      detail:
        "Startups launching core digital products, growing businesses automating workflows, and established organizations modernizing legacy operations.",
    },
  ],
} as const

export const ourStoryData = {
  eyebrow: "Our Story",
  title: "Built around a clear observation: businesses need connected execution, not fragmented vendors.",
  paragraphs: [
    "InDemandLabs was founded on a straightforward motivation — too many businesses struggle with disconnected agencies, isolated software tools, and automation promises that never reach production.",
    "We set out to bring AI engineering, full-stack web and application development, and measurable digital growth together so organizations have one accountable partner from strategy through ongoing optimization.",
    "Our focus remains simple: understand the real operational problem first, engineer clean and maintainable systems, and support our clients as their technology needs evolve.",
  ],
} as const

export const missionVisionData = {
  mission: {
    eyebrow: "Our Mission",
    text: "Help businesses adopt intelligent technology and practical digital solutions that improve operations and create meaningful impact.",
  },
  vision: {
    eyebrow: "Our Vision",
    text: "Build a future where businesses can use intelligent technology to innovate, operate efficiently and grow sustainably.",
  },
} as const

export const coreBeliefsData = [
  {
    key: "innovation",
    title: "Innovation",
    description:
      "Applying practical AI and modern engineering to solve real operational problems rather than chasing passing trends.",
  },
  {
    key: "transparency",
    title: "Transparency",
    description:
      "Clear scoping, honest technical trade-offs, and direct communication at every stage of delivery.",
  },
  {
    key: "quality",
    title: "Quality",
    description:
      "Clean code, accessible interfaces, thorough testing, and maintainable architectures built to last.",
  },
  {
    key: "collaboration",
    title: "Collaboration",
    description:
      "Working closely alongside your internal stakeholders so every solution fits how your team actually operates.",
  },
] as const

export const whatWeDoServices: readonly {
  slug: ServiceSlug
  title: string
  href: string
  description: string
  flagship?: boolean
}[] = [
  {
    slug: "ai-automation",
    title: "AI & Intelligent Automation",
    href: "/services/ai-automation",
    flagship: true,
    description:
      "Our flagship capability: custom AI agents, conversational assistants, voice workflows, and end-to-end business process automation connected to your existing tools.",
  },
  {
    slug: "websites",
    title: "Website Development",
    href: "/services/websites",
    description:
      "High-performance business websites, CMS platforms, and e-commerce storefronts engineered for speed, credibility, and conversion.",
  },
  {
    slug: "mobile-apps",
    title: "App Development",
    href: "/services/mobile-apps",
    description:
      "Custom web applications, SaaS platforms, and iOS/Android mobile apps tailored to your operational and customer workflows.",
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing & Growth",
    href: "/services/digital-marketing",
    description:
      "Complete digital growth combining technical SEO, AI search visibility (AEO/GEO), performance advertising, and conversion optimization.",
  },
]

export const techApproachPoints = [
  {
    title: "Requirements Before Tools",
    detail: "We map business goals, constraints, and user workflows thoroughly before selecting frameworks or models.",
  },
  {
    title: "Practical AI & Automation",
    detail: "We identify high-leverage automation opportunities with clear human oversight and measurable operational value.",
  },
  {
    title: "Scalable, Maintainable Code",
    detail: "Modular architectures and clean documentation so systems remain easy to extend as your business grows.",
  },
  {
    title: "Connected Existing Systems",
    detail: "API-first integrations that link your CRM, databases, calendars, and messaging channels instead of creating new silos.",
  },
  {
    title: "Usability, Security & Speed",
    detail: "Every interface is built for fast responsiveness, clear accessibility, and disciplined data handling.",
  },
] as const

export const whyChoosePoints = [
  {
    title: "AI-First Thinking",
    detail: "We evaluate how intelligent automation can simplify workflows from the ground up.",
  },
  {
    title: "Business-Focused Solutions",
    detail: "Engineering decisions are guided by operational outcomes rather than technical novelty.",
  },
  {
    title: "Modern Technology Stack",
    detail: "Proven, well-supported frameworks across web, mobile, cloud, and AI orchestration.",
  },
  {
    title: "Custom-Built Solutions",
    detail: "Software tailored to your exact processes instead of forcing rigid workarounds.",
  },
  {
    title: "Transparent Communication",
    detail: "Clear milestones, regular progress visibility, and direct access to the team building your product.",
  },
  {
    title: "Long-Term Improvement Mindset",
    detail: "Ongoing iteration, monitoring, and support after launch so your systems keep improving.",
  },
] as const

export const workProcessSteps = [
  { name: "Discover", detail: "Understand your business objectives, operational bottlenecks, and user needs." },
  { name: "Strategize", detail: "Define scope, technical architecture, automation opportunities, and delivery phases." },
  { name: "Design", detail: "Create intuitive wireframes, visual systems, and responsive user journeys." },
  { name: "Develop", detail: "Engineer frontend, mobile, backend, and AI workflow components cleanly." },
  { name: "Integrate & Test", detail: "Connect third-party APIs, CRMs, and databases with thorough QA and edge-case checks." },
  { name: "Deploy", detail: "Launch smoothly into production with monitoring, access controls, and analytics." },
  { name: "Support & Optimize", detail: "Maintain reliability, refine workflows, and scale capabilities over time." },
] as const

export const techEcosystemGroups = [
  {
    category: "Artificial Intelligence & Automation",
    items: ["OpenAI & Claude APIs", "LangGraph", "RAG & Vector Search", "Voice AI", "n8n Workflows"],
  },
  {
    category: "Frontend & Backend Development",
    items: ["Next.js", "React", "TypeScript", "Node.js", "Python (FastAPI)", "WordPress & Shopify"],
  },
  {
    category: "Mobile Application Development",
    items: ["React Native", "Expo", "Flutter", "iOS & Android Tooling"],
  },
  {
    category: "Cloud & Infrastructure",
    items: ["AWS", "Vercel", "Docker", "CI/CD Pipelines", "Edge Caching"],
  },
  {
    category: "Databases & APIs",
    items: ["PostgreSQL", "pgvector", "Redis", "REST & GraphQL APIs", "Webhooks"],
  },
  {
    category: "Digital Marketing & Analytics",
    items: ["Technical SEO", "AEO & GEO", "Google Analytics 4", "Google Tag Manager", "Google & Meta Ads"],
  },
] as const

export const globalMarkets = [
  {
    country: "United States",
    detail: "Collaborating with startups and growing enterprises across US time zones on AI automation, SaaS, and digital growth.",
  },
  {
    country: "United Kingdom",
    detail: "Supporting UK businesses with custom web platforms, mobile applications, and workflow automation.",
  },
  {
    country: "Canada",
    detail: "Partnering with Canadian teams on full-stack product engineering and AI-assisted customer operations.",
  },
  {
    country: "India",
    detail: "Our engineering hub supporting domestic and global organizations with dedicated product and automation delivery.",
  },
] as const

export const commitmentPoints = [
  { title: "Quality Delivery", detail: "Consistent engineering standards, code reviews, and responsive QA across devices." },
  { title: "Clear Communication", detail: "Predictable updates, documented decisions, and transparent expectations." },
  { title: "Responsible Technology", detail: "Practical AI with clear human oversight and honest capability boundaries." },
  { title: "Data Security Considerations", detail: "Role-based access, encrypted transport, and disciplined credential handling." },
  { title: "Scalable Solutions", detail: "Clean architectures ready to handle growing traffic, users, and workflows." },
  { title: "Ongoing Support", detail: "Post-launch maintenance, monitoring, and continuous operational refinement." },
] as const

export const aboutFaqs = [
  {
    q: "What is InDemandLabs?",
    a: "InDemandLabs is an AI-first technology and software engineering company helping businesses automate workflows, build custom web and mobile applications, and drive measurable digital growth.",
  },
  {
    q: "What services does InDemandLabs provide?",
    a: "Our four core service divisions are AI & Intelligent Automation, Website Development, App Development (web and mobile), and Digital Marketing & Growth (SEO, AEO/GEO, paid acquisition, and CRO).",
  },
  {
    q: "Does InDemandLabs work with international clients?",
    a: "Yes. We collaborate remotely with businesses across the United States, United Kingdom, Canada, and India with overlapping communication windows and structured delivery milestones.",
  },
  {
    q: "Can you build custom AI agents and automation?",
    a: "Yes. AI & Intelligent Automation is our flagship service — we build custom AI agents, grounded knowledge assistants, voice workflows, and CRM/WhatsApp/email process automation.",
  },
  {
    q: "Do you work with startups and small businesses?",
    a: "Yes. We work with startups launching their first digital products, growing businesses streamlining manual operations, and established organizations modernizing existing platforms.",
  },
  {
    q: "How does the project engagement process work?",
    a: "Every engagement follows a clear seven-step path: Discover, Strategize, Design, Develop, Integrate & Test, Deploy, and Support & Optimize.",
  },
  {
    q: "How can I discuss my project?",
    a: "You can book a consultation or submit your project details through our Contact page, and we will follow up to schedule a discovery conversation.",
  },
] as const
