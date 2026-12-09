import { defaultDeliverySteps, type FlagshipIndustryPageData } from "./flagship-industry-types"

export const flagshipIndustriesA: Record<
  "healthcare" | "education" | "real-estate" | "fintech",
  FlagshipIndustryPageData
> = {
  healthcare: {
    slug: "healthcare",
    name: "Healthcare",
    metaTitle: "Healthcare Technology Solutions — Patient Portals, Telehealth & AI Automation",
    metaDescription:
      "Build smarter healthcare experiences with patient management systems, telehealth platforms, doctor appointment booking, and administrative AI workflows.",
    hero: {
      headline: "Transforming Healthcare Through Intelligent Technology",
      accent: "Intelligent Technology",
      description:
        "Build smarter healthcare experiences with intelligent automation, digital patient platforms and connected healthcare solutions.",
    },
    overview: {
      eyebrow: "Healthcare Technology Solutions",
      title: "Connected patient experiences for clinics, hospitals and healthcare providers.",
      description:
        "We design and engineer digital platforms that simplify scheduling, reduce administrative overhead, and give patients clear, accessible touchpoints before and after every visit.",
      highlights: [
        {
          title: "Digital Transformation",
          detail:
            "Modernize legacy clinic workflows into cohesive web, mobile, and portal experiences.",
        },
        {
          title: "Connected Patient Journeys",
          detail: "Keep enquiry, booking, reminders, and post-visit follow-ups synchronized.",
        },
        {
          title: "Built for Care Teams",
          detail:
            "Practical software for clinics, specialty practices, and multi-location providers.",
        },
      ],
    },
    challenges: {
      eyebrow: "Challenges in Modern Healthcare",
      title: "Operational bottlenecks that strain clinical and front-desk teams.",
      intro: "Administrative friction pulls staff away from patient care.",
      items: [
        {
          title: "Patient Management",
          detail: "Records, intake forms, and visit histories scattered across disconnected tools.",
        },
        {
          title: "Appointment Scheduling",
          detail: "Manual phone bookings, double-booked slots, and high no-show rates.",
        },
        {
          title: "Patient Communication",
          detail:
            "Delayed responses to routine clinic hours, preparation, and follow-up enquiries.",
        },
        {
          title: "Administrative Workload",
          detail: "Repetitive manual entry of patient intake details and document checklists.",
        },
        {
          title: "Disconnected Healthcare Systems",
          detail: "Websites, booking calendars, billing, and EHR/EMR tools operating in silos.",
        },
      ],
    },
    solutions: {
      eyebrow: "Our Healthcare Solutions",
      title: "End-to-end software engineered for modern healthcare operations.",
      intro: "Modular platforms built around clinic workflows and patient accessibility.",
      items: [
        {
          title: "Patient Management Systems",
          detail: "Centralized intake, visit history, and care coordination workflows.",
        },
        {
          title: "Patient Portals",
          detail: "Secure web and mobile self-service for appointments, documents, and summaries.",
        },
        {
          title: "Doctor Appointment Booking",
          detail:
            "Real-time provider availability, specialty filtering, and automated slot confirmation.",
        },
        {
          title: "Telehealth Platforms",
          detail: "Browser and mobile video consultations integrated with scheduling and intake.",
        },
        {
          title: "Clinic & Hospital Management Software",
          detail: "Multi-department scheduling, staff rosters, and operational dashboards.",
        },
        {
          title: "Medical CRM Solutions",
          detail:
            "Structured enquiry tracking, referral coordination, and patient communication logs.",
        },
        {
          title: "Healthcare Website Development",
          detail: "Fast, accessible clinic websites with doctor directories and online booking.",
        },
      ],
    },
    aiSolutions: {
      eyebrow: "AI-Powered Healthcare Automation",
      title: "Administrative AI assistants that keep patient coordination responsive.",
      intro:
        "Automate scheduling, reminders, and routine administrative questions around the clock.",
      guardrailNote:
        "AI assistants are engineered strictly for administrative, scheduling, and informational workflows — never to independently diagnose conditions or prescribe treatment.",
      items: [
        {
          title: "AI Patient Enquiry Assistants",
          detail:
            "Answer clinic hours, department, location, and preparation questions from approved guides.",
        },
        {
          title: "Appointment Assistants",
          detail:
            "Check real-time doctor availability and assist patients in requesting or rescheduling slots.",
        },
        {
          title: "Patient Communication Automation",
          detail: "Automated pre-visit instructions, reminders, and post-visit check-in messages.",
        },
        {
          title: "Administrative Workflow Automation",
          detail: "Structured intake form parsing and routing to front-desk or care coordinators.",
        },
      ],
    },
    platforms: {
      eyebrow: "Digital Healthcare Platforms & Clinical Workflows",
      title: "Portals, telehealth, and coordinated clinic operations.",
      intro: "Designed for clarity across patients, doctors, and administrative staff.",
      groups: [
        {
          title: "Digital Healthcare Platforms",
          subtitle: "Role-specific interfaces for every participant.",
          items: [
            "Patient Portals",
            "Doctor Portals",
            "Telehealth Applications",
            "Healthcare Management Dashboards",
          ],
        },
        {
          title: "Clinical Workflow Optimization",
          subtitle: "Reducing manual coordination across visits.",
          items: [
            "Appointment Coordination",
            "Patient Notifications",
            "Document Workflows",
            "Follow-Up Reminders",
          ],
        },
        {
          title: "Patient Experience Standards",
          subtitle: "Accessible across devices and bandwidths.",
          items: [
            "Mobile-First Booking Flows",
            "Clear Pre-Visit Checklists",
            "Multi-Language Ready UI",
          ],
        },
      ],
    },
    functions: {
      eyebrow: "Healthcare Solutions by Function",
      title: "Supporting every layer of provider operations.",
      intro: "Purpose-built tools across front-desk and clinical administration.",
      items: [
        {
          fn: "Patient Engagement",
          detail: "Online booking, reminders, educational guides, and responsive enquiry channels.",
        },
        {
          fn: "Administration",
          detail: "Automated intake capture, document routing, and reduced manual data entry.",
        },
        {
          fn: "Clinic Operations",
          detail: "Provider schedule synchronization, room/slot allocation, and queue visibility.",
        },
        {
          fn: "Healthcare Management",
          detail:
            "Operational dashboards tracking appointment volume, utilization, and enquiry trends.",
        },
      ],
    },
    useCases: {
      eyebrow: "Healthcare Use Cases",
      title: "Illustrative workflows for patient coordination.",
      intro: "Practical scenarios showing how automation and portals work together.",
      cases: [
        {
          title: "AI-Powered Patient Appointment Assistant",
          steps: [
            "Patient submits an enquiry via web chat or WhatsApp.",
            "AI assistant shares clinic hours and basic appointment information.",
            "Available booking slots are checked through the configured scheduling system.",
            "Patient confirms an appointment request and receives instant confirmation.",
          ],
          benefit: "Fewer missed enquiries and reduced front-desk phone congestion.",
        },
        {
          title: "Automated Appointment Reminders & Rescheduling",
          steps: [
            "Upcoming visit triggers a reminder 24 hours prior via WhatsApp or SMS.",
            "Patient confirms attendance or requests a new time slot.",
            "Calendar updates automatically and notifies the clinic coordinator.",
          ],
          benefit: "Lower no-show rates without manual reminder calls.",
        },
        {
          title: "Post-Visit Patient Follow-Up Workflows",
          steps: [
            "Visit completion triggers scheduled check-in and care-instruction links.",
            "Patient feedback or follow-up questions route to the care desk.",
            "Follow-up booking links are offered automatically when needed.",
          ],
          benefit: "Consistent patient continuity across outpatient visits.",
        },
        {
          title: "Healthcare Information Assistant",
          steps: [
            "Patient asks about fasting prep, insurance acceptance, or parking.",
            "Assistant retrieves answers strictly from approved clinic documents.",
            "Complex clinical questions escalate immediately to clinical staff.",
          ],
          benefit: "Instant administrative clarity while keeping clinical decisions human.",
        },
      ],
    },
    integrations: {
      eyebrow: "Healthcare Integrations",
      title: "Connects with your scheduling, communication, and clinical systems.",
      intro: "Built around standard APIs and structured data exchange.",
      items: [
        {
          name: "Scheduling Systems",
          detail: "Real-time doctor calendars, slot rules, and multi-location availability.",
        },
        {
          name: "Communication Platforms",
          detail: "WhatsApp Business, SMS, and transactional email notifications.",
        },
        {
          name: "EHR / EMR-Compatible APIs",
          detail: "Structured patient intake and appointment sync via supported APIs.",
        },
        {
          name: "Medical CRM & APIs",
          detail: "Lead, referral, and follow-up tracking integrated with your CRM.",
        },
      ],
    },
    security: {
      eyebrow: "Data Privacy & Security",
      title: "Sensitive healthcare data handled with architectural discipline.",
      intro: "We implement strong technical safeguards tailored to your deployment scope.",
      note: "Regulatory requirements (such as HIPAA, DPDP Act, or local health data rules) depend on jurisdiction and project scope. We do not claim unverified certifications.",
      items: [
        {
          title: "Access Control",
          detail: "Authenticated sessions with strict user verification for portals.",
        },
        {
          title: "Sensitive Data Handling",
          detail: "Data minimization and scoped retention across forms and logs.",
        },
        {
          title: "Encryption Considerations",
          detail:
            "TLS in transit and encrypted storage configurations at the infrastructure layer.",
        },
        {
          title: "Role-Based Permissions",
          detail: "Separate access boundaries for patients, doctors, and clinic admins.",
        },
      ],
    },
    process: {
      title: "Our Healthcare Implementation Process",
      steps: defaultDeliverySteps,
    },
    technology: {
      title: "Healthcare Technology & Infrastructure",
      groups: [
        { category: "Web & Portals", items: ["Next.js", "React", "TypeScript", "Tailwind CSS"] },
        {
          category: "Mobile & Telehealth",
          items: ["React Native", "Flutter", "WebRTC Video APIs"],
        },
        {
          category: "Backend, AI & Cloud",
          items: ["Node.js", "Python", "PostgreSQL", "AWS", "RAG Pipelines"],
        },
      ],
    },
    faqs: {
      title: "Healthcare technology questions",
      items: [
        {
          q: "Can AI assistants diagnose symptoms or recommend medication?",
          a: "No. Our healthcare AI workflows are designed strictly for administrative support — appointment booking, clinic information, reminders, and intake triage — with immediate escalation to qualified staff.",
        },
        {
          q: "Can you integrate with our existing clinic scheduling or EHR system?",
          a: "Yes, provided the system exposes an API, HL7/FHIR interface, or webhook layer we can connect to securely.",
        },
        {
          q: "Do you build both patient mobile apps and web portals?",
          a: "Yes. Many providers launch a responsive web portal first and pair it with iOS/Android patient apps sharing the same backend.",
        },
        {
          q: "How do you handle patient data privacy?",
          a: "We implement role-based access control, encrypted transport, and data minimization, and align architecture with your legal team's jurisdictional requirements.",
        },
      ],
    },
    relatedServices: [
      {
        slug: "ai-automation",
        explanation: "Patient enquiry agents, appointment automation, and intake triage.",
      },
      {
        slug: "websites",
        explanation: "Accessible healthcare websites, doctor directories, and patient portals.",
      },
      { slug: "mobile-apps", explanation: "Telehealth video apps and mobile patient companions." },
    ],
    relatedIndustries: ["education", "fintech", "legal-services"],
    finalCta: {
      headline: "Let's build better healthcare experiences.",
      accent: "better healthcare",
      text: "Share your clinic or platform requirements. We'll help design connected patient workflows with clarity and care.",
    },
  },

  education: {
    slug: "education",
    name: "Education",
    metaTitle: "Education Technology Solutions — LMS, Admissions Automation & AI Tutors",
    metaDescription:
      "Empower educational institutions and edtech brands with LMS platforms, student portals, automated admissions, and AI learning assistants.",
    hero: {
      headline: "Building Smarter Digital Learning Experiences",
      accent: "Digital Learning",
      description:
        "Empower educational institutions with intelligent learning platforms, automated admissions and connected education technology.",
    },
    overview: {
      eyebrow: "Education Technology Solutions",
      title: "Connected platforms for institutions, academies, and edtech teams.",
      description:
        "We build unified digital ecosystems spanning admissions, course delivery, student engagement, and academic administration.",
      highlights: [
        {
          title: "Streamlined Admissions",
          detail:
            "Capture, qualify, and follow up with prospective students without manual bottlenecks.",
        },
        {
          title: "Engaging Learning Delivery",
          detail: "Modern LMS and mobile learning apps built for high completion and clarity.",
        },
        {
          title: "Operational Visibility",
          detail: "Connect student records, enrolments, assessments, and support in one place.",
        },
      ],
    },
    challenges: {
      eyebrow: "Challenges in Modern Education",
      title: "Where institutions and edtech platforms lose student momentum.",
      intro: "Disconnected systems create friction from first enquiry to graduation.",
      items: [
        {
          title: "Admissions Bottlenecks",
          detail:
            "Prospective student enquiries stall when counsellors manage follow-ups manually.",
        },
        {
          title: "Student Management",
          detail:
            "Attendance, progress, fees, and records split across spreadsheets and legacy tools.",
        },
        {
          title: "Communication Gaps",
          detail: "Students miss deadlines, schedule updates, and course announcements.",
        },
        {
          title: "Learning Engagement",
          detail:
            "Clunky portals and non-responsive interfaces discourage consistent study habits.",
        },
      ],
    },
    solutions: {
      eyebrow: "Our Education Solutions",
      title: "Complete software systems for institutions and e-learning brands.",
      intro: "Tailored platforms built around learners, faculty, and admissions teams.",
      items: [
        {
          title: "Learning Management Systems",
          detail: "Structured modules, video lessons, quizzes, and cohort progress tracking.",
        },
        {
          title: "Student Management Systems",
          detail: "Centralized student profiles, enrolment status, attendance, and records.",
        },
        {
          title: "Admission Management Platforms",
          detail: "Application portals, document checklists, review workflows, and fee links.",
        },
        {
          title: "AI Education Assistants",
          detail: "Course-grounded Q&A, admissions guidance, and study support agents.",
        },
        {
          title: "Online Examination Platforms",
          detail: "Timed assessments, question banks, and automated grading workflows.",
        },
        {
          title: "E-learning Websites",
          detail: "High-converting course catalogs, program pages, and lead capture.",
        },
        {
          title: "Education Mobile Applications",
          detail: "iOS and Android learning apps with push reminders and offline-friendly content.",
        },
        {
          title: "Student Portals",
          detail: "Self-service hubs for timetables, assignments, certificates, and support.",
        },
      ],
    },
    aiSolutions: {
      eyebrow: "AI-Powered Education",
      title: "Intelligent assistants supporting students and admissions teams.",
      intro: "Grounded in your approved curriculum and institutional policies.",
      items: [
        {
          title: "AI Tutors",
          detail:
            "Curriculum-grounded study companions helping students review concepts and practice questions.",
        },
        {
          title: "Student Support Agents",
          detail: "Instant answers on schedules, portal access, syllabus details, and deadlines.",
        },
        {
          title: "Admission Assistants",
          detail: "24/7 program guidance, eligibility checks, and counsellor call scheduling.",
        },
        {
          title: "Learning Support Automation",
          detail: "Automated progress nudges, assignment reminders, and cohort summaries.",
        },
      ],
    },
    platforms: {
      eyebrow: "Learning Platforms & Admission Automation",
      title: "Unified software across recruitment, classrooms, and student success.",
      intro: "Built to work smoothly across desktop and mobile devices.",
      groups: [
        {
          title: "Learning Management Systems",
          subtitle: "Flexible course and cohort delivery.",
          items: [
            "LMS Architecture",
            "E-learning Course Platforms",
            "Assessments & Progress Tracking",
          ],
        },
        {
          title: "Student & Admission Automation",
          subtitle: "Faster enquiry-to-enrolment pipelines.",
          items: [
            "Enquiry Management",
            "Application Processing Workflows",
            "Student Follow-Ups",
            "Admission Notifications",
          ],
        },
        {
          title: "Digital Learning Experiences",
          subtitle: "Built for daily student engagement.",
          items: ["Online Classrooms", "Student Portals", "iOS & Android Learning Apps"],
        },
      ],
    },
    functions: {
      eyebrow: "Solutions by Educational Function",
      title: "Supporting every department across the institution.",
      intro: "Role-specific workflows for staff and learners.",
      items: [
        {
          fn: "Admissions",
          detail: "Lead capture, automated counsellor routing, and application status portals.",
        },
        {
          fn: "Academics",
          detail:
            "Course publishing, live class links, grading workflows, and curriculum assistants.",
        },
        {
          fn: "Administration",
          detail: "Enrolment tracking, fee integration, document verification, and reporting.",
        },
        {
          fn: "Student Support",
          detail: "Always-on knowledge assistants and structured helpdesk escalation.",
        },
      ],
    },
    useCases: {
      eyebrow: "Education Use Cases",
      title: "Illustrative workflows across the student lifecycle.",
      intro: "Practical examples connecting admissions, LMS, and student communication.",
      cases: [
        {
          title: "Enquiry-to-Admission Automation",
          steps: [
            "Prospective student asks about program eligibility on the website.",
            "AI admission assistant answers from approved brochure docs and collects goals.",
            "Lead syncs to admissions CRM and books a counsellor call automatically.",
          ],
          benefit: "Faster response to prospective learners and higher counsellor focus.",
        },
        {
          title: "Automated Student Follow-Up",
          steps: [
            "Incomplete application triggers gentle WhatsApp and email reminders.",
            "Missing document checklist is shared with a direct upload link.",
            "Counsellor is notified as soon as the application is ready for review.",
          ],
          benefit: "Fewer abandoned applications without manual chasing.",
        },
        {
          title: "Seamless Course Enrolment",
          steps: [
            "Learner selects a course or cohort on the e-learning website.",
            "Payment gateway confirms enrolment and provisions LMS access immediately.",
            "Welcome orientation and timetable notifications are sent automatically.",
          ],
          benefit: "Zero manual account provisioning delays.",
        },
        {
          title: "Course-Grounded Learning Support",
          steps: [
            "Student asks a question inside a lesson module.",
            "AI tutor references the lesson transcript and approved study notes.",
            "Unresolved questions route to faculty office hours.",
          ],
          benefit: "Continuous study support between live sessions.",
        },
      ],
    },
    integrations: {
      eyebrow: "Education Platform Integrations",
      title: "Connected with video, payment, and institutional tools.",
      intro: "API-first integrations tailored to your existing stack.",
      items: [
        {
          name: "LMS Platforms",
          detail: "Custom LMS modules or integrations with existing course repositories.",
        },
        {
          name: "Payment Systems",
          detail: "Tuition, cohort fees, and subscription billing via Stripe or Razorpay.",
        },
        {
          name: "Video Conferencing",
          detail: "Live classroom links, attendance sync, and recording libraries.",
        },
        {
          name: "Education CRM",
          detail: "Unified prospective student tracking from ad click to enrolment.",
        },
      ],
    },
    security: {
      eyebrow: "Student Data & Platform Security",
      title: "Protecting learner records and assessment integrity.",
      intro: "Role-scoped access across students, faculty, and administrators.",
      items: [
        {
          title: "Role-Based Access",
          detail: "Strict separation between student, instructor, and admin permissions.",
        },
        {
          title: "Protected Student Records",
          detail: "Encrypted transit and secure storage for personal and academic data.",
        },
        {
          title: "Assessment Controls",
          detail: "Timed exam sessions, randomized question pools, and audit logs.",
        },
        {
          title: "Consent & Privacy",
          detail: "Aligned with institutional data handling policies and regional privacy rules.",
        },
      ],
    },
    process: {
      title: "Our Education Implementation Process",
      steps: defaultDeliverySteps,
    },
    technology: {
      title: "Education Technology & Infrastructure",
      groups: [
        {
          category: "Web & LMS",
          items: ["Next.js", "React", "TypeScript", "Sanity / Headless CMS"],
        },
        { category: "Mobile Learning", items: ["React Native", "Expo", "Flutter"] },
        {
          category: "Backend, AI & Video",
          items: ["Node.js", "Python", "PostgreSQL", "RAG + pgvector", "Video APIs"],
        },
      ],
    },
    faqs: {
      title: "Education technology questions",
      items: [
        {
          q: "Can you build a custom LMS instead of using an off-the-shelf tool?",
          a: "Yes. We build custom LMS and cohort platforms when off-the-shelf tools limit your branding, pricing model, interactive workflows, or mobile experience.",
        },
        {
          q: "Can the AI tutor be restricted strictly to our course material?",
          a: "Yes. We ground the assistant on your indexed curriculum and study guides so it answers from approved material rather than open-ended speculation.",
        },
        {
          q: "Do you support online fee payments and instalment workflows?",
          a: "Yes. We integrate payment gateways for one-time course purchases, cohorts, and recurring tuition schedules.",
        },
      ],
    },
    relatedServices: [
      {
        slug: "ai-automation",
        explanation: "Admission assistants, student enquiry automation, and curriculum tutors.",
      },
      {
        slug: "websites",
        explanation: "E-learning websites, course catalogs, and institutional portals.",
      },
      { slug: "mobile-apps", explanation: "iOS and Android learning apps and student portals." },
    ],
    relatedIndustries: ["healthcare", "retail-d2c", "legal-services"],
    finalCta: {
      headline: "Let's build the future of learning.",
      accent: "future of learning",
      text: "Tell us about your institution or edtech product. We'll help design connected admissions and learning experiences.",
    },
  },

  "real-estate": {
    slug: "real-estate",
    name: "Real Estate",
    metaTitle: "Real Estate Software & AI Automation — Property Platforms & CRMs",
    metaDescription:
      "Simplify property management, automate buyer lead qualification, and build connected property listing websites, real estate CRMs, and mobile apps.",
    hero: {
      headline: "Smarter Real Estate Operations Through Technology",
      accent: "Through Technology",
      description:
        "Simplify property management, automate lead management and build connected digital experiences for modern real estate businesses.",
    },
    overview: {
      eyebrow: "Real Estate Technology Solutions",
      title: "Connected discovery, lead qualification, and property operations.",
      description:
        "We build fast property platforms, tailored CRMs, and AI enquiry assistants that turn high-intent buyers and tenants into scheduled site visits.",
      highlights: [
        {
          title: "Property Discovery",
          detail:
            "Map-first search, high-resolution galleries, and instant floorplan/location filtering.",
        },
        {
          title: "Automated Lead Handling",
          detail: "Respond to portal, website, and WhatsApp enquiries in seconds.",
        },
        {
          title: "Unified Operations",
          detail: "Keep listings, agent assignments, viewings, and tenant workflows synchronized.",
        },
      ],
    },
    challenges: {
      eyebrow: "Challenges in Real Estate",
      title: "Where property teams lose qualified buyers and operational time.",
      intro: "High-value property enquiries go cold quickly when coordination is manual.",
      items: [
        {
          title: "Lead Management",
          detail:
            "Enquiries from ads, portals, and WhatsApp arrive across silos without fast routing.",
        },
        {
          title: "Property Discovery",
          detail:
            "Slow listing websites and poor mobile filters frustrate buyers browsing on the move.",
        },
        {
          title: "Follow-Ups",
          detail:
            "Sales reps struggle to maintain consistent follow-ups across dozens of active prospects.",
        },
        {
          title: "Sales Coordination",
          detail: "Site visit scheduling and agent availability require endless phone tag.",
        },
        {
          title: "Property Operations",
          detail:
            "Listings, availability, and tenant/maintenance records updated manually in spreadsheets.",
        },
      ],
    },
    solutions: {
      eyebrow: "Our Real Estate Solutions",
      title: "Digital platforms built for developers, brokerages, and property managers.",
      intro: "From public listing portals to internal CRM and field agent apps.",
      items: [
        {
          title: "Real Estate Websites",
          detail:
            "High-speed project showcases and brokerage sites engineered for local SEO and leads.",
        },
        {
          title: "Property Listing Platforms",
          detail:
            "Filterable residential and commercial marketplaces with map search and saved views.",
        },
        {
          title: "Property Management Software",
          detail: "Unit inventory, lease tracking, maintenance tickets, and owner portals.",
        },
        {
          title: "Real Estate CRM Development",
          detail:
            "Custom pipelines tracking buyer preferences, site visits, and broker assignments.",
        },
        {
          title: "Real Estate Mobile Applications",
          detail: "Buyer discovery apps and field agent companions for on-site check-ins.",
        },
      ],
    },
    aiSolutions: {
      eyebrow: "AI-Powered Real Estate Automation",
      title: "Capture, qualify, and book property viewings around the clock.",
      intro: "Give every prospect instant answers and tailored unit matches.",
      items: [
        {
          title: "AI Property Assistants",
          detail:
            "Answer floorplan, pricing band, neighborhood, and amenity questions from approved project docs.",
        },
        {
          title: "Lead Qualification Agents",
          detail:
            "Capture budget, preferred location, timeline, and financing readiness conversationally.",
        },
        {
          title: "Property Enquiry Chatbots",
          detail: "Engage website and WhatsApp visitors immediately outside office hours.",
        },
        {
          title: "Automated Follow-Ups",
          detail:
            "Send brochure PDFs, site-visit reminders, and similar listing updates automatically.",
        },
      ],
    },
    platforms: {
      eyebrow: "Property Platforms, CRM & Management",
      title: "Every workflow from first click to property handover.",
      intro: "Structured software connecting marketing, sales, and property management.",
      groups: [
        {
          title: "Property Platforms & Apps",
          subtitle: "Interactive discovery for buyers and tenants.",
          items: [
            "Map & Neighborhood Search",
            "Saved Properties & Comparisons",
            "Virtual Tour & Floorplan Views",
          ],
        },
        {
          title: "Real Estate CRM & Lead Management",
          subtitle: "Zero leaked enquiries.",
          items: [
            "Multi-Channel Lead Capture",
            "Territory & Project Lead Routing",
            "Automated Qualification",
            "WhatsApp & Email Follow-Up",
          ],
        },
        {
          title: "Property Management Solutions",
          subtitle: "Organized post-sale and rental ops.",
          items: [
            "Live Unit Inventory & Listings",
            "Enquiry & Tenant Tracking",
            "Maintenance & Inspection Ops",
          ],
        },
      ],
    },
    functions: {
      eyebrow: "Solutions by Business Function",
      title: "Aligned with how real estate teams operate.",
      intro: "Clear visibility across marketing, sales, and management.",
      items: [
        {
          fn: "Sales",
          detail:
            "Qualified buyer briefs, instant site-visit booking, and CRM pipeline automation.",
        },
        {
          fn: "Marketing",
          detail: "Fast project landing pages, UTM attribution, and local search visibility.",
        },
        {
          fn: "Property Management",
          detail: "Unit availability, lease milestones, and maintenance request workflows.",
        },
        {
          fn: "Customer Support",
          detail: "24/7 project Q&A and structured handover/post-possession support.",
        },
      ],
    },
    useCases: {
      eyebrow: "Real Estate Use Cases",
      title: "Illustrative workflows for property sales and management.",
      intro: "Practical scenarios connecting listings, AI qualification, and agent calendars.",
      cases: [
        {
          title: "Property Enquiry to Scheduled Viewing",
          steps: [
            "Buyer clicks an ad or browses a project listing and opens chat/WhatsApp.",
            "AI assistant confirms unit type, budget range, and preferred viewing day.",
            "Available site-visit slot is booked on the assigned sales advisor's calendar.",
          ],
          benefit: "Prospects book viewings while interest is highest.",
        },
        {
          title: "Automated Lead Qualification & Assignment",
          steps: [
            "Enquiry arrives from website form or property portal webhook.",
            "System checks for duplicate contacts, scores intent, and assigns by project/location.",
            "Sales rep receives a structured WhatsApp/CRM notification with buyer criteria.",
          ],
          benefit: "Faster speed-to-lead and balanced territory routing.",
        },
        {
          title: "Guided Property Recommendations",
          steps: [
            "Buyer specifies bedrooms, commute preference, and possession timeline.",
            "Assistant filters live inventory and shares matching units with brochures.",
          ],
          benefit: "Shorter discovery time for buyers and higher-intent viewings.",
        },
        {
          title: "Post-Enquiry Follow-Up Automation",
          steps: [
            "Prospect receives tailored project walkthrough after initial enquiry.",
            "Pre-visit location pin and reminder trigger automatically before the viewing.",
          ],
          benefit: "Higher site-visit show rates without manual rep chasing.",
        },
      ],
    },
    integrations: {
      eyebrow: "Real Estate Integrations",
      title: "Connected with maps, CRMs, and marketing channels.",
      intro: "Keep listing inventory and lead attribution unified.",
      items: [
        {
          name: "CRM Systems",
          detail: "Two-way sync with custom or third-party real estate CRMs.",
        },
        {
          name: "Maps & Location APIs",
          detail: "Interactive neighborhood pins, transit proximity, and commute overlays.",
        },
        {
          name: "Communication Channels",
          detail: "WhatsApp Business, SMS reminders, and email nurture.",
        },
        {
          name: "Marketing Platforms",
          detail: "GA4, Meta, and Google Ads conversion tracking tied to qualified viewings.",
        },
      ],
    },
    security: {
      eyebrow: "Data Management & Security",
      title: "Protecting client enquiries, broker records, and property data.",
      intro: "Structured access across internal sales teams and external partners.",
      items: [
        {
          title: "Role-Based Access",
          detail: "Separate permissions for brokers, project managers, and admins.",
        },
        {
          title: "Lead Data Protection",
          detail: "Encrypted storage and controlled export permissions for buyer lists.",
        },
        {
          title: "Audit Trails",
          detail: "Track listing updates, lead reassignments, and document uploads.",
        },
        {
          title: "Reliable Hosting",
          detail: "High-availability web infrastructure ready for campaign traffic spikes.",
        },
      ],
    },
    process: {
      title: "Our Real Estate Implementation Process",
      steps: defaultDeliverySteps,
    },
    technology: {
      title: "Real Estate Technology & Infrastructure",
      groups: [
        {
          category: "Web & Portals",
          items: ["Next.js", "React", "TypeScript", "Mapbox / Google Maps APIs"],
        },
        { category: "Mobile Apps", items: ["React Native", "Flutter"] },
        {
          category: "CRM, AI & Cloud",
          items: ["Node.js", "Python", "PostgreSQL", "WhatsApp API", "AWS"],
        },
      ],
    },
    faqs: {
      title: "Real Estate technology questions",
      items: [
        {
          q: "Can you integrate our website with an existing real estate CRM?",
          a: "Yes. We connect enquiry forms, AI qualification chats, and ad landing pages directly to your CRM via API or webhooks.",
        },
        {
          q: "Can buyers filter properties by map, budget, and unit configuration?",
          a: "Yes. We build fast map-and-facet search interfaces tailored to residential, commercial, or rental inventories.",
        },
        {
          q: "How does WhatsApp automation work for site visits?",
          a: "Prospects can enquire, receive project brochures, pick a viewing slot, and receive location pins and reminders directly via WhatsApp Business.",
        },
      ],
    },
    relatedServices: [
      {
        slug: "ai-automation",
        explanation: "AI lead qualification agents, WhatsApp triage, and automated follow-ups.",
      },
      {
        slug: "websites",
        explanation: "High-speed property listing websites and project landing pages.",
      },
      { slug: "mobile-apps", explanation: "Buyer discovery apps and field agent companion tools." },
    ],
    relatedIndustries: ["fintech", "hospitality", "legal-services"],
    finalCta: {
      headline: "Let's build smarter real estate solutions.",
      accent: "smarter real estate",
      text: "Tell us about your listings, CRM, or lead workflow. We'll help design connected property software that converts.",
    },
  },

  fintech: {
    slug: "fintech",
    name: "Fintech",
    metaTitle: "Fintech Software Development — Financial Platforms, Lending & AI Workflows",
    metaDescription:
      "Develop connected financial applications, digital lending platforms, loan management systems, and automated onboarding & document workflows.",
    hero: {
      headline: "Powering Financial Innovation with Intelligent Technology",
      accent: "Intelligent Technology",
      description:
        "Develop connected financial platforms, automate operational workflows and create secure digital financial experiences.",
    },
    overview: {
      eyebrow: "Financial Technology Solutions",
      title: "Structured, auditable software for modern financial operations.",
      description:
        "We engineer web and mobile financial applications, lending workflows, and reporting dashboards designed around clarity, access control, and operational reliability.",
      highlights: [
        {
          title: "Streamlined Onboarding",
          detail:
            "Guide applicants through multi-step verification and document submission cleanly.",
        },
        {
          title: "Connected Systems",
          detail: "Unify customer portals, underwriting/ops queues, and payment status.",
        },
        {
          title: "Operational Automation",
          detail:
            "Reduce manual document checks and status follow-ups with structured AI assistance.",
        },
      ],
    },
    challenges: {
      eyebrow: "Challenges in Financial Services",
      title: "Operational friction across onboarding, verification, and reporting.",
      intro: "Manual handoffs slow down approvals and obscure portfolio visibility.",
      items: [
        {
          title: "Manual Verification",
          detail:
            "Operations teams manually reviewing uploaded statements, IDs, and application forms.",
        },
        {
          title: "Customer Onboarding",
          detail: "High drop-off during lengthy, confusing multi-page financial applications.",
        },
        {
          title: "Payment Workflows",
          detail:
            "Disconnected reconciliation across gateways, schedules, and customer notifications.",
        },
        {
          title: "Reporting Overhead",
          detail:
            "Teams exporting CSVs across tools to assemble portfolio and transaction summaries.",
        },
        {
          title: "Disconnected Financial Systems",
          detail: "CRM, origination, servicing, and support tools lacking synchronized status.",
        },
      ],
    },
    solutions: {
      eyebrow: "Our Fintech Solutions",
      title: "Custom financial software built around your product and operations.",
      intro: "Clear user interfaces paired with structured backend workflows.",
      items: [
        {
          title: "Financial Applications",
          detail: "Customer-facing web and mobile apps for account access, tracking, and requests.",
        },
        {
          title: "Digital Lending Platforms",
          detail: "End-to-end borrower origination, eligibility steps, and application tracking.",
        },
        {
          title: "Loan Management Systems",
          detail: "Repayment schedules, servicing dashboards, status workflows, and notifications.",
        },
        {
          title: "Financial CRM Systems",
          detail: "Lead, advisor, and applicant pipeline management with full activity history.",
        },
        {
          title: "Financial Reporting Dashboards",
          detail:
            "Real-time operational views across applications, disbursements, and collections.",
        },
        {
          title: "Transaction Management Systems",
          detail: "Structured ledger views, webhook reconciliation, and exception queues.",
        },
      ],
    },
    aiSolutions: {
      eyebrow: "AI & Intelligent Financial Automation",
      title: "Supporting operations teams with faster document and query handling.",
      intro:
        "AI assists with structured intake and customer support while humans retain approval authority.",
      items: [
        {
          title: "Customer Support Automation",
          detail:
            "Answer product, repayment schedule, and documentation questions from approved policies.",
        },
        {
          title: "Document Processing",
          detail: "Extract structured fields from uploaded PDFs and flag missing pages for review.",
        },
        {
          title: "Workflow Assistants",
          detail:
            "Summarize applicant files and prepare structured checklists for operations analysts.",
        },
      ],
    },
    platforms: {
      eyebrow: "Financial Platforms, Payments & Lending",
      title: "Core modules engineered for reliability and clarity.",
      intro: "Modular architecture supporting growth from MVP to multi-product scale.",
      groups: [
        {
          title: "Digital Banking & Financial Platforms",
          subtitle: "Intuitive portals for clients and advisors.",
          items: [
            "Customer Self-Service Portals",
            "Advisor & Ops Workbenches",
            "Portfolio & Account Views",
          ],
        },
        {
          title: "Payment & Transaction Solutions",
          subtitle: "Clean gateway and ledger orchestration.",
          items: [
            "Payment Gateway Integrations",
            "Webhook Reconciliation",
            "Automated Payment Notifications",
          ],
        },
        {
          title: "Lending & Loan Management Systems",
          subtitle: "Structured origination to servicing.",
          items: [
            "Digital Application Flows",
            "Underwriting Review Queues",
            "Repayment & Servicing Dashboards",
          ],
        },
      ],
    },
    functions: {
      eyebrow: "Solutions by Financial Function",
      title: "Purpose-built capabilities across the financial lifecycle.",
      intro: "Aligned with onboarding, operations, and leadership visibility.",
      items: [
        {
          fn: "Onboarding",
          detail: "Guided multi-step intake, document uploads, and third-party KYC provider hooks.",
        },
        {
          fn: "Payments",
          detail: "Gateway integration, scheduled billing, and clean transaction status tracking.",
        },
        {
          fn: "Operations",
          detail: "Review queues, exception handling, and automated applicant status alerts.",
        },
        {
          fn: "Reporting",
          detail: "Role-scoped analytics dashboards and structured audit exports.",
        },
      ],
    },
    useCases: {
      eyebrow: "Fintech Use Cases",
      title: "Illustrative workflows for financial operations.",
      intro: "Practical examples showing how portals, APIs, and AI work together.",
      cases: [
        {
          title: "Digital Onboarding & Document Intake",
          steps: [
            "Applicant completes a guided mobile/web onboarding flow.",
            "Uploaded documents are parsed for completeness and passed to configured KYC APIs.",
            "Verified applications move to the operations review queue automatically.",
          ],
          benefit: "Lower onboarding drop-off and cleaner files for reviewers.",
        },
        {
          title: "Application Status Workflows",
          steps: [
            "Application stage changes in the loan or service management system.",
            "Customer receives automated status updates via portal, email, or WhatsApp.",
          ],
          benefit: "Fewer repetitive 'what is my status?' support tickets.",
        },
        {
          title: "Financial Document Processing",
          steps: [
            "Supporting statements or forms are uploaded into an application.",
            "Extraction pipeline structures key figures and highlights discrepancies for analyst review.",
          ],
          benefit: "Faster analyst preparation with human sign-off preserved.",
        },
        {
          title: "Transaction & Repayment Notifications",
          steps: [
            "Upcoming due date or payment webhook event triggers in the backend.",
            "Customer receives clear receipt or reminder with a direct payment link.",
          ],
          benefit: "Consistent communication and cleaner payment reconciliation.",
        },
      ],
    },
    integrations: {
      eyebrow: "Financial Platform Integrations",
      title: "Built to connect with payment, identity, and financial APIs.",
      intro: "Clean server-side integration layers with validation and logging.",
      items: [
        {
          name: "Payment Gateways",
          detail: "Stripe, Razorpay, and regional payment processors via verified webhooks.",
        },
        {
          name: "KYC Providers",
          detail: "Integration hooks for third-party identity and document verification APIs.",
        },
        {
          name: "Financial APIs",
          detail:
            "Accounting, banking/aggregator feeds, and credit bureau connectors where licensed.",
        },
        {
          name: "CRM & Support Tools",
          detail: "Sync applicant milestones and support context securely.",
        },
      ],
    },
    security: {
      eyebrow: "Security, Privacy & Compliance Considerations",
      title: "Engineering discipline for sensitive financial workflows.",
      intro:
        "We design authentication, access control, and auditability into the core architecture.",
      note: "Regulatory requirements (including KYC/AML, PCI-DSS, RBI, or regional rules) depend on jurisdiction, licensing, and project scope. KYC/AML and payment security are handled as integration and implementation considerations with certified providers rather than unverified compliance guarantees.",
      items: [
        {
          title: "Access Control & RBAC",
          detail: "Strict role-based permissions separating customers, analysts, and admins.",
        },
        {
          title: "Data & Secret Hygiene",
          detail: "Encrypted transport, server-side secret handling, and parameterized queries.",
        },
        {
          title: "Auditability",
          detail: "Structured activity logs for status changes, approvals, and API events.",
        },
        {
          title: "Provider-Backed Payments",
          detail: "Tokenized payment flows delegated to certified payment gateways.",
        },
      ],
    },
    process: {
      title: "Our Fintech Implementation Process",
      steps: defaultDeliverySteps,
    },
    technology: {
      title: "Fintech Technology & Infrastructure",
      groups: [
        { category: "Web & Portals", items: ["Next.js", "React", "TypeScript"] },
        { category: "Mobile Apps", items: ["React Native", "Flutter"] },
        {
          category: "Backend, Data & Cloud",
          items: ["Node.js", "Python", "PostgreSQL", "Redis", "AWS"],
        },
      ],
    },
    faqs: {
      title: "Fintech technology questions",
      items: [
        {
          q: "How do you approach KYC/AML and payment compliance?",
          a: "Regulatory obligations depend on your jurisdiction and licensing. We integrate with certified payment gateways and third-party KYC/AML APIs while engineering strict access controls, encryption, and audit trails in your application layer.",
        },
        {
          q: "Can you build a custom lending or loan management platform?",
          a: "Yes. We build borrower onboarding portals, underwriting review workbenches, and loan servicing dashboards tailored to your exact product rules.",
        },
        {
          q: "Can AI be used safely in financial workflows?",
          a: "Yes — when scoped to document extraction, internal analyst summaries, and policy-grounded customer support, while keeping underwriting and financial approvals under explicit human and deterministic rule control.",
        },
      ],
    },
    relatedServices: [
      {
        slug: "ai-automation",
        explanation: "Document processing, intake triage, and customer support automation.",
      },
      {
        slug: "websites",
        explanation: "Trust-focused financial portals, product sites, and onboarding flows.",
      },
      {
        slug: "mobile-apps",
        explanation: "Financial applications, lending platforms, and customer dashboards.",
      },
    ],
    relatedIndustries: ["real-estate", "legal-services", "retail-d2c"],
    finalCta: {
      headline: "Let's build your financial technology solution.",
      accent: "financial technology",
      text: "Share your product scope and compliance context. We'll help architect a secure, maintainable financial platform.",
    },
  },
}
