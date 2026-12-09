import { defaultDeliverySteps, type FlagshipIndustryPageData } from "./flagship-industry-types"

export const flagshipIndustriesB: Record<
  "hospitality" | "logistics" | "retail-d2c" | "legal-services",
  FlagshipIndustryPageData
> = {
  hospitality: {
    slug: "hospitality",
    name: "Travel & Hospitality",
    metaTitle: "Travel & Hospitality Software — Booking Engines & AI Guest Concierge",
    metaDescription:
      "Enhance guest experiences with hotel booking websites, travel reservation platforms, hospitality management software, and AI concierge assistants.",
    hero: {
      headline: "Creating Smarter Travel & Hospitality Experiences",
      accent: "Travel & Hospitality",
      description:
        "Enhance guest experiences through intelligent booking systems, connected hospitality platforms and automated customer interactions.",
    },
    overview: {
      eyebrow: "Travel & Hospitality Technology Solutions",
      title: "Direct bookings, connected operations, and attentive guest journeys.",
      description:
        "We build fast reservation websites, mobile guest companions, and AI concierge workflows that reduce OTA dependency and elevate service from pre-arrival to checkout.",
      highlights: [
        {
          title: "Direct Booking Growth",
          detail: "High-speed, mobile-first booking flows designed to convert direct guests.",
        },
        {
          title: "Connected Operations",
          detail: "Synchronize reservations, front desk, housekeeping, and guest requests.",
        },
        {
          title: "24/7 Guest Support",
          detail: "Multilingual AI concierge and automated pre-arrival notifications.",
        },
      ],
    },
    challenges: {
      eyebrow: "Challenges in Hospitality",
      title: "Where hotels and travel brands lose bookings and guest satisfaction.",
      intro: "Disconnected reservation and communication tools strain lean hospitality teams.",
      items: [
        {
          title: "Reservations Friction",
          detail:
            "Slow booking engines and confusing mobile checkout drive travelers back to OTAs.",
        },
        {
          title: "Guest Communication",
          detail:
            "Delayed replies to check-in times, airport transfers, and local recommendations.",
        },
        {
          title: "Operational Coordination",
          detail: "Front desk, housekeeping, and F&B teams coordinating updates manually.",
        },
        {
          title: "Customer Support Volume",
          detail:
            "Repetitive modification, cancellation, and policy enquiries during peak seasons.",
        },
      ],
    },
    solutions: {
      eyebrow: "Our Hospitality Solutions",
      title: "Connected platforms for hotels, resorts, and travel operators.",
      intro: "Built to unify direct bookings, property ops, and guest communication.",
      items: [
        {
          title: "Hotel Booking Websites",
          detail:
            "Editorial property showcases with real-time room availability and direct checkout.",
        },
        {
          title: "Travel Booking Platforms",
          detail: "Multi-destination itinerary, package, and activity reservation portals.",
        },
        {
          title: "Online Reservation Systems",
          detail: "Custom availability calendars, rate rules, and instant confirmation workflows.",
        },
        {
          title: "Hotel Management Software",
          detail: "Front-desk dashboards, room status tracking, and multi-property reporting.",
        },
        {
          title: "Travel Mobile Applications",
          detail: "Guest apps for mobile check-in, digital itineraries, and in-stay requests.",
        },
      ],
    },
    aiSolutions: {
      eyebrow: "AI-Powered Guest Experiences",
      title: "Responsive concierge and booking assistance across channels.",
      intro: "Help guests plan, book, and enjoy their stay without waiting on hold.",
      items: [
        {
          title: "AI Concierge Assistants",
          detail:
            "Answer amenities, dining, local transport, and policy questions in natural language.",
        },
        {
          title: "Booking Assistants",
          detail: "Guide travelers to suitable rooms or packages and check real-time availability.",
        },
        {
          title: "Guest Enquiry Agents",
          detail: "Handle pre-arrival requests, early check-in notes, and transfer coordination.",
        },
        {
          title: "Guest Support Chatbots",
          detail:
            "Resolve routine itinerary and booking modification questions with staff escalation.",
        },
      ],
    },
    platforms: {
      eyebrow: "Booking, Guest Automation & Management",
      title: "Unified tools for reservations, front desk, and guest care.",
      intro: "Streamlined software that keeps every stay organized.",
      groups: [
        {
          title: "Booking & Reservation Platforms",
          subtitle: "Built for direct conversion.",
          items: [
            "Real-Time Room & Package Search",
            "Dynamic Add-Ons & Upsells",
            "Secure Payment Checkout",
          ],
        },
        {
          title: "Guest Management & Automation",
          subtitle: "Timely touchpoints before and during stays.",
          items: [
            "Pre-Arrival Guest Communication",
            "Automated Booking Notifications",
            "Post-Stay Feedback Follow-Ups",
          ],
        },
        {
          title: "Hospitality Management Systems",
          subtitle: "Clear operational coordination.",
          items: [
            "Reservation & Room Boards",
            "Housekeeping & Request Queues",
            "Multi-Property Admin Views",
          ],
        },
      ],
    },
    functions: {
      eyebrow: "Solutions by Business Function",
      title: "Supporting every hospitality team.",
      intro: "From online discovery to checkout.",
      items: [
        {
          fn: "Reservations",
          detail:
            "Direct booking engine, availability sync, and automated confirmation emails/WhatsApp.",
        },
        {
          fn: "Front Desk",
          detail:
            "Streamlined guest check-in records, special requests, and room assignment views.",
        },
        {
          fn: "Guest Experience",
          detail: "24/7 AI concierge, local guides, and fast in-stay service requests.",
        },
        {
          fn: "Operations",
          detail: "Housekeeping coordination, F&B ordering integrations, and occupancy reporting.",
        },
      ],
    },
    useCases: {
      eyebrow: "Travel & Hospitality Use Cases",
      title: "Illustrative workflows across the guest journey.",
      intro: "Practical examples connecting direct bookings and guest messaging.",
      cases: [
        {
          title: "Direct Booking to Confirmation",
          steps: [
            "Traveler searches dates and room preferences on the hotel website.",
            "Booking engine verifies availability and processes secure payment.",
            "Instant confirmation, invoice, and calendar summary trigger via email and WhatsApp.",
          ],
          benefit: "Higher direct booking completion with zero manual confirmation delays.",
        },
        {
          title: "Automated Pre-Arrival Communication",
          steps: [
            "48 hours before check-in, guest receives digital check-in and arrival instructions.",
            "Guest selects airport pickup or dining preferences from a mobile link.",
          ],
          benefit: "Smoother arrivals and tailored upsell opportunities.",
        },
        {
          title: "Check-In & In-Stay Assistance",
          steps: [
            "Guest messages the AI concierge on WhatsApp for Wi-Fi, spa hours, or extra towels.",
            "Routine answers are served instantly; service requests route straight to housekeeping.",
          ],
          benefit: "Faster guest service while reducing front-desk phone volume.",
        },
        {
          title: "24/7 Multilingual Guest Support",
          steps: [
            "International guest asks about cancellation terms or itinerary changes.",
            "Assistant responds in the guest's language from approved property policies.",
          ],
          benefit: "Consistent hospitality across time zones.",
        },
      ],
    },
    integrations: {
      eyebrow: "Hospitality Integrations",
      title: "Connects with booking engines, payments, and guest messaging.",
      intro: "API-first connectors tailored to your property stack.",
      items: [
        {
          name: "Booking Engines & PMS",
          detail: "Sync availability, rates, and reservations via supported APIs.",
        },
        {
          name: "Payment Systems",
          detail: "Multi-currency deposits, full checkouts, and refund webhooks.",
        },
        {
          name: "Hospitality CRM",
          detail: "Track repeat guests, preferences, and corporate/group enquiries.",
        },
        {
          name: "Communication APIs",
          detail: "WhatsApp Business, SMS, and transactional email notifications.",
        },
      ],
    },
    security: {
      eyebrow: "Customer Data & Security",
      title: "Protecting guest records and payment interactions.",
      intro: "Structured privacy and security controls across web and mobile.",
      items: [
        {
          title: "Payment Security",
          detail: "Card processing delegated to certified, PCI-DSS compliant gateways.",
        },
        {
          title: "Guest Data Privacy",
          detail: "Consent-aware messaging and role-scoped access to reservation records.",
        },
        {
          title: "Multi-Property Access",
          detail: "Separate permissions for property managers, front desk, and corporate admins.",
        },
        {
          title: "Reliable Uptime",
          detail: "Fast, resilient cloud hosting built for seasonal travel spikes.",
        },
      ],
    },
    process: {
      title: "Our Hospitality Implementation Process",
      steps: defaultDeliverySteps,
    },
    technology: {
      title: "Hospitality Technology & Infrastructure",
      groups: [
        { category: "Web & Booking", items: ["Next.js", "React", "TypeScript", "Headless CMS"] },
        { category: "Mobile Guest Apps", items: ["React Native", "Flutter"] },
        {
          category: "Backend, AI & Cloud",
          items: ["Node.js", "Python", "PostgreSQL", "WhatsApp API", "AWS"],
        },
      ],
    },
    faqs: {
      title: "Travel & Hospitality questions",
      items: [
        {
          q: "Can you integrate with our existing PMS or channel manager?",
          a: "Yes. Provided your PMS or channel manager offers an API or webhook interface, we can sync availability, rates, and bookings.",
        },
        {
          q: "Can we support multiple properties or destinations in one platform?",
          a: "Yes. We build multi-property booking portals with centralized administration and property-level branding.",
        },
        {
          q: "How does an AI concierge help our front desk?",
          a: "It handles routine property, check-in, and local questions 24/7 and routes actionable requests directly to the right staff queue.",
        },
      ],
    },
    relatedServices: [
      {
        slug: "ai-automation",
        explanation: "AI concierge assistants, booking bots, and pre-arrival automation.",
      },
      { slug: "websites", explanation: "High-converting hotel and travel booking websites." },
      {
        slug: "mobile-apps",
        explanation: "Guest mobile apps for check-in, itineraries, and in-stay requests.",
      },
    ],
    relatedIndustries: ["retail-d2c", "real-estate", "logistics"],
    finalCta: {
      headline: "Let's transform guest experiences.",
      accent: "guest experiences",
      text: "Share your property or travel platform goals. We'll help build direct booking and AI concierge systems.",
    },
  },

  logistics: {
    slug: "logistics",
    name: "Logistics",
    metaTitle: "Logistics Software Development — Fleet, Dispatch, Warehouse & Tracking",
    metaDescription:
      "Improve operational visibility with fleet management software, warehouse management systems, dispatch tools, and shipment tracking platforms.",
    hero: {
      headline: "Intelligent Technology for Connected Logistics Operations",
      accent: "Connected Logistics",
      description:
        "Improve operational visibility, streamline logistics workflows and connect transportation, fleet and warehouse operations through modern software and automation.",
    },
    overview: {
      eyebrow: "Logistics Technology Solutions",
      title: "Real-time visibility across fleet, warehouse, dispatch, and delivery.",
      description:
        "We engineer custom logistics platforms, driver apps, and automated tracking workflows that replace manual spreadsheets and phone check-ins.",
      highlights: [
        {
          title: "Operational Visibility",
          detail: "Track vehicles, warehouse inventory, and active shipments in one live view.",
        },
        {
          title: "Streamlined Dispatch",
          detail: "Assign loads, optimize routes, and capture proof of delivery cleanly.",
        },
        {
          title: "Automated Updates",
          detail: "Keep shippers and end customers informed without manual status calls.",
        },
      ],
    },
    challenges: {
      eyebrow: "Challenges in Logistics Operations",
      title: "Where disconnected logistics tools slow down fulfilment.",
      intro: "Visibility gaps between warehouse, dispatch, and drivers create costly delays.",
      items: [
        {
          title: "Dispatch Friction",
          detail: "Manual load assignment and route planning across spreadsheets and chat groups.",
        },
        {
          title: "Tracking Gaps",
          detail: "Customers and ops teams calling drivers repeatedly for live shipment status.",
        },
        {
          title: "Fleet Management",
          detail:
            "Vehicle availability, maintenance schedules, and trip logs scattered across tools.",
        },
        {
          title: "Warehouse Coordination",
          detail: "Inbound/outbound stock counts lagging behind physical warehouse movement.",
        },
        {
          title: "Delivery Visibility",
          detail: "Missing or delayed proof-of-delivery photos, signatures, and exception alerts.",
        },
      ],
    },
    solutions: {
      eyebrow: "Our Logistics Solutions",
      title: "Custom software engineered for transport, 3PL, and supply chains.",
      intro: "Unified control towers paired with mobile tools for drivers and warehouse staff.",
      items: [
        {
          title: "Fleet Management Software",
          detail:
            "Vehicle registries, trip assignments, fuel/maintenance logs, and utilization views.",
        },
        {
          title: "Logistics Management Systems",
          detail: "End-to-end order, carrier, lane, and freight coordination hubs.",
        },
        {
          title: "Warehouse Management Systems",
          detail: "Receiving, bin/rack tracking, pick-pack workflows, and stock audits.",
        },
        {
          title: "Shipment Tracking Platforms",
          detail: "Live milestone portals for operations teams and B2B/B2C consignees.",
        },
        {
          title: "Dispatch Management Software",
          detail: "Trip scheduling, driver assignment, and exception escalation boards.",
        },
        {
          title: "Delivery Management Applications",
          detail: "Mobile driver apps for navigation, status updates, and proof of delivery.",
        },
      ],
    },
    aiSolutions: {
      eyebrow: "AI-Powered Logistics Automation",
      title: "Automating dispatch coordination, documents, and status updates.",
      intro: "Reduce repetitive back-office coordination across every shipment.",
      items: [
        {
          title: "Intelligent Routing Support",
          detail: "Assist dispatchers with load grouping, priority rules, and delay flagging.",
        },
        {
          title: "Document Workflows",
          detail: "Parse bills of lading, manifests, and POD documents into structured records.",
        },
        {
          title: "Communication Automation",
          detail: "Automated WhatsApp/SMS/email shipment alerts and customer enquiry bots.",
        },
      ],
    },
    platforms: {
      eyebrow: "Fleet, Warehouse & Shipment Visibility",
      title: "Connected modules from warehouse floor to final doorstep.",
      intro: "Built for real-world field conditions and reliable sync.",
      groups: [
        {
          title: "Fleet & Transportation Management",
          subtitle: "Control across vehicles and trips.",
          items: [
            "Vehicle & Driver Assignment",
            "Trip Logs & Route Milestones",
            "Maintenance & Document Reminders",
          ],
        },
        {
          title: "Warehouse Management Systems",
          subtitle: "Accurate stock and fulfilment speed.",
          items: [
            "Inbound Receiving & Putaway",
            "Pick, Pack & Manifest Prep",
            "Real-Time Inventory Sync",
          ],
        },
        {
          title: "Shipment Tracking & Visibility",
          subtitle: "Transparency for ops and customers.",
          items: [
            "Live Milestone Timelines",
            "Digital Proof of Delivery (POD)",
            "Delay & Exception Alerts",
          ],
        },
      ],
    },
    functions: {
      eyebrow: "Solutions by Operational Function",
      title: "Designed for every role in the supply chain.",
      intro: "Clear, fast interfaces for desk and field teams.",
      items: [
        {
          fn: "Fleet",
          detail: "Vehicle health, driver compliance docs, and trip utilization dashboards.",
        },
        { fn: "Warehouse", detail: "Barcode/QR workflows, stock counts, and dispatch staging." },
        {
          fn: "Dispatch",
          detail: "Load planning, driver assignment, and live route exception monitoring.",
        },
        {
          fn: "Delivery",
          detail: "Offline-tolerant mobile POD capture and automated customer notifications.",
        },
      ],
    },
    useCases: {
      eyebrow: "Logistics Use Cases",
      title: "Illustrative workflows for connected logistics.",
      intro: "Practical examples streamlining dispatch, tracking, and inventory.",
      cases: [
        {
          title: "Shipment Booking to Delivery Notifications",
          steps: [
            "Order or shipment request enters the logistics portal.",
            "System assigns carrier/vehicle and triggers live tracking link to the customer.",
            "Delivery completion sends instant POD confirmation automatically.",
          ],
          benefit: "Fewer 'where is my shipment?' support calls.",
        },
        {
          title: "Automated Dispatch Assignment",
          steps: [
            "Confirmed orders batch by zone, weight, and delivery window.",
            "Dispatcher reviews suggested driver assignments and pushes manifests to mobile apps.",
          ],
          benefit: "Faster morning dispatch prep and balanced fleet utilization.",
        },
        {
          title: "Shipment Status Lookup Assistant",
          steps: [
            "Customer or B2B partner enters tracking ID in web chat or WhatsApp.",
            "Assistant queries live milestone API and returns exact hub/ETA status.",
          ],
          benefit: "Instant 24/7 tracking transparency.",
        },
        {
          title: "Warehouse & Inventory Coordination",
          steps: [
            "Warehouse scan updates outbound manifest status.",
            "ERP and e-commerce stock levels synchronize automatically via webhook.",
          ],
          benefit: "Accurate stock visibility across channels.",
        },
      ],
    },
    integrations: {
      eyebrow: "Logistics Integrations",
      title: "Connects with maps, tracking APIs, and ERP systems.",
      intro: "Keep dispatch, inventory, and customer alerts synchronized.",
      items: [
        {
          name: "Maps & Routing APIs",
          detail: "Geocoding, distance matrices, and live route visualization.",
        },
        {
          name: "Tracking & Telematics APIs",
          detail: "GPS device feeds, courier webhooks, and milestone updates.",
        },
        {
          name: "ERP & Inventory Systems",
          detail: "Sync orders, SKUs, and invoices with existing back-office systems.",
        },
        {
          name: "Communication Systems",
          detail: "Automated SMS, WhatsApp, and email alerts for shippers and recipients.",
        },
      ],
    },
    security: {
      eyebrow: "Operational Data & Security",
      title: "Dependable access controls for multi-partner logistics networks.",
      intro: "Separate permissions for shippers, dispatchers, drivers, and warehouse staff.",
      items: [
        {
          title: "Role-Based Access",
          detail: "Scoped views for internal dispatchers, drivers, and external B2B clients.",
        },
        {
          title: "Reliable Sync & Queues",
          detail: "Retry-safe webhooks and offline-tolerant mobile state handling.",
        },
        {
          title: "Audit Logging",
          detail: "Timestamped records for handoffs, POD uploads, and inventory edits.",
        },
        {
          title: "Scalable Cloud Backend",
          detail: "Architected to handle high daily shipment and event volumes.",
        },
      ],
    },
    process: {
      title: "Our Logistics Implementation Process",
      steps: defaultDeliverySteps,
    },
    technology: {
      title: "Logistics Technology & Infrastructure",
      groups: [
        {
          category: "Ops Portals & Dashboards",
          items: ["Next.js", "React", "TypeScript", "Maps APIs"],
        },
        {
          category: "Driver & Warehouse Apps",
          items: ["React Native", "Flutter", "Offline Storage"],
        },
        {
          category: "Backend, Queues & Cloud",
          items: ["Node.js", "Python", "PostgreSQL", "Redis", "AWS"],
        },
      ],
    },
    faqs: {
      title: "Logistics technology questions",
      items: [
        {
          q: "Can drivers use the delivery app in low-connectivity areas?",
          a: "Yes. We design mobile delivery apps with local state queuing so POD photos and status updates sync automatically once connectivity returns.",
        },
        {
          q: "Can you integrate with our existing ERP or courier aggregators?",
          a: "Yes. We connect with ERP databases, courier tracking webhooks, and GPS/telematics APIs.",
        },
        {
          q: "Can B2B clients log in to track their own shipments?",
          a: "Yes. We build multi-tenant customer portals where each client sees only their own orders, milestones, and POD documents.",
        },
      ],
    },
    relatedServices: [
      {
        slug: "ai-automation",
        explanation: "Automated shipment notifications, document parsing, and status assistants.",
      },
      {
        slug: "websites",
        explanation: "B2B logistics portals, quote request flows, and tracking pages.",
      },
      {
        slug: "mobile-apps",
        explanation: "Fleet, driver delivery, and warehouse mobile applications.",
      },
    ],
    relatedIndustries: ["retail-d2c", "hospitality", "real-estate"],
    finalCta: {
      headline: "Let's build smarter logistics operations.",
      accent: "smarter logistics",
      text: "Share your fleet, warehouse, or tracking workflow. We'll help engineer connected logistics software.",
    },
  },

  "retail-d2c": {
    slug: "retail-d2c",
    name: "Retail & D2C E-commerce",
    metaTitle: "Retail & D2C E-commerce Development — Shopify, Headless & AI Commerce",
    metaDescription:
      "Build scalable e-commerce platforms across Shopify, WooCommerce, and headless Next.js — paired with AI shopping assistants and order automation.",
    hero: {
      headline: "Building Connected Commerce Experiences for Modern Retail",
      accent: "Connected Commerce",
      description:
        "Help retail and D2C brands streamline commerce operations through intelligent automation, scalable e-commerce platforms and customer-focused digital experiences.",
    },
    overview: {
      eyebrow: "Retail & E-commerce Technology Solutions",
      title: "Fast storefronts, connected fulfilment, and higher repeat purchase.",
      description:
        "We engineer high-converting retail storefronts, custom commerce apps, and automated post-purchase workflows that connect storefront, inventory, and support.",
      highlights: [
        {
          title: "Conversion-First Storefronts",
          detail: "Sub-second mobile browsing across Shopify, WooCommerce, or headless Next.js.",
        },
        {
          title: "Connected Operations",
          detail: "Synchronize orders, multi-warehouse stock, shipping, and CRM.",
        },
        {
          title: "AI Commerce Support",
          detail: "Guide shoppers to the right SKU and resolve order/return enquiries instantly.",
        },
      ],
    },
    challenges: {
      eyebrow: "Challenges in Modern Commerce",
      title: "Operational bottlenecks holding back D2C and retail growth.",
      intro: "Traffic is expensive when slow pages and disconnected ops leak conversions.",
      items: [
        {
          title: "Order & Fulfilment Friction",
          detail: "Manual order routing and delayed shipping updates frustrating buyers.",
        },
        {
          title: "Inventory Sync Gaps",
          detail: "Stockouts and overselling across online stores, marketplaces, and warehouses.",
        },
        {
          title: "Customer Support Load",
          detail: "High ticket volume for order status, sizing questions, and return requests.",
        },
        {
          title: "Customer Retention",
          detail:
            "One-time buyers churning without personalized loyalty or post-purchase journeys.",
        },
        {
          title: "Disconnected Commerce Ops",
          detail:
            "Storefront, ERP, courier, and marketing tools operating without unified customer context.",
        },
      ],
    },
    solutions: {
      eyebrow: "Our Retail & E-commerce Solutions",
      title: "Commerce platforms tailored to your catalog and growth stage.",
      intro: "From agile Shopify stores to custom headless and marketplace architectures.",
      items: [
        {
          title: "Shopify Development",
          detail:
            "Custom themes, Shopify Plus storefronts, and tailored checkout/app integrations.",
        },
        {
          title: "WooCommerce Development",
          detail: "Flexible WordPress commerce builds with custom catalog and pricing rules.",
        },
        {
          title: "Custom E-commerce Platforms",
          detail: "Bespoke commerce backends and portals engineered for unique business models.",
        },
        {
          title: "Headless Commerce",
          detail:
            "Next.js storefronts paired with Shopify or headless commerce APIs for maximum speed.",
        },
        {
          title: "Multi-Vendor Marketplaces",
          detail: "Vendor onboarding, split catalogs, commissions, and unified customer checkout.",
        },
        {
          title: "Quick Commerce Platforms",
          detail: "Hyperlocal inventory, zone-based delivery slots, and fast mobile ordering.",
        },
      ],
    },
    aiSolutions: {
      eyebrow: "AI-Powered Commerce Automation",
      title: "Turn browsing questions into orders and resolve support automatically.",
      intro: "Grounded in your live product catalog, policies, and order APIs.",
      items: [
        {
          title: "AI Shopping Assistants",
          detail:
            "Help shoppers compare products, check sizing/specs, and find gift or bundle matches.",
        },
        {
          title: "AI Customer Support",
          detail: "Resolve WISMO ('where is my order?'), exchange, and policy questions 24/7.",
        },
        {
          title: "Product Discovery Assistants",
          detail: "Conversational search and guided filters across large SKU catalogs.",
        },
      ],
    },
    platforms: {
      eyebrow: "Storefronts, Order Ops & Loyalty",
      title: "Complete digital infrastructure for retail and D2C brands.",
      intro: "Built to convert first-time visitors and retain loyal buyers.",
      groups: [
        {
          title: "E-commerce Website & Store Development",
          subtitle: "Fast, mobile-first shopping journeys.",
          items: [
            "Mobile-First Product & Collection Pages",
            "Streamlined Cart & Checkout",
            "Core Web Vitals Optimization",
          ],
        },
        {
          title: "Order & Inventory Management",
          subtitle: "Reliable post-checkout execution.",
          items: [
            "Automated Order Routing",
            "Multi-Channel Stock Sync",
            "Shipping & Return Workflows",
          ],
        },
        {
          title: "Customer Experience & Loyalty",
          subtitle: "Driving repeat purchase.",
          items: [
            "Personalized Recommendations",
            "Loyalty & Rewards Programs",
            "Post-Purchase Engagement",
          ],
        },
      ],
    },
    functions: {
      eyebrow: "Solutions by Business Function",
      title: "Aligned across storefront, ops, and retention.",
      intro: "Clear tooling for every commerce team.",
      items: [
        {
          fn: "Storefront",
          detail: "Fast browsing, rich merchandising, and friction-free mobile checkout.",
        },
        {
          fn: "Sales",
          detail: "Guided product discovery, bundles, upsells, and abandoned-cart recovery.",
        },
        {
          fn: "Operations",
          detail: "Inventory sync, courier API integrations, and automated order status updates.",
        },
        {
          fn: "Customer Service",
          detail: "AI order lookup and policy-grounded return/exchange automation.",
        },
      ],
    },
    useCases: {
      eyebrow: "Retail & E-commerce Use Cases",
      title: "Illustrative workflows across the commerce lifecycle.",
      intro: "Practical examples connecting discovery, fulfilment, and support.",
      cases: [
        {
          title: "Product Discovery to Order",
          steps: [
            "Shopper asks the AI assistant for recommendations matching budget and use case.",
            "Assistant presents matching SKUs with direct add-to-cart actions.",
            "Shopper completes fast mobile checkout.",
          ],
          benefit: "Higher conversion on complex or multi-SKU catalogs.",
        },
        {
          title: "Order Confirmation & Fulfilment",
          steps: [
            "Checkout webhook triggers order confirmation via email and WhatsApp.",
            "Order routes to warehouse/3PL and courier tracking links push automatically.",
          ],
          benefit: "Zero manual order entry and proactive delivery transparency.",
        },
        {
          title: "Automated Inventory Updates",
          steps: [
            "Warehouse stock adjusts after online sale or offline POS transaction.",
            "Inventory sync updates storefront availability in real time.",
          ],
          benefit: "Fewer cancelled orders due to stockouts.",
        },
        {
          title: "24/7 Order & Return Support Automation",
          steps: [
            "Buyer asks about delivery ETA or return eligibility in chat or WhatsApp.",
            "AI checks live order API + return window policy and guides the next step.",
          ],
          benefit: "Instant buyer reassurance with lower support backlog.",
        },
      ],
    },
    integrations: {
      eyebrow: "Commerce Platform Integrations",
      title: "Connected with payments, shipping, ERP, and marketing tools.",
      intro: "Keep your entire commerce stack synchronized.",
      items: [
        {
          name: "Payment Gateways",
          detail: "Stripe, Razorpay, UPI, wallets, and COD verification workflows.",
        },
        {
          name: "Shipping & 3PL",
          detail: "Courier rate lookup, label generation, and tracking webhooks.",
        },
        {
          name: "CRM & Loyalty",
          detail: "Unified customer profiles, order history, and reward balances.",
        },
        {
          name: "ERP & Marketing APIs",
          detail: "Inventory/accounting sync plus Meta/Google catalog feeds and GA4.",
        },
      ],
    },
    security: {
      eyebrow: "Data Security & Commerce Infrastructure",
      title: "Dependable commerce uptime and payment safety.",
      intro: "Built to stay fast and secure during sales and seasonal peaks.",
      items: [
        {
          title: "Certified Payment Flows",
          detail: "Checkout tokenization handled via PCI-DSS compliant gateways.",
        },
        {
          title: "Peak-Traffic Readiness",
          detail: "Edge caching and scalable serverless/cloud architectures.",
        },
        {
          title: "Customer Data Privacy",
          detail: "Consent-based marketing preferences and secure account sessions.",
        },
        {
          title: "Webhook Reliability",
          detail: "Idempotent order and payment webhook processing to prevent duplicates.",
        },
      ],
    },
    process: {
      title: "Our Retail & E-commerce Implementation Process",
      steps: defaultDeliverySteps,
    },
    technology: {
      title: "Commerce Technology & Infrastructure",
      groups: [
        {
          category: "Storefronts",
          items: ["Shopify", "WooCommerce", "Next.js", "React", "Tailwind CSS"],
        },
        { category: "Mobile Commerce", items: ["React Native", "Flutter"] },
        {
          category: "Backend, AI & Ops",
          items: ["Node.js", "Python", "PostgreSQL", "WhatsApp API", "RAG Search"],
        },
      ],
    },
    faqs: {
      title: "Retail & D2C E-commerce questions",
      items: [
        {
          q: "Should we choose standard Shopify, headless Next.js + Shopify, or custom?",
          a: "Standard Shopify is fastest to launch for most D2C catalogs; headless Next.js + Shopify shines when you want custom editorial speed and interactive discovery; custom platforms fit specialized marketplaces or B2B rules.",
        },
        {
          q: "Can you integrate our store with our existing ERP and shipping partners?",
          a: "Yes. We build reliable two-way syncs for SKUs, inventory, orders, and courier tracking.",
        },
        {
          q: "Can an AI assistant check live order status for customers?",
          a: "Yes. With verified order ID/email or phone checks, the assistant queries your order API and gives accurate shipping status.",
        },
      ],
    },
    relatedServices: [
      {
        slug: "ai-automation",
        explanation: "AI shopping assistants, order lookup bots, and support automation.",
      },
      {
        slug: "websites",
        explanation: "Shopify, WooCommerce, and high-speed headless commerce storefronts.",
      },
      {
        slug: "mobile-apps",
        explanation: "Mobile shopping apps, loyalty experiences, and quick-commerce tools.",
      },
    ],
    relatedIndustries: ["logistics", "hospitality", "fintech"],
    finalCta: {
      headline: "Let's build your commerce experience.",
      accent: "commerce experience",
      text: "Share your storefront, catalog, or operational goals. We'll help build fast, connected commerce systems.",
    },
  },

  "legal-services": {
    slug: "legal-services",
    name: "Legal Services",
    metaTitle: "Legal Technology Solutions — Case Management, Portals & AI Intake",
    metaDescription:
      "Modernize legal operations with legal case management software, document management systems, client portals, and administrative AI workflows.",
    hero: {
      headline: "Modernizing Legal Operations Through Intelligent Technology",
      accent: "Intelligent Technology",
      description:
        "Simplify legal workflows, streamline document management and enhance client experiences through intelligent automation and custom legal technology solutions.",
    },
    overview: {
      eyebrow: "Legal Technology Solutions",
      title: "Structured matter management, document clarity, and responsive client service.",
      description:
        "We build bespoke legal practice tools, client portals, and administrative AI assistants that reduce manual paperwork and keep matters organized.",
      highlights: [
        {
          title: "Streamlined Intake",
          detail: "Capture enquiries, conflict-check details, and consultation bookings cleanly.",
        },
        {
          title: "Organized Documentation",
          detail: "Centralized, permission-scoped document repositories for every matter.",
        },
        {
          title: "Transparent Client Portals",
          detail: "Give clients clear milestone visibility and secure document upload channels.",
        },
      ],
    },
    challenges: {
      eyebrow: "Challenges in Legal Operations",
      title: "Administrative friction that slows down legal professionals.",
      intro: "Disorganized files and manual status updates consume billable focus.",
      items: [
        {
          title: "Document Management",
          detail:
            "Contracts, filings, and client attachments scattered across email threads and folders.",
        },
        {
          title: "Case Tracking",
          detail:
            "Matter deadlines, tasks, and stage progress tracked manually across spreadsheets.",
        },
        {
          title: "Client Communication",
          detail: "Repeated status emails and scheduling back-and-forth with clients.",
        },
        {
          title: "Administrative Workflows",
          detail: "Repetitive intake triage, engagement checklist assembly, and document tagging.",
        },
      ],
    },
    solutions: {
      eyebrow: "Our Legal Technology Solutions",
      title: "Purpose-built software for law firms and legal operations teams.",
      intro: "Clean, confidential systems designed around matter lifecycles.",
      items: [
        {
          title: "Legal Case Management Software",
          detail: "Structured matter timelines, task checklists, deadlines, and team assignments.",
        },
        {
          title: "Legal CRM Development",
          detail:
            "Track prospective client enquiries, referral sources, and consultation outcomes.",
        },
        {
          title: "Document Management Systems",
          detail: "Versioned, indexed matter folders with granular access permissions.",
        },
        {
          title: "Legal Practice Management Systems",
          detail: "Unified staff workloads, matter status boards, and operational reporting.",
        },
        {
          title: "Legal Client Portals",
          detail: "Branded self-service portals for document sharing, updates, and scheduling.",
        },
      ],
    },
    aiSolutions: {
      eyebrow: "AI-Powered Legal Workflow Automation",
      title: "Administrative AI assistance built to support legal professionals.",
      intro: "Accelerate intake, document organization, and routine coordination.",
      guardrailNote:
        "AI systems are positioned strictly as administrative and operational assistants for legal professionals — never as a replacement for qualified legal advice, legal judgment, or formal legal decision-making.",
      items: [
        {
          title: "Document Classification",
          detail:
            "Automatically categorize and tag incoming client uploads by document type and matter.",
        },
        {
          title: "Client Intake Assistants",
          detail:
            "Collect structured enquiry context, matter category, and consultation availability.",
        },
        {
          title: "Administrative Automation",
          detail: "Generate internal intake summaries, task checklists, and scheduling reminders.",
        },
      ],
    },
    platforms: {
      eyebrow: "Case Management, Document Intelligence & Client Portals",
      title: "Connected systems from initial enquiry to matter completion.",
      intro: "Designed for clarity, confidentiality, and ease of use.",
      groups: [
        {
          title: "Legal Case & Matter Management",
          subtitle: "Every matter milestone in one view.",
          items: [
            "Matter & Deadline Tracking",
            "Task & Assignment Checklists",
            "Internal Activity History",
          ],
        },
        {
          title: "Document Intelligence & Management",
          subtitle: "Structured, searchable repositories.",
          items: [
            "Matter-Scoped Document Folders",
            "Automated Tagging & Classification",
            "Version & Upload Logs",
          ],
        },
        {
          title: "Client Portals & Communication",
          subtitle: "Professional, transparent client experience.",
          items: [
            "Secure Client Document Uploads",
            "Matter Status Milestones",
            "Integrated Consultation Booking",
          ],
        },
      ],
    },
    functions: {
      eyebrow: "Solutions by Legal Function",
      title: "Supporting every stage of legal operations.",
      intro: "Clear tooling for partners, associates, and administrative staff.",
      items: [
        {
          fn: "Case Intake",
          detail:
            "Guided enquiry capture, conflict-check prep, and automated consultation scheduling.",
        },
        {
          fn: "Documentation",
          detail: "Structured matter folders, classification workflows, and permission controls.",
        },
        {
          fn: "Administration",
          detail: "Task templates, deadline reminders, and reduced manual status coordination.",
        },
        {
          fn: "Client Service",
          detail: "Self-service client portals and timely milestone notifications.",
        },
      ],
    },
    useCases: {
      eyebrow: "Legal Technology Use Cases",
      title: "Illustrative workflows for legal operations.",
      intro: "Practical examples supporting intake, documentation, and client communication.",
      cases: [
        {
          title: "Client Enquiry to Matter Intake",
          steps: [
            "Prospective client submits a practice-area enquiry on the firm website.",
            "Intake assistant captures non-privileged summary details and books a consultation.",
            "Structured brief syncs to the legal CRM for partner review.",
          ],
          benefit: "Faster intake triage with complete context before the first call.",
        },
        {
          title: "Automated Document Classification",
          steps: [
            "Client uploads IDs, contracts, or supporting PDFs through the client portal.",
            "Classification pipeline tags document type and files it under the authorized matter.",
          ],
          benefit: "Less manual sorting for paralegals and administrative staff.",
        },
        {
          title: "Case Status Communication",
          steps: [
            "Matter stage updates inside the case management system.",
            "Client portal reflects the new milestone and sends a concise notification.",
          ],
          benefit: "Fewer routine status-check emails while keeping clients informed.",
        },
        {
          title: "Consultation & Appointment Scheduling",
          steps: [
            "Client requests a follow-up review meeting.",
            "Portal checks attorney calendar availability and sends confirmed meeting details.",
          ],
          benefit: "Eliminates scheduling back-and-forth.",
        },
      ],
    },
    integrations: {
      eyebrow: "Legal Software Integrations",
      title: "Connected with document storage, CRMs, and calendars.",
      intro: "Built to work cleanly alongside existing firm tools.",
      items: [
        {
          name: "Document Management",
          detail: "Connect cloud document repositories and e-signature workflows.",
        },
        {
          name: "Legal CRM",
          detail: "Two-way sync for prospective enquiries, referrals, and client records.",
        },
        {
          name: "Communication Tools",
          detail: "Email, calendar scheduling, and client portal notifications.",
        },
        {
          name: "Accounting & Billing APIs",
          detail: "Time-entry and invoice status connectors where supported.",
        },
      ],
    },
    security: {
      eyebrow: "Confidentiality & Data Security",
      title: "Strict access discipline for sensitive legal records.",
      intro: "Confidentiality and least-privilege access are foundational to every legal build.",
      items: [
        {
          title: "Access Controls",
          detail: "Authenticated portal access with strict matter-level authorization.",
        },
        {
          title: "Document Permissions",
          detail: "Granular read/upload permissions per role, partner, staff, and client.",
        },
        {
          title: "Data Protection",
          detail: "Encrypted transit (TLS) and encrypted storage configurations.",
        },
        {
          title: "Audit Visibility",
          detail: "Activity logs tracking document uploads, views, and status changes.",
        },
      ],
    },
    process: {
      title: "Our Legal Technology Implementation Process",
      steps: defaultDeliverySteps,
    },
    technology: {
      title: "Legal Technology & Infrastructure",
      groups: [
        { category: "Portals & Web", items: ["Next.js", "React", "TypeScript", "Tailwind CSS"] },
        { category: "Mobile & Notifications", items: ["React Native", "Email & Calendar APIs"] },
        {
          category: "Backend, AI & Cloud",
          items: ["Node.js", "Python", "PostgreSQL", "AWS", "Document AI"],
        },
      ],
    },
    faqs: {
      title: "Legal technology questions",
      items: [
        {
          q: "Does your AI provide legal advice or replace attorneys?",
          a: "No. All AI workflows are designed strictly for administrative efficiency — client intake organization, document classification, and internal workflow support — never to give legal advice or make legal decisions.",
        },
        {
          q: "Can clients only see their own matters and documents?",
          a: "Yes. Role-based and matter-scoped permissions ensure every client only accesses their authorized cases and uploads.",
        },
        {
          q: "Can we integrate a client portal with our existing website?",
          a: "Yes. We can build a unified firm website and client portal or connect a dedicated portal subdomain cleanly.",
        },
      ],
    },
    relatedServices: [
      {
        slug: "ai-automation",
        explanation: "Administrative document classification and client intake workflows.",
      },
      { slug: "websites", explanation: "Credible law firm websites and secure client portals." },
      {
        slug: "mobile-apps",
        explanation: "Legal case management applications and client companions.",
      },
    ],
    relatedIndustries: ["fintech", "real-estate", "healthcare"],
    finalCta: {
      headline: "Let's modernize your legal operations.",
      accent: "legal operations",
      text: "Share your firm's intake, portal, or matter management goals. We'll help design secure, practical legal software.",
    },
  },
}
