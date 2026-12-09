import type { IndustrySlug } from "./industries"
import type {
  AssistantScenario,
  HeroMockupCard,
  JourneyStage,
} from "@/components/industries/editorial-patterns"

export type IndustryEditorialConfig = {
  imageSrc: string
  imageAlt: string
  secondaryImageAlt: string
  heroMockup: HeroMockupCard
  heroHighlights: readonly string[]
  journeyEyebrow: string
  journeyTitle: string
  journeyIntro: string
  journeyStages: readonly JourneyStage[]
  assistantEyebrow: string
  assistantTitle: string
  assistantDescription: string
  assistantScenarios: readonly AssistantScenario[]
  bandEyebrow: string
  bandTitle: string
  bandDescription: string
  bandPoints: readonly string[]
}

export const industryEditorialConfigs: Record<IndustrySlug, IndustryEditorialConfig> = {
  healthcare: {
    imageSrc: "/images/industries/healthcare.jpg",
    imageAlt: "Modern healthcare clinic reception and clinical coordination environment",
    secondaryImageAlt: "Connected clinical software workspace for patient intake and scheduling",
    heroMockup: {
      badge: "Patient Operations Console",
      title: "Intake & Appointment Coordination",
      subtitle: "Unified scheduling, pre-visit forms, and department routing",
      rows: [
        { label: "Pre-Visit Intake Form", value: "Completed", tone: "emerald" },
        { label: "Specialty Calendar Sync", value: "Multi-Clinic", tone: "neutral" },
        { label: "Follow-Up Reminder Queue", value: "Scheduled", tone: "gold" },
      ],
      footerNote: "Administrative workflow preview — non-diagnostic scope.",
    },
    heroHighlights: [
      "Patient intake & digital scheduling",
      "Non-diagnostic AI support triage",
      "Connected clinic & EHR workflows",
    ],
    journeyEyebrow: "CONNECTED PATIENT JOURNEY",
    journeyTitle: "Seamless digital touchpoints across every stage of care",
    journeyIntro:
      "Connect discovery, pre-visit registration, appointment coordination, and post-visit follow-up into one cohesive administrative flow.",
    journeyStages: [
      {
        stage: "Discovery & Booking",
        headline: "Self-service appointment scheduling",
        detail:
          "Patients find the right department, check clinician availability, and confirm appointments online without phone hold times.",
        touchpoint: "Patient Booking Portal & Specialty Finder",
        outcome: "Fewer missed scheduling inquiries and clearer slot utilization",
      },
      {
        stage: "Pre-Visit Intake",
        headline: "Structured digital registration",
        detail:
          "Automated pre-visit reminders collect demographic details, consent forms, and visit preferences before arrival.",
        touchpoint: "Mobile Intake & Document Upload",
        outcome: "Reduced front-desk administrative bottlenecks",
      },
      {
        stage: "Care Coordination",
        headline: "Unified provider & staff visibility",
        detail:
          "Clinical coordinators see appointment status, room readiness, and referral notes in one operational dashboard.",
        touchpoint: "Clinic Operations Workspace",
        outcome: "Smoother handoffs between reception and care teams",
      },
      {
        stage: "Post-Visit Follow-Up",
        headline: "Structured reminders & portal access",
        detail:
          "Patients receive follow-up scheduling prompts, billing summaries, and administrative support through a secure portal.",
        touchpoint: "Patient Portal & Reminder Engine",
        outcome: "Consistent continuity of non-clinical communication",
      },
    ],
    assistantEyebrow: "AI PATIENT SUPPORT PREVIEW",
    assistantTitle: "Administrative triage and scheduling without clinical overreach",
    assistantDescription:
      "AI assistants handle appointment bookings, clinic hours, preparation instructions, and routing to staff—strictly separated from medical advice or diagnosis.",
    assistantScenarios: [
      {
        id: "booking",
        label: "Appointment Reschedule",
        userPrompt: "I need to move my Thursday outpatient check-in to Friday morning.",
        assistantReply:
          "I can help with that. Available Friday morning slots with Dr. Patel's clinic are 9:30 AM and 11:00 AM. Which time works best?",
        systemAction:
          "Syncs slot availability with clinic scheduling calendar and queues confirmation.",
      },
      {
        id: "prep",
        label: "Pre-Visit Preparation",
        userPrompt: "What documents should I bring for my first consultation tomorrow?",
        assistantReply:
          "Please bring a photo ID, your insurance card, and any prior referral paperwork. You can also complete your intake form online before arriving.",
        systemAction: "Sends secure digital intake link via SMS/email preference.",
      },
      {
        id: "routing",
        label: "Staff Escalation",
        userPrompt: "I have a question about changing my prescribed dosage.",
        assistantReply:
          "Medication and clinical questions must be reviewed by your care team. I am routing your request to the clinic nursing desk for direct follow-up.",
        systemAction:
          "Flags non-diagnostic boundary and creates high-priority staff callback ticket.",
      },
    ],
    bandEyebrow: "CLINICAL ECOSYSTEM ARCHITECTURE",
    bandTitle: "Built for privacy-conscious, connected healthcare delivery",
    bandDescription:
      "From multi-location clinics to specialized telehealth providers, we engineer portals and workflow integrations with role-based access and auditability.",
    bandPoints: [
      "Role-based access control across reception, billing, and clinical coordinators",
      "Structured API bridges for EHR, lab, and scheduling systems",
      "Clear separation between administrative AI support and clinical decision-making",
    ],
  },

  education: {
    imageSrc: "/images/industries/education.jpg",
    imageAlt: "Modern collaborative learning studio with warm sunlit architecture",
    secondaryImageAlt: "Digital campus and LMS environment for connected classrooms",
    heroMockup: {
      badge: "LMS Progress Studio",
      title: "Cohort & Curriculum Workspace",
      subtitle: "Live module pacing, assignment tracking, and academic support",
      rows: [
        { label: "Active Learning Modules", value: "Structured", tone: "emerald" },
        { label: "Assessment Submissions", value: "Centralized", tone: "neutral" },
        { label: "AI Study Companion", value: "Curriculum-Scoped", tone: "gold" },
      ],
      footerNote: "Illustrative institution & student portal interface.",
    },
    heroHighlights: [
      "Custom LMS & cohort portals",
      "Admissions & enrollment automation",
      "Curriculum-grounded AI tutors",
    ],
    journeyEyebrow: "STUDENT LIFECYCLE",
    journeyTitle: "One connected experience from inquiry to alumni engagement",
    journeyIntro:
      "Unify prospective student inquiries, admissions workflows, active coursework, and assessment tracking in a cohesive platform.",
    journeyStages: [
      {
        stage: "Admissions & Inquiry",
        headline: "Guided program discovery",
        detail:
          "Prospective learners compare cohorts, prerequisites, and application timelines with automated inquiry follow-up.",
        touchpoint: "Admissions Portal & Eligibility Check",
        outcome: "Faster counselor response and organized applicant pipelines",
      },
      {
        stage: "Onboarding & Enrollment",
        headline: "Streamlined registration & fee workflows",
        detail:
          "Document verification, cohort placement, and tuition payment steps flow cleanly into student profiles.",
        touchpoint: "Digital Enrollment & Document Vault",
        outcome: "Reduced manual registrar coordination",
      },
      {
        stage: "Active Learning",
        headline: "Interactive LMS & study guidance",
        detail:
          "Students access lessons, recorded sessions, peer discussions, and syllabus-aligned AI explanations in one workspace.",
        touchpoint: "Web & Mobile LMS Workspace",
        outcome: "Higher clarity on weekly milestones and coursework",
      },
      {
        stage: "Assessment & Certification",
        headline: "Structured exams & credential records",
        detail:
          "Educators manage rubrics, timed assessments, feedback delivery, and digital completion certificates.",
        touchpoint: "Assessment Engine & Credential Ledger",
        outcome: "Consistent academic records across cohorts",
      },
    ],
    assistantEyebrow: "AI LEARNING ASSISTANT",
    assistantTitle: "Curriculum-grounded study support for learners and faculty",
    assistantDescription:
      "Provide students with 24/7 concept clarification and deadline guidance grounded strictly in approved course materials.",
    assistantScenarios: [
      {
        id: "concept",
        label: "Concept Review",
        userPrompt:
          "Can you summarize the key difference between supervised and unsupervised clustering from Week 3?",
        assistantReply:
          "In Week 3 Module 2, supervised classification relies on labeled training outcomes, whereas clustering groups unlabeled records by similarity.",
        systemAction: "Cites approved syllabus section and links directly to lecture notes.",
      },
      {
        id: "deadline",
        label: "Cohort Schedule",
        userPrompt: "When is the capstone proposal rubric due for the autumn cohort?",
        assistantReply:
          "Your cohort's capstone proposal outline is scheduled for submission this Friday at 6:00 PM in the Project Milestones tab.",
        systemAction: "Reads cohort calendar and surfaces submission checklist.",
      },
      {
        id: "faculty",
        label: "Faculty Digest",
        userPrompt: "Which Week 4 topics generated the most student clarification questions?",
        assistantReply:
          "Students asked most frequently about normalization steps and evaluation metrics in Lab 4—ready to include in tomorrow's review session.",
        systemAction: "Aggregates anonymized question themes for instructor planning.",
      },
    ],
    bandEyebrow: "INSTITUTIONAL ARCHITECTURE",
    bandTitle: "Designed for universities, edtech platforms, and training academies",
    bandDescription:
      "Whether launching a global cohort platform or modernizing campus operations, we build fast, accessible web and mobile learning systems.",
    bandPoints: [
      "Multi-role workspaces for students, instructors, and academic administrators",
      "Structured assessment, attendance, and cohort analytics views",
      "Reliable video, document, and interactive quiz delivery across devices",
    ],
  },

  "real-estate": {
    imageSrc: "/images/industries/real-estate.jpg",
    imageAlt: "Contemporary residential architecture with emerald courtyard landscaping",
    secondaryImageAlt: "Modern property showcase and architectural interior",
    heroMockup: {
      badge: "Property Intelligence",
      title: "Portfolio & Lead Qualification",
      subtitle: "Interactive listings, viewing scheduling, and broker CRM sync",
      rows: [
        { label: "Listing Inquiry Routing", value: "Instant", tone: "emerald" },
        { label: "Tour Calendar Slots", value: "Live Sync", tone: "neutral" },
        { label: "Document Vault", value: "Deal-Ready", tone: "gold" },
      ],
      footerNote: "Illustrative brokerage & property portal preview.",
    },
    heroHighlights: [
      "Interactive property search & portals",
      "Automated buyer & tenant qualification",
      "Broker CRM & viewing workflows",
    ],
    journeyEyebrow: "BUYER & TENANT JOURNEY",
    journeyTitle: "From first property search to signed agreement",
    journeyIntro:
      "Eliminate slow manual follow-ups by connecting property discovery, AI qualification, tour booking, and document workflows.",
    journeyStages: [
      {
        stage: "Property Discovery",
        headline: "High-speed visual search & map filtering",
        detail:
          "Prospective buyers and tenants filter by neighborhood, floorplan, amenities, and availability with crisp photography.",
        touchpoint: "Interactive Listing & Map Platform",
        outcome: "Higher-intent inquiries reaching your brokerage team",
      },
      {
        stage: "Instant Qualification",
        headline: "24/7 AI property assistant",
        detail:
          "Visitors ask about HOA fees, move-in dates, pet policies, or financing readiness and get immediate structured answers.",
        touchpoint: "AI Property Concierge",
        outcome: "Qualified lead profiles routed directly to the right agent",
      },
      {
        stage: "Tour & Viewing",
        headline: "Self-service walkthrough scheduling",
        detail:
          "Qualified prospects book in-person or virtual tours synced directly with agent calendars and property availability.",
        touchpoint: "Calendar Sync & Reminder Flow",
        outcome: "Fewer missed appointments and manual back-and-forth",
      },
      {
        stage: "Transaction & Leasing",
        headline: "Centralized offer & document tracking",
        detail:
          "Applicants and buyers upload verification files, track milestone status, and collaborate securely with advisors.",
        touchpoint: "Client Deal & Leasing Portal",
        outcome: "Transparent closing and onboarding experience",
      },
    ],
    assistantEyebrow: "AI PROPERTY CONCIERGE",
    assistantTitle: "Qualify inquiries and schedule viewings around the clock",
    assistantDescription:
      "Turn passive listing traffic into scheduled property tours with an assistant connected to your live inventory and agent calendars.",
    assistantScenarios: [
      {
        id: "search",
        label: "Listing Match",
        userPrompt: "Do you have any 3-bedroom townhomes near Oakridge with private parking?",
        assistantReply:
          "Yes—there are 3 available townhomes in Oakridge matching that criteria, including two with attached two-car garages. Would you like floorplans?",
        systemAction: "Queries live property catalog and logs buyer preference tags in CRM.",
      },
      {
        id: "tour",
        label: "Tour Booking",
        userPrompt: "Can I book a private viewing for Unit 4B this Saturday afternoon?",
        assistantReply:
          "Saturday viewing slots for Unit 4B are open at 1:30 PM and 3:15 PM with advisor Marcus Chen. Shall I reserve one for you?",
        systemAction: "Checks agent availability and prepares calendar invite.",
      },
      {
        id: "tenant",
        label: "Tenant Portal",
        userPrompt: "Where do I submit a maintenance request for our commercial suite?",
        assistantReply:
          "You can log maintenance tickets directly in your Tenant Portal under Facilities, or describe the issue here and I will create a work order.",
        systemAction: "Generates structured maintenance ticket assigned to property manager.",
      },
    ],
    bandEyebrow: "PROPTECH & BROKERAGE PLATFORMS",
    bandTitle: "Built for developers, brokerages, and commercial operators",
    bandDescription:
      "We combine high-converting property showcase websites with internal CRM automation, tenant portals, and multi-office analytics.",
    bandPoints: [
      "Custom IDX/MLS and proprietary inventory integrations",
      "Automated lead scoring and territory-based agent assignment",
      "Unified owner, broker, and tenant portal experiences",
    ],
  },

  fintech: {
    imageSrc: "/images/industries/fintech.jpg",
    imageAlt: "Modern financial headquarters and enterprise architecture",
    secondaryImageAlt: "Financial operations and compliance workspace",
    heroMockup: {
      badge: "Financial Operations Core",
      title: "Treasury & Onboarding Monitor",
      subtitle: "Verification pipelines, ledger reconciliation, and audit trails",
      rows: [
        { label: "Onboarding Checkpoints", value: "Provider-Backed", tone: "emerald" },
        { label: "Reconciliation Queue", value: "Automated", tone: "neutral" },
        { label: "Audit Log Integrity", value: "Traceable", tone: "gold" },
      ],
      footerNote: "Illustrative financial workflow — subject to jurisdictional compliance.",
    },
    heroHighlights: [
      "Provider-backed KYC/KYB onboarding",
      "Automated reconciliation & reporting",
      "Secure client & treasury portals",
    ],
    journeyEyebrow: "FINANCIAL WORKFLOW LIFECYCLE",
    journeyTitle: "Precision across onboarding, transactions, and compliance",
    journeyIntro:
      "Connect customer verification, payment orchestration, anomaly triage, and audit-ready reporting in one resilient architecture.",
    journeyStages: [
      {
        stage: "Digital Onboarding",
        headline: "Structured KYC/KYB document flows",
        detail:
          "Applicants complete identity and business verification steps integrated with regulated third-party compliance providers.",
        touchpoint: "Guided Onboarding & Document Check",
        outcome: "Clearer drop-off visibility and faster review handoffs",
      },
      {
        stage: "Account & Treasury",
        headline: "Real-time balances & permissions",
        detail:
          "Finance teams manage multi-role approvals, payout schedules, and account hierarchies with strict access controls.",
        touchpoint: "Enterprise Financial Dashboard",
        outcome: "Stronger operational governance across teams",
      },
      {
        stage: "Reconciliation",
        headline: "Automated exception matching",
        detail:
          "Ingest settlement files, match ledger entries across payment processors, and surface discrepancies for analyst review.",
        touchpoint: "Ledger Sync & Exception Queue",
        outcome: "Reduced manual spreadsheet reconciliation",
      },
      {
        stage: "Audit & Reporting",
        headline: "Traceable logs & regulatory exports",
        detail:
          "Every approval, rule check, and state transition is recorded with timestamps for internal and external review.",
        touchpoint: "Compliance Export & Audit Console",
        outcome: "Structured readiness for financial reviews",
      },
    ],
    assistantEyebrow: "FINANCIAL OPERATIONS COPILOT",
    assistantTitle: "Accelerate analyst triage while keeping humans in control",
    assistantDescription:
      "AI assists operations and support teams by summarizing verification packets, explaining transaction states, and flagging exceptions.",
    assistantScenarios: [
      {
        id: "kyb",
        label: "KYB Packet Summary",
        userPrompt: "Summarize missing items for Meridian Supply Co.'s business onboarding file.",
        assistantReply:
          "Beneficial ownership declaration and incorporation certificate are verified. Proof of operating address is pending analyst review.",
        systemAction: "Generates structured checklist without altering compliance approval status.",
      },
      {
        id: "recon",
        label: "Settlement Variance",
        userPrompt: "Why is batch #4812 showing an unmatched fee variance?",
        assistantReply:
          "Three cross-border card settlements in batch #4812 applied processor FX markup not yet mapped in the fee schedule table.",
        systemAction: "Links matched ledger IDs to analyst exception queue.",
      },
      {
        id: "support",
        label: "Client Inquiry",
        userPrompt: "What is the current status of our ACH vendor payout?",
        assistantReply:
          "Payout #9041 cleared dual-approval at 10:15 AM and is currently in settlement transit with the clearing partner.",
        systemAction: "Reads permission-scoped status and logs support interaction.",
      },
    ],
    bandEyebrow: "SECURITY & GOVERNANCE FIRST",
    bandTitle: "Engineered around least-privilege access and provider-backed controls",
    bandDescription:
      "We architect financial software around established payment gateways, identity providers, and encrypted audit trails aligned with your jurisdiction.",
    bandPoints: [
      "Integration with regulated payment, KYC/KYB, and banking APIs",
      "Granular role permissions and maker-checker approval workflows",
      "Encrypted data handling and comprehensive event logging",
    ],
  },

  hospitality: {
    imageSrc: "/images/industries/hospitality.jpg",
    imageAlt: "Luxury boutique resort courtyard with warm limestone and emerald greenery",
    secondaryImageAlt: "Curated hotel and guest experience environment",
    heroMockup: {
      badge: "Guest Experience Hub",
      title: "Direct Booking & Concierge",
      subtitle: "Real-time room inventory, itinerary planning, and multilingual support",
      rows: [
        { label: "Direct Reservation Engine", value: "Commission-Free", tone: "emerald" },
        { label: "Pre-Arrival Check-In", value: "Mobile-First", tone: "neutral" },
        { label: "24/7 AI Concierge", value: "Multilingual", tone: "gold" },
      ],
      footerNote: "Illustrative hospitality booking & concierge interface.",
    },
    heroHighlights: [
      "Direct booking & itinerary platforms",
      "Multilingual AI guest concierge",
      "PMS & channel manager integration",
    ],
    journeyEyebrow: "GUEST EXPERIENCE JOURNEY",
    journeyTitle: "Memorable stays powered by frictionless digital touchpoints",
    journeyIntro:
      "Guide guests from inspiring trip discovery and direct booking to effortless check-in, personalized concierge requests, and post-stay loyalty.",
    journeyStages: [
      {
        stage: "Inspiration & Direct Booking",
        headline: "Editorial storytelling meets live availability",
        detail:
          "Showcase suites, dining, and curated experiences alongside a fast, mobile-first direct reservation flow.",
        touchpoint: "Direct Booking Web Experience",
        outcome: "Stronger direct channel share and reduced OTA reliance",
      },
      {
        stage: "Pre-Arrival",
        headline: "Seamless digital check-in & preferences",
        detail:
          "Guests confirm arrival times, room preferences, and airport transfers ahead of arrival.",
        touchpoint: "Pre-Arrival Guest Portal",
        outcome: "Warm, personalized welcome with minimal lobby wait",
      },
      {
        stage: "On-Property Stay",
        headline: "Instant concierge & service requests",
        detail:
          "Guests request housekeeping, spa bookings, or local recommendations in their preferred language anytime.",
        touchpoint: "AI Guest Concierge & Staff Dispatch",
        outcome: "Faster fulfillment and higher guest satisfaction",
      },
      {
        stage: "Post-Stay & Loyalty",
        headline: "Tailored re-engagement & feedback",
        detail:
          "Automated post-stay follow-ups capture feedback and invite returning guests with seasonal offers.",
        touchpoint: "CRM & Loyalty Automation",
        outcome: "Repeat direct bookings and lasting brand affinity",
      },
    ],
    assistantEyebrow: "MULTILINGUAL AI CONCIERGE",
    assistantTitle: "Instant hospitality assistance across pre-arrival and on-stay moments",
    assistantDescription:
      "Deliver attentive 24/7 service for room inquiries, dining reservations, and itinerary planning synced with your front desk.",
    assistantScenarios: [
      {
        id: "checkin",
        label: "Early Check-In",
        userPrompt: "Our flight lands at 10:30 AM—can we request early check-in for Saturday?",
        assistantReply:
          "We have noted your 10:30 AM arrival for Suite 204. While standard check-in is 3:00 PM, we will prioritize room readiness and notify you via WhatsApp.",
        systemAction: "Updates PMS arrival notes and alerts housekeeping priority queue.",
      },
      {
        id: "dining",
        label: "Curated Dining",
        userPrompt: "Can you book a quiet terrace table for two tonight at 7:30 PM?",
        assistantReply:
          "A terrace table for two at The Courtyard Bistro is available at 7:30 PM. Shall I confirm this under your room reservation?",
        systemAction: "Reserves dining slot and syncs with guest itinerary.",
      },
      {
        id: "transfer",
        label: "Airport Transfer",
        userPrompt: "We need a private car to the airport tomorrow morning at 6:15 AM.",
        assistantReply:
          "Confirmed—we can arrange a private sedan pickup at the main portico for 6:15 AM. Would you like a wake-up call at 5:30 AM as well?",
        systemAction: "Creates concierge dispatch task with flight departure buffer.",
      },
    ],
    bandEyebrow: "CONNECTED HOSPITALITY OPERATIONS",
    bandTitle: "Unify PMS, booking engines, and guest messaging",
    bandDescription:
      "We integrate modern booking interfaces with property management systems, housekeeping workflows, and guest communication channels.",
    bandPoints: [
      "Real-time rate, availability, and package synchronization",
      "Automated pre-arrival, upsell, and review workflows",
      "Unified staff dashboard for concierge and operations teams",
    ],
  },

  logistics: {
    imageSrc: "/images/industries/logistics.jpg",
    imageAlt: "Automated logistics fulfillment center with autonomous mobile robots",
    secondaryImageAlt: "Connected supply chain and fleet dispatch hub",
    heroMockup: {
      badge: "Dispatch & Fleet Telemetry",
      title: "Fulfillment Control Tower",
      subtitle: "Live shipment milestones, dock scheduling, and exception alerts",
      rows: [
        { label: "Route Dispatch Sync", value: "Active", tone: "emerald" },
        { label: "Warehouse Exception Queue", value: "Prioritized", tone: "gold" },
        { label: "POD Digital Capture", value: "Mobile-Ready", tone: "neutral" },
      ],
      footerNote: "Illustrative logistics control tower interface.",
    },
    heroHighlights: [
      "Real-time fleet & shipment tracking",
      "AI dispatch & exception routing",
      "WMS, ERP & carrier integrations",
    ],
    journeyEyebrow: "ORDER-TO-DELIVERY LIFECYCLE",
    journeyTitle: "End-to-end operational visibility across hubs and fleets",
    journeyIntro:
      "Connect warehouse intake, automated dispatch, driver execution, and customer delivery notifications in one synchronized flow.",
    journeyStages: [
      {
        stage: "Order & Warehouse Intake",
        headline: "Automated manifest & slotting sync",
        detail:
          "Inbound orders flow from ERP/WMS into pick-and-pack queues with clear dock and carrier assignments.",
        touchpoint: "WMS Integration & Dock Scheduler",
        outcome: "Fewer manual manifest entry errors",
      },
      {
        stage: "Route & Dispatch",
        headline: "Intelligent load & corridor planning",
        detail:
          "Dispatchers balance vehicle capacity, delivery windows, and regional hubs from a unified control tower.",
        touchpoint: "Dispatch Control Dashboard",
        outcome: "Higher fleet utilization and clearer ETAs",
      },
      {
        stage: "In-Transit Execution",
        headline: "Driver mobile app & live milestones",
        detail:
          "Drivers capture digital proof of delivery, barcode scans, and exception photos even in low-connectivity zones.",
        touchpoint: "Driver Companion Mobile App",
        outcome: "Real-time visibility for ops teams and shippers",
      },
      {
        stage: "Exception & Settlement",
        headline: "Automated alerts & billing reconciliation",
        detail:
          "Delays or damaged-freight flags trigger instant stakeholder updates and streamlined carrier invoicing.",
        touchpoint: "Exception AI & Customer Portal",
        outcome: "Faster resolution and transparent SLA tracking",
      },
    ],
    assistantEyebrow: "DISPATCH & TRACKING ASSISTANT",
    assistantTitle: "Resolve shipment inquiries and operational exceptions faster",
    assistantDescription:
      "Empower dispatchers and enterprise shippers to query live load status, surface delay causes, and automate status updates.",
    assistantScenarios: [
      {
        id: "status",
        label: "Load Status",
        userPrompt: "Where is shipment #TRK-88420 and is it on track for the 4:00 PM dock window?",
        assistantReply:
          "Shipment #TRK-88420 departed the Central Hub at 11:20 AM and is projected to arrive at Dock 4 by 3:35 PM.",
        systemAction: "Queries telematics feed and confirms dock reservation.",
      },
      {
        id: "exception",
        label: "Delay Triage",
        userPrompt: "Flag any regional routes impacted by weather advisories this afternoon.",
        assistantReply:
          "Two northern corridor routes show 45-minute transit buffers. Customer ETA notifications have been drafted for dispatcher approval.",
        systemAction: "Surfaces affected manifests and prepares proactive shipper alerts.",
      },
      {
        id: "pod",
        label: "POD Retrieval",
        userPrompt: "Pull the signed proof of delivery for order #INV-3190.",
        assistantReply:
          "Signed POD and timestamped unload photo for #INV-3190 were captured at 1:12 PM and attached to the billing record.",
        systemAction: "Links verified POD document from driver app to ERP.",
      },
    ],
    bandEyebrow: "CONNECTED SUPPLY CHAIN",
    bandTitle: "Built to bridge legacy ERPs, carriers, and mobile field teams",
    bandDescription:
      "We engineer custom control towers, partner portals, and driver apps that eliminate spreadsheet blind spots across your network.",
    bandPoints: [
      "Bi-directional API & EDI integrations with WMS, TMS, and ERP platforms",
      "Offline-resilient mobile apps for warehouse staff and drivers",
      "Customer-facing self-service tracking and document portals",
    ],
  },

  "retail-d2c": {
    imageSrc: "/images/industries/retail-d2c.jpg",
    imageAlt: "Minimalist luxury D2C retail studio with travertine counter and emerald accent",
    secondaryImageAlt: "Modern commerce storefront and omnichannel retail workspace",
    heroMockup: {
      badge: "Commerce & Retention Core",
      title: "Storefront & Order Intelligence",
      subtitle: "High-speed storefront, AI shopping guide, and omnichannel sync",
      rows: [
        { label: "Checkout & Cart Flow", value: "Conversion-Tuned", tone: "emerald" },
        { label: "Inventory Sync", value: "Multi-Channel", tone: "neutral" },
        { label: "AI Shopping Concierge", value: "Catalog-Aware", tone: "gold" },
      ],
      footerNote: "Illustrative D2C commerce & retention workspace.",
    },
    heroHighlights: [
      "Custom high-speed storefronts",
      "AI product discovery & support",
      "Retention & lifecycle automation",
    ],
    journeyEyebrow: "CUSTOMER COMMERCE JOURNEY",
    journeyTitle: "Turn first-time browsers into loyal repeat buyers",
    journeyIntro:
      "Unify storefront performance, guided product discovery, frictionless checkout, and automated post-purchase care.",
    journeyStages: [
      {
        stage: "Product Discovery",
        headline: "Editorial merchandising & smart search",
        detail:
          "Shoppers explore curated collections, rich lookbooks, and attribute filters with sub-second page transitions.",
        touchpoint: "Headless Storefront & Smart Search",
        outcome: "Higher product engagement and lower bounce rates",
      },
      {
        stage: "Guided Selection",
        headline: "AI sizing, bundle, and fit assistant",
        detail:
          "Visitors get instant recommendations on sizing, complementary items, and stock availability without leaving the page.",
        touchpoint: "Catalog-Connected AI Assistant",
        outcome: "Greater buyer confidence and fewer size-related returns",
      },
      {
        stage: "Checkout & Fulfillment",
        headline: "Streamlined cart & real-time stock sync",
        detail:
          "Orders validate multi-warehouse inventory and pass seamlessly into fulfillment and shipping notifications.",
        touchpoint: "Checkout & OMS Integration",
        outcome: "Smooth order handoff and accurate delivery expectations",
      },
      {
        stage: "Post-Purchase & Loyalty",
        headline: "Self-service tracking & retention flows",
        detail:
          "Customers track deliveries, initiate exchanges, and receive personalized replenishment reminders.",
        touchpoint: "Customer Portal & Retention Engine",
        outcome: "Stronger repeat purchase behavior",
      },
    ],
    assistantEyebrow: "AI SHOPPING & SUPPORT CONCIERGE",
    assistantTitle: "Guide purchase decisions and automate order support",
    assistantDescription:
      "Connect an AI assistant directly to your product catalog, sizing guides, and order management system.",
    assistantScenarios: [
      {
        id: "recommend",
        label: "Product Guidance",
        userPrompt: "I'm looking for a lightweight travel jacket that layers well over knitwear.",
        assistantReply:
          "Our Merino-Blend Field Jacket fits true to size with room for mid-weight layers and is in stock in Deep Olive and Sand.",
        systemAction: "Reads live catalog attributes and displays quick-add product cards.",
      },
      {
        id: "order",
        label: "Order Tracking",
        userPrompt: "Has order #D2C-7714 shipped yet?",
        assistantReply:
          "Order #D2C-7714 was packed this morning and is out for carrier pickup—your tracking link is ready below.",
        systemAction: "Fetches live OMS fulfillment status and tracking URL.",
      },
      {
        id: "exchange",
        label: "Easy Exchange",
        userPrompt: "Can I swap my Medium linen shirt for a Large?",
        assistantReply:
          "Yes—Large is currently in stock. I can generate your prepaid exchange label and reserve the replacement immediately.",
        systemAction: "Initiates RMA workflow and reserves replacement SKU.",
      },
    ],
    bandEyebrow: "OMNICHANNEL SCALE",
    bandTitle: "Built for fast-growing D2C brands and multi-store retailers",
    bandDescription:
      "From bespoke Shopify/headless storefronts to custom ERP inventory bridges and retention marketing, we engineer commerce built to convert.",
    bandPoints: [
      "Core Web Vitals–optimized storefronts designed for mobile shoppers",
      "Unified inventory, POS, and warehouse order synchronization",
      "Automated email, SMS, and loyalty segmentation workflows",
    ],
  },

  "legal-services": {
    imageSrc: "/images/industries/legal-services.jpg",
    imageAlt: "Executive law firm conference suite with walnut paneling and emerald seating",
    secondaryImageAlt: "Confidential legal operations and document intelligence workspace",
    heroMockup: {
      badge: "Matter & Document Vault",
      title: "Legal Operations Workspace",
      subtitle: "Client intake, matter timelines, and structured document classification",
      rows: [
        { label: "Client Intake Screening", value: "Structured", tone: "emerald" },
        { label: "Document Classification", value: "AI-Assisted", tone: "neutral" },
        { label: "Permission Scope", value: "Matter-Level", tone: "gold" },
      ],
      footerNote: "Supports legal teams & admin workflows — not legal advice.",
    },
    heroHighlights: [
      "Confidential client intake & portals",
      "AI document triage & summarization",
      "Matter timelines & billing workflows",
    ],
    journeyEyebrow: "MATTER LIFECYCLE",
    journeyTitle: "Structured digital operations from client intake to matter close",
    journeyIntro:
      "Reduce administrative overhead for attorneys and paralegals while delivering a modern, transparent client portal experience.",
    journeyStages: [
      {
        stage: "Client Intake & Conflict Check",
        headline: "Guided digital onboarding",
        detail:
          "Prospective clients submit structured case details and supporting files routed cleanly for partner conflict review.",
        touchpoint: "Encrypted Client Intake Portal",
        outcome: "Eliminates fragmented email attachments and manual re-keying",
      },
      {
        stage: "Document Organization",
        headline: "AI-assisted classification & indexing",
        detail:
          "Uploaded contracts, correspondence, and exhibits are categorized by matter type and key dates for human review.",
        touchpoint: "Document Intelligence Workspace",
        outcome: "Faster paralegal preparation and structured matter folders",
      },
      {
        stage: "Active Matter Collaboration",
        headline: "Milestone visibility & secure messaging",
        detail:
          "Clients view approved matter updates, upcoming deadlines, and shared deliverables inside a role-gated portal.",
        touchpoint: "Client Matter Portal",
        outcome: "Fewer routine status-update emails and clearer accountability",
      },
      {
        stage: "Billing & Archive",
        headline: "Streamlined invoicing & retention",
        detail:
          "Connect time entries, retainer milestones, and compliant matter archiving with full audit logs.",
        touchpoint: "Practice Management Sync",
        outcome: "Consistent administrative closure across matters",
      },
    ],
    assistantEyebrow: "LEGAL OPERATIONS ASSISTANT",
    assistantTitle: "Accelerate document review and intake—always under attorney oversight",
    assistantDescription:
      "Our AI workflows organize documents, summarize factual timelines, and triage intake requests without ever generating legal advice.",
    assistantScenarios: [
      {
        id: "classify",
        label: "Document Triage",
        userPrompt: "Categorize the 14 newly uploaded PDFs for Matter #2026-118.",
        assistantReply:
          "Sorted 14 files into: 5 executed NDAs, 4 vendor statements of work, 3 amendment drafts, and 2 correspondence letters for paralegal review.",
        systemAction: "Tags files in matter vault with extracted effective dates.",
      },
      {
        id: "timeline",
        label: "Chronology Draft",
        userPrompt: "Build a factual date chronology from the uploaded lease agreements.",
        assistantReply:
          "Extracted execution date, renewal notice deadline, and rent escalation milestones into a draft summary table for attorney verification.",
        systemAction: "Links each extracted date to its exact source page reference.",
      },
      {
        id: "intake",
        label: "Intake Routing",
        userPrompt: "A new corporate inquiry submitted commercial contract review details.",
        assistantReply:
          "Intake packet #409 is complete and flagged for Commercial Practice conflict screening prior to partner assignment.",
        systemAction: "Routes structured summary to practice group coordinator.",
      },
    ],
    bandEyebrow: "CONFIDENTIALITY & ACCESS CONTROL",
    bandTitle: "Designed for law firms, corporate legal teams, and legaltech",
    bandDescription:
      "We build client portals, document pipelines, and practice integrations with strict matter-level permissions and audit logging.",
    bandPoints: [
      "Matter-level access boundaries and encrypted document storage",
      "Strict human-in-the-loop review for all AI-assisted summaries",
      "Seamless integration with practice management, billing, and e-signature tools",
    ],
  },
}
