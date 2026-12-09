import type { IndustrySlug } from "./industries"
import type { ServiceSlug } from "./services"

export type IndustryDetail = {
  metaTitle: string
  metaDescription: string
  headline: string
  intro: string
  challenges: { title: string; detail: string }[]
  solutions: { title: string; detail: string }[]
  compliance: string[]
  services: ServiceSlug[]
  faqs: { q: string; a: string }[]
}

export const industryDetails: Record<IndustrySlug, IndustryDetail> = {
  "retail-d2c": {
    metaTitle: "Retail & D2C Software Development",
    metaDescription:
      "E-commerce, D2C and retail software development: headless storefronts, loyalty apps, inventory and order automation, and AI-powered personalisation.",
    headline: "Commerce software for brands that sell direct.",
    intro:
      "We help retail and D2C brands own the customer experience — fast storefronts, apps that drive repeat purchase and back-office automation that keeps orders moving.",
    challenges: [
      {
        title: "Slow storefronts",
        detail: "Every second of load time costs conversions, especially on mobile.",
      },
      {
        title: "Disconnected systems",
        detail: "Store, inventory, logistics and CRM that don't talk to each other.",
      },
      {
        title: "Rising acquisition costs",
        detail: "You need retention and repeat purchase, not just more ads.",
      },
    ],
    solutions: [
      {
        title: "Headless storefronts",
        detail: "Shopify or custom commerce with a Next.js front-end scoring 95+ on mobile.",
      },
      {
        title: "Loyalty & mobile apps",
        detail: "Rewards, subscriptions and push notifications that bring customers back.",
      },
      {
        title: "Order & inventory automation",
        detail: "Sync stock, route orders and integrate shipping partners automatically.",
      },
      {
        title: "AI personalisation",
        detail: "Product recommendations, search and support assistants trained on your catalogue.",
      },
    ],
    compliance: [
      "PCI-DSS via certified payment gateways",
      "GST-ready invoicing",
      "Consent-based marketing (DPDP Act, GDPR)",
    ],
    services: ["websites", "mobile-apps", "ai-automation"],
    faqs: [
      {
        q: "Shopify or a custom store?",
        a: "Shopify is the right call for most brands. We go custom or headless when you need unique checkout logic, multiple markets or performance Shopify themes can't reach.",
      },
      {
        q: "Do you integrate Indian payment and shipping providers?",
        a: "Yes — Razorpay, Cashfree, PayU, Shiprocket, Delhivery and others, alongside Stripe and international carriers.",
      },
    ],
  },
  healthcare: {
    metaTitle: "Healthcare Software Development",
    metaDescription:
      "Healthcare software development: patient apps, telehealth, appointment and clinic management systems built with privacy, security and compliance in mind.",
    headline: "Healthcare software that patients and clinicians trust.",
    intro:
      "We build patient-facing apps and clinic tools that are simple to use, secure by default and designed around real clinical workflows.",
    challenges: [
      {
        title: "Sensitive data",
        detail: "Health records demand strict access control, encryption and audit trails.",
      },
      {
        title: "Busy users",
        detail: "Clinicians have seconds, not minutes — software must stay out of the way.",
      },
      {
        title: "Legacy systems",
        detail: "New tools must integrate with existing EMR, lab and billing systems.",
      },
    ],
    solutions: [
      {
        title: "Patient apps",
        detail: "Booking, reminders, records and payments in one accessible app.",
      },
      {
        title: "Telehealth",
        detail: "Secure video consultations, e-prescriptions and follow-ups.",
      },
      {
        title: "Clinic operations",
        detail: "Scheduling, billing, inventory and reporting for clinics and labs.",
      },
      {
        title: "AI assistance",
        detail: "Note summarisation and document processing with human review.",
      },
    ],
    compliance: [
      "HIPAA-aligned architecture",
      "India's ABDM and DPDP Act",
      "Encryption, audit logs and role-based access",
    ],
    services: ["mobile-apps", "web-apps-saas", "ai-automation"],
    faqs: [
      {
        q: "Can you build HIPAA-compliant software?",
        a: "We build HIPAA-aligned systems — encryption, access controls, audit logging and BAAs with cloud providers. Formal compliance is an organisational process we support with documentation.",
      },
      {
        q: "Do you integrate with ABDM?",
        a: "Yes, we can integrate with India's Ayushman Bharat Digital Mission APIs for health IDs and record sharing.",
      },
    ],
  },
  education: {
    metaTitle: "EdTech & Education Software Development",
    metaDescription:
      "EdTech software development: learning platforms, LMS, student apps, admissions portals and AI tutoring tools for schools, universities and education businesses.",
    headline: "Learning platforms that students actually use.",
    intro:
      "From course platforms to admissions portals, we build education products that engage learners, save educators time and scale to exam-season traffic.",
    challenges: [
      {
        title: "Engagement",
        detail: "Completion rates fall when learning tools feel like chores.",
      },
      {
        title: "Peak loads",
        detail: "Results days and live classes create sudden traffic spikes.",
      },
      { title: "Admin overhead", detail: "Admissions, fees and reporting eat into teaching time." },
    ],
    solutions: [
      {
        title: "Learning platforms & LMS",
        detail: "Courses, video, quizzes, progress tracking and certificates.",
      },
      {
        title: "Student & parent apps",
        detail: "Timetables, homework, attendance and notifications.",
      },
      {
        title: "Admissions & fees",
        detail: "Online applications, document checks and fee payments.",
      },
      {
        title: "AI tutoring",
        detail: "Practice questions, feedback and doubt-solving assistants.",
      },
    ],
    compliance: [
      "Child data protection (DPDP Act, COPPA)",
      "WCAG 2.1 AA accessibility",
      "Scalable live-class infrastructure",
    ],
    services: ["web-apps-saas", "mobile-apps", "ai-automation"],
    faqs: [
      {
        q: "Should we build our own LMS or use an existing one?",
        a: "If your teaching model is standard, an existing LMS is often enough. A custom platform makes sense when learning experience is your product or you need deep integrations.",
      },
      {
        q: "Can the platform handle live classes?",
        a: "Yes, using proven video infrastructure with recording, chat and attendance, designed to scale for peak sessions.",
      },
    ],
  },
  "real-estate": {
    metaTitle: "Real Estate & PropTech Software Development",
    metaDescription:
      "Real estate software development: property listing portals, CRMs, property management systems and virtual tour experiences for developers, brokers and PropTech startups.",
    headline: "PropTech that moves leads to closings.",
    intro:
      "We build listing portals, CRMs and property management tools that help developers, brokers and landlords capture demand and manage it efficiently.",
    challenges: [
      {
        title: "Lead leakage",
        detail: "Enquiries from portals, ads and WhatsApp get lost or followed up late.",
      },
      {
        title: "Manual operations",
        detail: "Rent, maintenance and documents managed in spreadsheets.",
      },
      { title: "Discovery", detail: "Buyers expect rich search, maps and virtual tours." },
    ],
    solutions: [
      {
        title: "Listing portals",
        detail: "Fast, SEO-friendly property search with maps and filters.",
      },
      {
        title: "Real estate CRM",
        detail: "Lead capture from every channel, follow-up automation and pipelines.",
      },
      {
        title: "Property management",
        detail: "Tenants, rent collection, maintenance requests and reporting.",
      },
      {
        title: "AI lead qualification",
        detail: "Assistants that answer enquiries and book site visits 24/7.",
      },
    ],
    compliance: [
      "RERA project information display",
      "Secure document storage",
      "Consent-based communication",
    ],
    services: ["web-apps-saas", "websites", "ai-automation"],
    faqs: [
      {
        q: "Can you integrate WhatsApp for lead follow-up?",
        a: "Yes, through the WhatsApp Business Platform — automated replies, reminders and handoff to your sales team.",
      },
      {
        q: "Do you build for international property markets?",
        a: "Yes. We support multi-currency, multi-language listings and region-specific integrations.",
      },
    ],
  },
  fintech: {
    metaTitle: "Fintech Software Development Company",
    metaDescription:
      "Fintech software development: lending platforms, payments, KYC onboarding, wealth dashboards and secure financial APIs built for compliance and scale.",
    headline: "Fintech products built for trust and compliance.",
    intro:
      "We build lending, payments and wealth products with the security, auditability and reliability financial services demand — without slowing down your roadmap.",
    challenges: [
      {
        title: "Regulation",
        detail: "KYC, data localisation and audit requirements shape every feature.",
      },
      { title: "Security", detail: "Financial data is a prime target and breaches destroy trust." },
      { title: "Onboarding drop-off", detail: "Every extra step in sign-up loses customers." },
    ],
    solutions: [
      {
        title: "Digital onboarding & KYC",
        detail: "Video KYC, document verification and e-sign flows.",
      },
      {
        title: "Lending platforms",
        detail: "Loan origination, underwriting workflows and collections.",
      },
      { title: "Payments", detail: "UPI, cards and payouts with reconciliation and reporting." },
      {
        title: "Dashboards & analytics",
        detail: "Portfolio, risk and customer insights in real time.",
      },
    ],
    compliance: [
      "RBI data localisation guidelines",
      "PCI-DSS aligned architecture",
      "Audit trails, encryption and SOC 2-ready practices",
    ],
    services: ["web-apps-saas", "mobile-apps", "cloud-devops"],
    faqs: [
      {
        q: "Do you have experience with Indian fintech integrations?",
        a: "Yes — UPI and payment gateways, Account Aggregator, CKYC, DigiLocker, e-sign and credit bureau APIs, alongside international providers like Stripe and Plaid.",
      },
      {
        q: "How do you approach security?",
        a: "Threat modelling during design, least-privilege access, encryption in transit and at rest, dependency scanning and penetration testing before launch.",
      },
    ],
  },
  logistics: {
    metaTitle: "Logistics & Supply Chain Software Development",
    metaDescription:
      "Logistics software development: fleet tracking, dispatch, warehouse management, driver apps and supply-chain dashboards that cut costs and delays.",
    headline: "Logistics software that keeps things moving.",
    intro:
      "We build tracking, dispatch and warehouse tools that give operations teams real-time visibility and remove the manual coordination that slows deliveries.",
    challenges: [
      { title: "Visibility", detail: "No single view of where shipments, vehicles and stock are." },
      {
        title: "Manual dispatch",
        detail: "Routes and assignments planned on phone calls and spreadsheets.",
      },
      {
        title: "Field connectivity",
        detail: "Drivers and warehouse staff work with patchy networks.",
      },
    ],
    solutions: [
      {
        title: "Fleet tracking",
        detail: "Live GPS tracking, geofencing and ETA updates for customers.",
      },
      { title: "Dispatch & routing", detail: "Automated assignment and route optimisation." },
      {
        title: "Driver & warehouse apps",
        detail: "Offline-first apps for proof of delivery, scanning and tasks.",
      },
      { title: "Operations dashboards", detail: "SLAs, exceptions and costs in one place." },
    ],
    compliance: [
      "E-way bill and GST integrations",
      "Location data privacy",
      "Offline-first reliability",
    ],
    services: ["web-apps-saas", "mobile-apps", "ai-automation"],
    faqs: [
      {
        q: "Can driver apps work offline?",
        a: "Yes. We build offline-first apps that queue scans, photos and signatures and sync when connectivity returns.",
      },
      {
        q: "Can you integrate with our existing ERP or WMS?",
        a: "Yes, via APIs, file exchange or middleware — we've designed integrations for common ERPs and custom systems.",
      },
    ],
  },
  hospitality: {
    metaTitle: "Hospitality & Travel Software Development",
    metaDescription:
      "Hospitality software development: booking engines, guest experience apps, restaurant ordering and property operations tools for hotels, restaurants and travel brands.",
    headline: "Hospitality tech that guests notice — for the right reasons.",
    intro:
      "We build booking engines, guest apps and ordering systems that increase direct revenue and make every stay or meal smoother for guests and staff.",
    challenges: [
      {
        title: "OTA commissions",
        detail: "Third-party booking sites take a large share of revenue.",
      },
      {
        title: "Guest expectations",
        detail: "Guests expect mobile check-in, digital menus and instant answers.",
      },
      {
        title: "Fragmented operations",
        detail: "PMS, POS and channel managers that don't connect.",
      },
    ],
    solutions: [
      {
        title: "Direct booking engines",
        detail: "Fast, mobile-first booking with secure payments.",
      },
      {
        title: "Guest experience apps",
        detail: "Mobile check-in, digital keys, requests and upsells.",
      },
      { title: "F&B ordering", detail: "QR menus, table ordering and kitchen display systems." },
      {
        title: "AI concierge",
        detail: "24/7 multilingual assistants for bookings and guest questions.",
      },
    ],
    compliance: [
      "PCI-DSS via certified gateways",
      "Guest data privacy (DPDP Act, GDPR)",
      "PMS and channel manager integrations",
    ],
    services: ["websites", "mobile-apps", "ai-automation"],
    faqs: [
      {
        q: "Can you integrate with our PMS?",
        a: "Yes, with most modern property management systems and channel managers that offer APIs.",
      },
      {
        q: "Do you build for multi-property groups?",
        a: "Yes — multi-property booking, centralised reporting and brand-consistent experiences across locations.",
      },
    ],
  },
  "legal-services": {
    metaTitle: "Legal Services Software & AI Workflow Development",
    metaDescription:
      "Legal case management software, legal CRMs, document intelligence workflows and client portals for law firms and legal operations.",
    headline: "Modernizing legal operations through intelligent technology.",
    intro:
      "We help law firms and legal teams streamline case intake, document organization, and client communication with structured software and administrative AI assistance.",
    challenges: [
      {
        title: "Document sprawl",
        detail: "Contracts, briefs, and intake records scattered across emails and folders.",
      },
      {
        title: "Manual case tracking",
        detail: "Matter updates and deadlines tracked manually across disconnected spreadsheets.",
      },
      {
        title: "Slow client intake",
        detail: "Enquiries waiting on repetitive manual triage and appointment coordination.",
      },
    ],
    solutions: [
      {
        title: "Legal case management",
        detail: "Structured matter tracking, task checklists, and milestone visibility.",
      },
      {
        title: "Document management systems",
        detail: "Indexed repositories with permission-scoped access and classification.",
      },
      {
        title: "Legal client portals",
        detail: "Secure client self-service for matter status, uploads, and scheduling.",
      },
      {
        title: "AI intake & workflow assistants",
        detail: "Administrative triage and document routing supporting legal professionals.",
      },
    ],
    compliance: [
      "Role-based access control & document permissions",
      "Encrypted transit and audit logging",
      "AI positioned strictly for administrative support, never legal advice",
    ],
    services: ["ai-automation", "websites", "mobile-apps", "digital-marketing"],
    faqs: [
      {
        q: "Does AI replace qualified legal advice?",
        a: "No. All AI workflows are designed strictly to support administrative intake, document classification, and operational efficiency for legal professionals.",
      },
      {
        q: "Can client portals restrict access by matter?",
        a: "Yes. Role-based permissions ensure clients and staff only access authorized matters and documents.",
      },
    ],
  },
}
