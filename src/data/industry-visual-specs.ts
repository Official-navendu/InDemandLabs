import type { InteractiveTabItem } from "@/components/detail/interactive-tabs"
import type { IndustrySlug } from "./industries"

export type IndustryVisualSpec = {
  solutionBlueprint: {
    title: string
    summary: string
    pillars: readonly string[]
  }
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
  functionTabs: readonly InteractiveTabItem[]
}

export const industryVisualSpecs: Record<IndustrySlug, IndustryVisualSpec> = {
  healthcare: {
    solutionBlueprint: {
      title: "Connected patient portals, scheduling, and administrative AI.",
      summary:
        "We unify patient enquiries, doctor calendars, telehealth video visits, and intake workflows into one calm, accessible experience.",
      pillars: [
        "Real-time doctor slot booking & automated visit reminders",
        "Patient & doctor portals with role-scoped permissions",
        "Administrative AI assistants with immediate staff escalation",
        "API-ready connectors for scheduling and EHR/EMR systems",
      ],
    },
    deviceShowcase: {
      eyebrow: "Patient Portal & Telehealth Preview",
      title: "Seamless coordination between clinic desks and mobile patients.",
      description:
        "Patients book visits, review pre-visit instructions, and join telehealth sessions from their phones while clinic teams manage schedules from a unified dashboard.",
      highlights: [
        "Mobile-first appointment booking and rescheduling",
        "Automated WhatsApp and email visit reminders",
        "Role-separated views for patients, doctors, and admins",
      ],
      desktopUrl: "clinic.indemandlabs.app/ops",
      desktopTitle: "Clinic Schedule & Patient Intake Hub",
      desktopMetrics: [
        ["Doctor Calendars", "Multi-Location Sync"],
        ["Patient Intake", "Digital Pre-Visit Forms"],
        ["Telehealth", "Browser & Mobile Video"],
      ],
      mobileLabel: "patient-app",
      mobileRows: [
        "Find specialist slot",
        "Confirm appointment",
        "24h WhatsApp reminder",
        "Join telehealth visit",
      ],
    },
    workflowDiagram: {
      eyebrow: "Illustrative Healthcare Workflow",
      title: "Patient enquiry to confirmed visit — with human oversight.",
      intro:
        "Administrative automation keeps front desks responsive without replacing clinical judgment.",
      steps: [
        {
          stage: "01 Enquiry",
          title: "Patient Reaches Out",
          detail: "Web chat, WhatsApp, or portal enquiry submitted.",
        },
        {
          stage: "02 Guide",
          title: "Clinic Info Shared",
          detail: "Hours, prep instructions, and department info provided.",
        },
        {
          stage: "03 Check",
          title: "Slot Lookup",
          detail: "Real-time doctor availability checked via calendar API.",
        },
        {
          stage: "04 Book",
          title: "Visit Confirmed",
          detail: "Appointment reserved and confirmation reminder scheduled.",
        },
        {
          stage: "05 Escalate",
          title: "Staff Handoff",
          detail: "Clinical or urgent questions route directly to care staff.",
        },
      ],
      oversightNote:
        "Administrative scope: AI assistants support scheduling and clinic information only — never diagnosing conditions or prescribing treatment.",
    },
    functionTabs: [
      {
        id: "engagement",
        label: "Patient Engagement",
        headline: "Accessible booking, reminders, and responsive clinic guidance.",
        description: "Give patients clear self-service options before and after every appointment.",
        bullets: [
          "Online doctor booking",
          "Automated SMS/WhatsApp reminders",
          "Pre-visit prep checklists",
          "Post-visit follow-up links",
        ],
        mockupChrome: "patient.portal · booking",
        mockupStatus: "Slot Synced",
        mockupRows: [
          ["Booking Flow", "Mobile-First"],
          ["Reminders", "24h & 2h Alerts"],
          ["Telehealth", "One-Tap Join"],
          ["Escalation", "Care Desk Ready"],
        ],
      },
      {
        id: "admin",
        label: "Administration",
        headline: "Less repetitive intake entry for front-desk staff.",
        description: "Digitize intake forms, document uploads, and routine enquiry triage.",
        bullets: [
          "Digital intake forms",
          "Document checklist tracking",
          "Enquiry categorization",
          "Reduced phone congestion",
        ],
        mockupChrome: "desk.intake · triage",
        mockupStatus: "Structured Intake",
        mockupRows: [
          ["Intake Forms", "Validated Fields"],
          ["Documents", "Scoped Uploads"],
          ["Queue", "Front-Desk View"],
          ["CRM Log", "Auto Recorded"],
        ],
      },
      {
        id: "clinic-ops",
        label: "Clinic Operations",
        headline: "Keep multi-doctor schedules and locations synchronized.",
        description:
          "Prevent double bookings and coordinate room or telehealth availability cleanly.",
        bullets: [
          "Provider roster management",
          "Multi-clinic calendars",
          "Rescheduling automation",
          "Queue visibility",
        ],
        mockupChrome: "clinic.ops · calendar",
        mockupStatus: "Synced",
        mockupRows: [
          ["Locations", "Multi-Branch"],
          ["Conflicts", "Auto Prevented"],
          ["Waitlist", "Slot Backfill"],
          ["Handoff", "Role-Scoped"],
        ],
      },
      {
        id: "management",
        label: "Healthcare Management",
        headline: "Clear operational visibility across appointments and enquiries.",
        description: "Dashboards tracking utilization, no-show trends, and enquiry volume.",
        bullets: [
          "Appointment utilization views",
          "Enquiry trend reporting",
          "Department breakdowns",
          "Role-based access",
        ],
        mockupChrome: "admin.analytics · ops",
        mockupStatus: "Role-Scoped",
        mockupRows: [
          ["Visibility", "By Department"],
          ["Access Control", "RBAC Enforced"],
          ["Audit Trail", "Activity Logged"],
          ["Security", "Encrypted Transit"],
        ],
      },
    ],
  },

  education: {
    solutionBlueprint: {
      title: "Unified admissions, LMS delivery, and student support.",
      summary:
        "Connect prospective learner enquiries directly to counsellor calendars, course enrolments, and mobile/web learning portals.",
      pillars: [
        "Automated enquiry-to-admission triage and counsellor booking",
        "Custom LMS with cohorts, assessments, and progress tracking",
        "Curriculum-grounded AI tutors and 24/7 student support",
        "iOS, Android, and web portals sharing one unified backend",
      ],
    },
    deviceShowcase: {
      eyebrow: "LMS & Student Portal Composition",
      title: "Cohesive learning across desktop classrooms and mobile study apps.",
      description:
        "Students watch lessons, submit assignments, and ask curriculum-grounded questions while faculty and admissions teams track progress from one hub.",
      highlights: [
        "Structured modules, quizzes, and cohort milestones",
        "Automated application reminders and fee payment links",
        "Curriculum-grounded AI study assistants",
      ],
      desktopUrl: "learn.academy.edu/lms",
      desktopTitle: "Cohort LMS & Admissions Pipeline",
      desktopMetrics: [
        ["Course Delivery", "Modules + Video + Quizzes"],
        ["Admissions CRM", "Enquiry → Enrolled"],
        ["AI Study Helper", "Curriculum-Grounded"],
      ],
      mobileLabel: "student-app",
      mobileRows: [
        "Resume lesson module",
        "Practice quiz feedback",
        "Assignment deadline alert",
        "Ask AI study assistant",
      ],
    },
    workflowDiagram: {
      eyebrow: "Illustrative Education Workflow",
      title: "Student enquiry to active LMS learner.",
      intro: "Keep prospective and enrolled students supported at every milestone.",
      steps: [
        {
          stage: "01 Enquire",
          title: "Program Question",
          detail: "Prospective student asks about eligibility or syllabus.",
        },
        {
          stage: "02 Guide",
          title: "AI Admission Helper",
          detail: "Approved brochure details shared and call booked.",
        },
        {
          stage: "03 Apply",
          title: "Application Portal",
          detail: "Documents uploaded with automated missing-item nudges.",
        },
        {
          stage: "04 Enroll",
          title: "Payment & Access",
          detail: "Fee confirmed and LMS account provisioned immediately.",
        },
        {
          stage: "05 Learn",
          title: "Ongoing Support",
          detail: "Study reminders and curriculum Q&A stay active.",
        },
      ],
      oversightNote:
        "Academic integrity: AI study assistants are grounded strictly in approved course materials and escalate academic/counselling decisions to faculty.",
    },
    functionTabs: [
      {
        id: "admissions",
        label: "Admissions",
        headline: "Respond to prospective students immediately and prevent drop-off.",
        description:
          "Capture goals, answer program FAQs, and schedule counsellor calls automatically.",
        bullets: [
          "24/7 admission assistant",
          "Counsellor calendar sync",
          "Incomplete application nudges",
          "CRM lead attribution",
        ],
        mockupChrome: "admissions.crm · funnel",
        mockupStatus: "Auto Follow-Up",
        mockupRows: [
          ["Lead Source", "Search · Social · Web"],
          ["Qualification", "Program + Intake"],
          ["Booking", "Counsellor Synced"],
          ["Reminders", "WhatsApp + Email"],
        ],
      },
      {
        id: "academics",
        label: "Academics",
        headline: "Structured course publishing, cohorts, and online exams.",
        description: "Deliver video lessons, timed assessments, and progress tracking cleanly.",
        bullets: [
          "Cohort & module builder",
          "Timed online examinations",
          "Assignment workflows",
          "Certificate generation",
        ],
        mockupChrome: "lms.academics · cohorts",
        mockupStatus: "Cohort Active",
        mockupRows: [
          ["Lessons", "Video + Docs"],
          ["Assessments", "Question Banks"],
          ["Progress", "Completion Tracked"],
          ["Live Classes", "Video API Linked"],
        ],
      },
      {
        id: "administration",
        label: "Administration",
        headline: "Centralize student records, enrolments, and fee workflows.",
        description: "Replace fragmented spreadsheets with role-scoped administrative dashboards.",
        bullets: [
          "Student profile registry",
          "Fee & instalment links",
          "Attendance tracking",
          "Document verification",
        ],
        mockupChrome: "campus.admin · records",
        mockupStatus: "Role-Scoped",
        mockupRows: [
          ["Records", "Centralized DB"],
          ["Payments", "Gateway Webhooks"],
          ["Exports", "Audit Reports"],
          ["Permissions", "Staff · Faculty"],
        ],
      },
      {
        id: "support",
        label: "Student Support",
        headline: "Keep learners engaged between live sessions.",
        description: "Combine curriculum-grounded AI tutors with fast staff escalation.",
        bullets: [
          "Course-grounded AI Q&A",
          "Schedule & deadline alerts",
          "Helpdesk ticket routing",
          "Mobile push nudges",
        ],
        mockupChrome: "tutor.rag · grounded",
        mockupStatus: "Syllabus Cited",
        mockupRows: [
          ["Source Scope", "Course Transcripts"],
          ["Citations", "Module Linked"],
          ["Escalation", "Faculty Office Hours"],
          ["Access", "Enrolled Students"],
        ],
      },
    ],
  },

  "real-estate": {
    solutionBlueprint: {
      title: "High-speed property discovery paired with automated lead qualification.",
      summary:
        "Turn ad clicks and portal enquiries into qualified, scheduled site visits with map-first listings, real estate CRMs, and WhatsApp AI assistants.",
      pillars: [
        "Interactive map and budget/configuration property filtering",
        "Instant AI qualification and territory-based agent routing",
        "Automated brochure delivery and site-visit calendar booking",
        "Property management tools for inventory, leases, and maintenance",
      ],
    },
    deviceShowcase: {
      eyebrow: "Property Portal & Agent CRM Preview",
      title: "From map-first discovery to confirmed site visits.",
      description:
        "Buyers explore neighborhoods and floorplans on desktop or mobile while sales advisors receive qualified leads and scheduled viewings in their CRM.",
      highlights: [
        "Fast neighborhood & floorplan filtering",
        "WhatsApp & web AI qualification agents",
        "Live unit availability and site-visit calendars",
      ],
      desktopUrl: "properties.indemandlabs.dev",
      desktopTitle: "Property Discovery & Lead Pipeline",
      desktopMetrics: [
        ["Search UX", "Map + Budget + BHK"],
        ["Lead Routing", "Project & Territory"],
        ["Site Visits", "Calendar Synced"],
      ],
      mobileLabel: "buyer-whatsapp",
      mobileRows: [
        "Enquiry on 3BHK project",
        "Budget & timeline checked",
        "Brochure PDF delivered",
        "Site visit booked",
      ],
    },
    workflowDiagram: {
      eyebrow: "Illustrative Real Estate Workflow",
      title: "Property enquiry to scheduled site visit.",
      intro: "Engage high-intent buyers immediately while keeping CRM data structured.",
      steps: [
        {
          stage: "01 Capture",
          title: "Enquiry Arrives",
          detail: "Lead enters from website, ad landing page, or WhatsApp.",
        },
        {
          stage: "02 Qualify",
          title: "AI Qualification",
          detail: "Unit type, budget band, and timeline captured.",
        },
        {
          stage: "03 Match",
          title: "Unit Recommendations",
          detail: "Matching inventory and floorplans shared instantly.",
        },
        {
          stage: "04 Route",
          title: "CRM Assignment",
          detail: "Lead assigned to the right project advisor without duplicates.",
        },
        {
          stage: "05 Visit",
          title: "Viewing Booked",
          detail: "Site visit slot confirmed with location pin reminder.",
        },
      ],
      oversightNote:
        "Operational clarity: pricing bands, unit availability, and brochures are served strictly from your approved project inventory.",
    },
    functionTabs: [
      {
        id: "sales",
        label: "Sales",
        headline: "Equip advisors with pre-qualified briefs and booked viewings.",
        description: "Stop losing leads to slow manual callbacks after hours.",
        bullets: [
          "AI buyer qualification",
          "Territory lead routing",
          "Site-visit calendar booking",
          "CRM deal stage tracking",
        ],
        mockupChrome: "crm.sales · pipeline",
        mockupStatus: "Lead Qualified",
        mockupRows: [
          ["Criteria", "Budget + Location"],
          ["Duplicate Check", "Passed"],
          ["Advisor", "Auto Assigned"],
          ["Next Step", "Site Visit Confirmed"],
        ],
      },
      {
        id: "marketing",
        label: "Marketing",
        headline: "Fast project landing pages tied directly to ad attribution.",
        description:
          "Convert paid search and social traffic with clear floorplans and UTM tracking.",
        bullets: [
          "Project landing systems",
          "Local SEO architecture",
          "GA4 & Meta/Google UTMs",
          "WhatsApp click-to-chat",
        ],
        mockupChrome: "campaigns.attribution",
        mockupStatus: "UTM Synced",
        mockupRows: [
          ["Landing Speed", "Mobile Optimized"],
          ["Attribution", "Ad → Site Visit"],
          ["Brochures", "Instant Delivery"],
          ["Local SEO", "Area Pages"],
        ],
      },
      {
        id: "property-mgmt",
        label: "Property Management",
        headline: "Keep unit inventory, leases, and maintenance organized.",
        description: "Centralized tools for residential, commercial, and rental portfolios.",
        bullets: [
          "Live unit inventory",
          "Lease milestone alerts",
          "Maintenance ticket portal",
          "Owner & tenant views",
        ],
        mockupChrome: "portfolio.ops · units",
        mockupStatus: "Inventory Live",
        mockupRows: [
          ["Unit Status", "Available · Booked"],
          ["Maintenance", "Ticket Queue"],
          ["Leases", "Renewal Alerts"],
          ["Portals", "Tenant & Owner"],
        ],
      },
      {
        id: "support",
        label: "Customer Support",
        headline: "Consistent communication from booking to handover.",
        description: "Answer project FAQs and post-booking documentation questions cleanly.",
        bullets: [
          "24/7 project Q&A",
          "Handover checklists",
          "Payment milestone reminders",
          "Advisor escalation",
        ],
        mockupChrome: "concierge.support",
        mockupStatus: "Docs Grounded",
        mockupRows: [
          ["FAQ Source", "Approved Project Docs"],
          ["Updates", "Construction Milestones"],
          ["Reminders", "Automated"],
          ["Escalation", "Direct to Desk"],
        ],
      },
    ],
  },

  fintech: {
    solutionBlueprint: {
      title: "Structured financial portals, lending flows, and auditable operations.",
      summary:
        "We build clear digital onboarding, loan servicing, and document intake workflows engineered with role-based access and certified payment/KYC integrations.",
      pillars: [
        "Guided multi-step digital onboarding and document uploads",
        "Lending origination, review queues, and loan servicing views",
        "API hooks for payment gateways and third-party KYC providers",
        "AI document parsing with explicit human underwriting control",
      ],
    },
    deviceShowcase: {
      eyebrow: "Lending & Financial Operations Preview",
      title: "Clear applicant onboarding paired with structured analyst workbenches.",
      description:
        "Applicants track status and upload documents from mobile or web while operations teams review structured files and payment webhooks in one place.",
      highlights: [
        "Low-friction multi-step onboarding flows",
        "Automated document completeness checks",
        "Role-scoped audit logs and webhook reconciliation",
      ],
      desktopUrl: "ops.fintech-portal.dev",
      desktopTitle: "Origination Queue & Loan Servicing",
      desktopMetrics: [
        ["Onboarding", "Guided Multi-Step"],
        ["KYC / Payments", "Provider API Hooks"],
        ["Auditability", "Role-Scoped Logs"],
      ],
      mobileLabel: "borrower-app",
      mobileRows: [
        "Submit application",
        "Upload supporting PDFs",
        "Track review status",
        "Repayment notifications",
      ],
    },
    workflowDiagram: {
      eyebrow: "Illustrative Fintech Workflow",
      title: "Digital application to verified servicing.",
      intro:
        "Automation accelerates document preparation while deterministic rules and analysts own approvals.",
      steps: [
        {
          stage: "01 Onboard",
          title: "Digital Intake",
          detail: "Applicant completes guided onboarding on web or mobile.",
        },
        {
          stage: "02 Parse",
          title: "Document Check",
          detail: "AI extracts structured fields and flags missing pages.",
        },
        {
          stage: "03 Verify",
          title: "KYC & APIs",
          detail: "Configured identity/KYC provider hooks run checks.",
        },
        {
          stage: "04 Review",
          title: "Analyst Decision",
          detail: "Operations team reviews structured summary and approves.",
        },
        {
          stage: "05 Service",
          title: "Schedule & Alerts",
          detail: "Repayment schedules and webhook receipts stay synced.",
        },
      ],
      oversightNote:
        "Compliance scope: regulatory, KYC/AML, and payment security obligations depend on jurisdiction and licensing; certified providers handle regulated verification and card tokenization.",
    },
    functionTabs: [
      {
        id: "onboarding",
        label: "Onboarding",
        headline: "Reduce application drop-off with guided digital intake.",
        description:
          "Clear progress steps, instant validation, and third-party KYC API integrations.",
        bullets: [
          "Multi-step intake forms",
          "Document upload checks",
          "KYC provider API hooks",
          "Save & resume sessions",
        ],
        mockupChrome: "onboard.flow · kyc",
        mockupStatus: "Intake Validated",
        mockupRows: [
          ["Progress", "Step 3 of 4"],
          ["Documents", "Completeness Checked"],
          ["KYC Hook", "Provider Connected"],
          ["Security", "Encrypted Transit"],
        ],
      },
      {
        id: "payments",
        label: "Payments",
        headline: "Reliable payment gateway orchestration and reconciliation.",
        description: "Connect certified gateways with idempotent webhook processing and receipts.",
        bullets: [
          "Gateway integrations",
          "Scheduled billing flows",
          "Webhook reconciliation",
          "Automated receipts",
        ],
        mockupChrome: "payments.ledger · sync",
        mockupStatus: "Webhook Verified",
        mockupRows: [
          ["Checkout", "Tokenized Gateway"],
          ["Ledger", "Idempotent Events"],
          ["Notifications", "Receipt Sent"],
          ["Exceptions", "Alert Queue"],
        ],
      },
      {
        id: "operations",
        label: "Operations",
        headline: "Equip analysts with structured summaries instead of raw PDFs.",
        description: "Speed up document review while preserving human sign-off and audit logs.",
        bullets: [
          "Underwriting review queues",
          "AI document extraction",
          "Status change alerts",
          "Exception workflows",
        ],
        mockupChrome: "ops.workbench · review",
        mockupStatus: "Human Sign-Off",
        mockupRows: [
          ["Queue", "Priority Sorted"],
          ["Extraction", "Structured JSON"],
          ["Audit Log", "Timestamped"],
          ["Approval", "Analyst Controlled"],
        ],
      },
      {
        id: "reporting",
        label: "Reporting",
        headline: "Live portfolio, application, and transaction visibility.",
        description: "Role-scoped dashboards and clean exports for leadership and finance teams.",
        bullets: [
          "Portfolio health views",
          "Disbursement tracking",
          "Collection status summaries",
          "Role-based exports",
        ],
        mockupChrome: "reports.portfolio · live",
        mockupStatus: "RBAC Scoped",
        mockupRows: [
          ["Metrics", "Origination & Servicing"],
          ["Filters", "Date · Product · Cohort"],
          ["Exports", "Structured CSV/PDF"],
          ["Access", "Role-Restricted"],
        ],
      },
    ],
  },

  hospitality: {
    solutionBlueprint: {
      title: "Direct booking engines paired with 24/7 AI guest concierge.",
      summary:
        "Help hotels, resorts, and travel operators win more direct bookings and deliver attentive pre-arrival and in-stay guest service.",
      pillars: [
        "Fast, mobile-first direct booking websites & reservation flows",
        "Real-time room/package availability and multi-property support",
        "24/7 multilingual AI concierge via web chat and WhatsApp",
        "Automated pre-arrival, check-in, and post-stay communication",
      ],
    },
    deviceShowcase: {
      eyebrow: "Direct Booking & AI Concierge Preview",
      title: "From search to check-in without OTA friction.",
      description:
        "Travelers browse rooms, customize add-ons, and book directly while your front desk automates pre-arrival instructions and in-stay requests.",
      highlights: [
        "Mobile-first room & package booking flow",
        "WhatsApp pre-arrival check-in and transfer requests",
        "Front-desk and housekeeping request routing",
      ],
      desktopUrl: "stay.resort-booking.com",
      desktopTitle: "Direct Reservation Engine & Guest Ops",
      desktopMetrics: [
        ["Availability", "Real-Time Calendar"],
        ["Guest Messaging", "Pre-Arrival + In-Stay"],
        ["AI Concierge", "24/7 Multilingual"],
      ],
      mobileLabel: "guest-concierge",
      mobileRows: [
        "Confirm room booking",
        "Digital check-in link",
        "Airport pickup request",
        "Local dining guide",
      ],
    },
    workflowDiagram: {
      eyebrow: "Illustrative Hospitality Workflow",
      title: "Direct booking to attentive in-stay experience.",
      intro: "Automate routine guest touchpoints so staff can focus on high-touch hospitality.",
      steps: [
        {
          stage: "01 Search",
          title: "Direct Discovery",
          detail: "Traveler checks dates, rooms, or packages online.",
        },
        {
          stage: "02 Book",
          title: "Instant Reservation",
          detail: "Secure payment and instant confirmation dispatched.",
        },
        {
          stage: "03 Prepare",
          title: "Pre-Arrival Flow",
          detail: "Digital check-in and transfer options sent automatically.",
        },
        {
          stage: "04 Assist",
          title: "AI Concierge",
          detail: "24/7 answers on amenities, timings, and local spots.",
        },
        {
          stage: "05 Route",
          title: "Staff Fulfillment",
          detail: "Housekeeping or front-desk requests routed immediately.",
        },
      ],
      oversightNote:
        "Hospitality balance: special requests, VIP care, and billing exceptions route directly to front-desk teams.",
    },
    functionTabs: [
      {
        id: "reservations",
        label: "Reservations",
        headline: "Convert website visitors into direct, commission-free bookings.",
        description: "Clear date selection, room comparisons, add-ons, and fast checkout.",
        bullets: [
          "Direct booking engine",
          "Dynamic rate/date rules",
          "Instant confirmations",
          "Multi-currency payments",
        ],
        mockupChrome: "booking.engine · direct",
        mockupStatus: "Availability Synced",
        mockupRows: [
          ["Search", "Dates + Guests"],
          ["Add-Ons", "Transfers · Breakfast"],
          ["Checkout", "PCI Gateway"],
          ["Confirmation", "Email + WhatsApp"],
        ],
      },
      {
        id: "front-desk",
        label: "Front Desk",
        headline: "Streamlined check-in prep and centralized guest notes.",
        description: "Keep arrival lists, special requests, and room statuses in one clear view.",
        bullets: [
          "Digital check-in forms",
          "Arrival & departure boards",
          "Guest preference notes",
          "Multi-property view",
        ],
        mockupChrome: "desk.arrivals · today",
        mockupStatus: "Check-In Ready",
        mockupRows: [
          ["Arrivals", "Pre-Checked Guests"],
          ["Requests", "Early Check-In Noted"],
          ["Room Board", "Status Synced"],
          ["PMS Sync", "API Connected"],
        ],
      },
      {
        id: "guest-exp",
        label: "Guest Experience",
        headline: "Attentive 24/7 concierge support in the guest's language.",
        description: "Answer property FAQs and capture dining or spa bookings effortlessly.",
        bullets: [
          "AI concierge on WhatsApp",
          "Multilingual responses",
          "Local recommendations",
          "In-stay upsell prompts",
        ],
        mockupChrome: "concierge.ai · whatsapp",
        mockupStatus: "Multilingual",
        mockupRows: [
          ["Language", "Auto Detected"],
          ["Knowledge", "Property Guide"],
          ["Requests", "Spa · Dining · Cab"],
          ["Handoff", "Front Desk Ready"],
        ],
      },
      {
        id: "operations",
        label: "Operations",
        headline: "Keep housekeeping, F&B, and management aligned.",
        description: "Route guest requests to the right team and track occupancy trends.",
        bullets: [
          "Housekeeping task queues",
          "F&B QR ordering links",
          "Occupancy dashboards",
          "Post-stay feedback",
        ],
        mockupChrome: "ops.housekeeping · live",
        mockupStatus: "Tasks Routed",
        mockupRows: [
          ["Housekeeping", "Room Turnovers"],
          ["Service Alerts", "Real-Time Queue"],
          ["F&B", "In-Room Ordering"],
          ["Feedback", "Post-Stay Survey"],
        ],
      },
    ],
  },

  logistics: {
    solutionBlueprint: {
      title: "Connected control towers, driver apps, and live shipment visibility.",
      summary:
        "Bridge the gap between warehouse floors, dispatchers, and drivers on the road with real-time tracking, offline-tolerant POD, and automated alerts.",
      pillars: [
        "Unified fleet, dispatch, and warehouse management dashboards",
        "Offline-tolerant iOS & Android driver apps with digital POD",
        "Automated WhatsApp/SMS milestone updates for shippers & buyers",
        "Maps, telematics, and ERP/inventory API integrations",
      ],
    },
    deviceShowcase: {
      eyebrow: "Dispatch Control Tower & Driver App Preview",
      title: "Real-time visibility from warehouse staging to doorstep POD.",
      description:
        "Dispatchers assign loads and monitor exceptions on desktop while drivers capture proof-of-delivery photos and signatures on mobile.",
      highlights: [
        "Live shipment milestone tracking portals",
        "Offline-tolerant driver status and POD capture",
        "Automated delay and delivery notifications",
      ],
      desktopUrl: "dispatch.fleetops.app",
      desktopTitle: "Fleet Dispatch & Warehouse Control",
      desktopMetrics: [
        ["Active Fleet", "Live Route Milestones"],
        ["Warehouse Ops", "Receive · Pick · Manifest"],
        ["Customer Portal", "Tracking + POD PDF"],
      ],
      mobileLabel: "driver-companion",
      mobileRows: [
        "View assigned stops",
        "Route & gate notes",
        "Capture photo + signature",
        "Sync POD automatically",
      ],
    },
    workflowDiagram: {
      eyebrow: "Illustrative Logistics Workflow",
      title: "Shipment booking to verified proof of delivery.",
      intro: "Eliminate manual status calls with event-driven tracking and notifications.",
      steps: [
        {
          stage: "01 Book",
          title: "Shipment Created",
          detail: "Order enters logistics portal or syncs from ERP.",
        },
        {
          stage: "02 Stage",
          title: "Warehouse Pick",
          detail: "Manifest scanned and staged for outbound dispatch.",
        },
        {
          stage: "03 Dispatch",
          title: "Driver Assigned",
          detail: "Trip pushed to driver mobile app with route stops.",
        },
        {
          stage: "04 Track",
          title: "Live Updates",
          detail: "Milestone alerts sent automatically to consignee.",
        },
        {
          stage: "05 Deliver",
          title: "Digital POD",
          detail: "Photo and signature synced to portal and ERP.",
        },
      ],
      oversightNote:
        "Field reliability: driver mobile apps queue status updates locally during low-signal stretches and sync cleanly once reconnected.",
    },
    functionTabs: [
      {
        id: "fleet",
        label: "Fleet",
        headline: "Monitor vehicle availability, trips, and maintenance schedules.",
        description: "Keep fleet registries, driver documents, and utilization organized.",
        bullets: [
          "Vehicle & driver registry",
          "Trip & fuel logs",
          "Maintenance alerts",
          "Compliance doc reminders",
        ],
        mockupChrome: "fleet.registry · active",
        mockupStatus: "Fleet Tracked",
        mockupRows: [
          ["Vehicles", "Active · In Service"],
          ["Documents", "Expiry Alerts"],
          ["Trips", "Distance & Stops"],
          ["Telematics", "GPS API Ready"],
        ],
      },
      {
        id: "warehouse",
        label: "Warehouse",
        headline: "Accurate receiving, bin tracking, and outbound staging.",
        description: "Keep physical warehouse counts synchronized with online systems.",
        bullets: [
          "Inbound receiving scans",
          "Bin & rack tracking",
          "Pick-pack manifests",
          "ERP inventory sync",
        ],
        mockupChrome: "wms.floor · inventory",
        mockupStatus: "Stock Synced",
        mockupRows: [
          ["Receiving", "Barcode / QR Scan"],
          ["Putaway", "Zone & Bin"],
          ["Fulfilment", "Wave Picking"],
          ["Sync", "ERP Webhook"],
        ],
      },
      {
        id: "dispatch",
        label: "Dispatch",
        headline: "Assign loads faster and spot route exceptions early.",
        description:
          "Give dispatchers clear visibility across zones, drivers, and delivery windows.",
        bullets: [
          "Zone-based load grouping",
          "Driver trip assignment",
          "Delay exception boards",
          "Route API integration",
        ],
        mockupChrome: "dispatch.board · routes",
        mockupStatus: "Loads Assigned",
        mockupRows: [
          ["Batches", "Zone + Window"],
          ["Assignment", "Driver Pushed"],
          ["Exceptions", "Delay Flagged"],
          ["Maps", "Geocoded Stops"],
        ],
      },
      {
        id: "delivery",
        label: "Delivery",
        headline: "Streamlined mobile POD and proactive customer alerts.",
        description: "Reduce support calls with self-service tracking and instant POD sharing.",
        bullets: [
          "Mobile POD capture",
          "Offline sync queue",
          "WhatsApp/SMS ETA alerts",
          "B2B tracking portal",
        ],
        mockupChrome: "delivery.pod · verified",
        mockupStatus: "POD Synced",
        mockupRows: [
          ["Capture", "Photo + Signature"],
          ["Offline", "Queued Auto-Sync"],
          ["Alerts", "Out for Delivery"],
          ["Portal", "Client Scoped"],
        ],
      },
    ],
  },

  "retail-d2c": {
    solutionBlueprint: {
      title: "High-converting storefronts connected to inventory, fulfilment, and AI support.",
      summary:
        "We build fast Shopify, WooCommerce, and headless Next.js stores paired with automated order routing, loyalty experiences, and 24/7 AI shopping assistants.",
      pillars: [
        "Sub-second mobile storefronts tuned for Core Web Vitals",
        "Automated order, warehouse inventory, and courier tracking sync",
        "AI shopping and WISMO ('where is my order?') support assistants",
        "Loyalty, retention, and GA4/Meta/Google attribution integration",
      ],
    },
    deviceShowcase: {
      eyebrow: "Storefront & Order Ops Composition",
      title: "Built to convert shoppers on mobile and keep ops effortless behind the scenes.",
      description:
        "Customers discover products, ask sizing questions, and check out in seconds while orders route automatically to fulfilment and courier tracking.",
      highlights: [
        "Fast collection filtering and mobile cart drawers",
        "AI catalog assistant and automated order status lookup",
        "Real-time inventory sync across storefront and ERP",
      ],
      desktopUrl: "store.yourbrand.com",
      desktopTitle: "Headless Storefront & Fulfilment Sync",
      desktopMetrics: [
        ["Storefront", "Shopify / Headless Next.js"],
        ["Fulfilment", "3PL + Courier Webhooks"],
        ["AI Support", "Catalog + WISMO Lookup"],
      ],
      mobileLabel: "mobile-shopping",
      mobileRows: [
        "Instant SKU search",
        "Ask AI sizing assistant",
        "One-page mobile checkout",
        "WhatsApp order tracking",
      ],
    },
    workflowDiagram: {
      eyebrow: "Illustrative Commerce Workflow",
      title: "Product discovery to fulfilment and repeat purchase.",
      intro: "Connect storefront UX, post-purchase updates, and retention into one loop.",
      steps: [
        {
          stage: "01 Discover",
          title: "Guided Browsing",
          detail: "Shopper filters catalog or asks AI shopping assistant.",
        },
        {
          stage: "02 Checkout",
          title: "Fast Conversion",
          detail: "Mobile-first cart completes via certified gateway.",
        },
        {
          stage: "03 Fulfil",
          title: "Order & Stock Sync",
          detail: "Order routes to warehouse/3PL and inventory updates.",
        },
        {
          stage: "04 Update",
          title: "Proactive Alerts",
          detail: "WhatsApp/email dispatch and tracking links sent.",
        },
        {
          stage: "05 Support",
          title: "Self-Service Care",
          detail: "AI resolves order status or return policy queries.",
        },
      ],
      oversightNote:
        "Commerce integrity: live inventory, pricing, and return eligibility are queried directly from your storefront and order APIs.",
    },
    functionTabs: [
      {
        id: "storefront",
        label: "Storefront",
        headline: "Editorial speed and clarity on every product page.",
        description:
          "Optimized Shopify, WooCommerce, or Next.js storefronts built for mobile shoppers.",
        bullets: [
          "Mobile-first PDPs",
          "Faceted collection search",
          "Slide-out cart & upsells",
          "Core Web Vitals speed",
        ],
        mockupChrome: "storefront.pdp · fast",
        mockupStatus: "CWV Tuned",
        mockupRows: [
          ["Platform", "Shopify / Headless"],
          ["Search", "Instant Filter"],
          ["Cart", "Cross-Sell Ready"],
          ["Media", "Lazy Optimized"],
        ],
      },
      {
        id: "sales",
        label: "Sales & Retention",
        headline: "Turn first-time buyers into repeat brand advocates.",
        description: "Guided product discovery, bundles, loyalty rewards, and cart recovery.",
        bullets: [
          "AI product recommendations",
          "Loyalty & rewards",
          "Cart recovery triggers",
          "Bundle & tier logic",
        ],
        mockupChrome: "retention.loyalty · crm",
        mockupStatus: "Repeat Flow",
        mockupRows: [
          ["Discovery", "AI Catalog Match"],
          ["Loyalty", "Points & Tiers"],
          ["Recovery", "WhatsApp + Email"],
          ["Attribution", "GA4 + Meta"],
        ],
      },
      {
        id: "operations",
        label: "Operations",
        headline: "Keep orders, stock, and shipping partners synchronized.",
        description: "Prevent overselling and eliminate manual order-to-courier spreadsheets.",
        bullets: [
          "Multi-warehouse stock sync",
          "Automated order routing",
          "Courier label & tracking",
          "ERP accounting sync",
        ],
        mockupChrome: "ops.fulfilment · sync",
        mockupStatus: "Inventory Live",
        mockupRows: [
          ["Stock Sync", "Real-Time Webhook"],
          ["3PL / Courier", "Auto Manifest"],
          ["Tracking", "Live Milestones"],
          ["Returns", "RMA Workflow"],
        ],
      },
      {
        id: "care",
        label: "Customer Service",
        headline: "Resolve WISMO and return policy questions around the clock.",
        description:
          "Verify order details and respond accurately with staff escalation for edge cases.",
        bullets: [
          "Live order status lookup",
          "Policy-grounded answers",
          "Exchange initiation",
          "Human desk handoff",
        ],
        mockupChrome: "support.wismo · live",
        mockupStatus: "Order Verified",
        mockupRows: [
          ["Order Lookup", "API Verified"],
          ["Policy", "Return Window Checked"],
          ["Channel", "Web + WhatsApp"],
          ["Escalation", "Support Desk"],
        ],
      },
    ],
  },

  "legal-services": {
    solutionBlueprint: {
      title: "Confidential matter management, document intelligence, and client portals.",
      summary:
        "Reduce administrative friction across intake, document classification, and client status updates while keeping legal judgment firmly with qualified professionals.",
      pillars: [
        "Matter-scoped case management and deadline tracking",
        "Permission-controlled document repositories & AI tagging",
        "Branded client portals for secure uploads and status updates",
        "Administrative AI intake triage — never automated legal advice",
      ],
    },
    deviceShowcase: {
      eyebrow: "Matter Hub & Client Portal Preview",
      title: "Organized internal case tracking paired with a transparent client portal.",
      description:
        "Legal teams track deadlines and classified documents internally while clients upload requested files and view authorized matter milestones.",
      highlights: [
        "Matter-level role and document permissions",
        "Automated client intake summaries and calendar booking",
        "Clear milestone updates reducing routine status emails",
      ],
      desktopUrl: "counsel.matter-hub.app",
      desktopTitle: "Practice Matter Board & Document Vault",
      desktopMetrics: [
        ["Case Tracking", "Milestones + Deadlines"],
        ["Document Vault", "Classified + Scoped"],
        ["Client Portal", "Uploads + Booking"],
      ],
      mobileLabel: "client-portal",
      mobileRows: [
        "Submit intake summary",
        "Upload requested PDFs",
        "View matter milestone",
        "Book attorney review",
      ],
    },
    workflowDiagram: {
      eyebrow: "Illustrative Legal Ops Workflow",
      title: "Client enquiry to organized matter file.",
      intro:
        "Administrative automation supports paralegals and attorneys without replacing legal judgment.",
      steps: [
        {
          stage: "01 Enquire",
          title: "Client Intake",
          detail: "Prospective client submits practice-area enquiry.",
        },
        {
          stage: "02 Triage",
          title: "Admin Summary",
          detail: "Intake assistant organizes non-privileged summary & books slot.",
        },
        {
          stage: "03 Upload",
          title: "Document Portal",
          detail: "Client uploads supporting files into scoped portal.",
        },
        {
          stage: "04 Classify",
          title: "AI Tagging",
          detail: "Documents are categorized and filed under the matter.",
        },
        {
          stage: "05 Advise",
          title: "Attorney Review",
          detail: "Legal professionals review, advise, and update milestones.",
        },
      ],
      oversightNote:
        "Professional responsibility: AI tools strictly assist legal professionals with administrative intake and document organization — never providing legal advice or legal decisions.",
    },
    functionTabs: [
      {
        id: "intake",
        label: "Case Intake",
        headline: "Structured enquiry capture and consultation scheduling.",
        description:
          "Gather non-privileged context and route prospective clients to the right practice group.",
        bullets: [
          "Practice-area intake forms",
          "Conflict-check prep",
          "Attorney calendar booking",
          "Legal CRM logging",
        ],
        mockupChrome: "intake.crm · triage",
        mockupStatus: "Brief Prepared",
        mockupRows: [
          ["Practice Area", "Categorized"],
          ["Consultation", "Calendar Synced"],
          ["CRM Record", "Partner Assigned"],
          ["Scope", "Admin Triage Only"],
        ],
      },
      {
        id: "documentation",
        label: "Documentation",
        headline: "Keep every contract, filing, and attachment indexed and scoped.",
        description: "Eliminate folder sprawl with matter-level permissions and AI classification.",
        bullets: [
          "Matter-scoped folders",
          "AI document classification",
          "Version & upload history",
          "Granular permissions",
        ],
        mockupChrome: "vault.docs · classified",
        mockupStatus: "Permission Scoped",
        mockupRows: [
          ["Classification", "Contract · ID · Filing"],
          ["Permissions", "Partner · Staff · Client"],
          ["Audit Log", "View & Upload History"],
          ["Encryption", "Transit & Storage"],
        ],
      },
      {
        id: "administration",
        label: "Administration",
        headline: "Track deadlines, checklists, and staff workloads cleanly.",
        description: "Standardize recurring matter stages and reduce manual follow-up overhead.",
        bullets: [
          "Matter task templates",
          "Deadline reminders",
          "Staff workload views",
          "Activity audit trails",
        ],
        mockupChrome: "practice.ops · matters",
        mockupStatus: "Deadlines Tracked",
        mockupRows: [
          ["Checklists", "Stage Templates"],
          ["Reminders", "Calendar Alerts"],
          ["Visibility", "Partner Dashboard"],
          ["Access", "Role-Authenticated"],
        ],
      },
      {
        id: "client-service",
        label: "Client Service",
        headline: "Give clients clear visibility without constant status emails.",
        description:
          "Self-service client portals for milestone updates, document requests, and booking.",
        bullets: [
          "Authorized milestone view",
          "Secure file upload requests",
          "Follow-up scheduling",
          "Automated status alerts",
        ],
        mockupChrome: "client.portal · secure",
        mockupStatus: "Matter Authorized",
        mockupRows: [
          ["Client View", "Authorized Matters Only"],
          ["Uploads", "Direct to Vault"],
          ["Scheduling", "Review Slots"],
          ["Notifications", "Milestone Updates"],
        ],
      },
    ],
  },
}
