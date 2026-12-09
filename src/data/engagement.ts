/**
 * Engagement & pricing page content. Headline "from" prices live in
 * src/data/home.ts (engagementModels) so the home page and this page stay in sync.
 * ⚠️ All prices are PLACEHOLDERS — replace with your real rates.
 */

export const engagementDetails: Record<
  string,
  { description: string; howItWorks: string[]; goodFit: string[]; notFit: string }
> = {
  "fixed-price": {
    description:
      "A clearly defined scope delivered for an agreed price and timeline. Discovery comes first, so the quote is based on real requirements — not guesses.",
    howItWorks: [
      "Paid discovery sprint (credited against the project)",
      "Fixed quote with scope, milestones and timeline",
      "Milestone payments, typically 30 / 40 / 30",
      "Change requests estimated and approved before work starts",
    ],
    goodFit: ["MVPs and v1 launches", "Websites and redesigns", "Well-defined feature builds"],
    notFit: "Products whose scope changes every week — a dedicated team is more flexible.",
  },
  "dedicated-team": {
    description:
      "Engineers, designers and QA who work only on your product, inside your rituals and tools, managed by a senior lead from our side.",
    howItWorks: [
      "We propose a team shape based on your roadmap",
      "Meet and approve every team member",
      "Monthly billing per role; scale with 30 days' notice",
      "Daily stand-ups in your overlap hours, sprint reviews every two weeks",
    ],
    goodFit: [
      "Funded startups scaling a product",
      "Companies extending an in-house team",
      "Long-running roadmaps",
    ],
    notFit: "One-off projects with a fixed scope — fixed-price will be cheaper.",
  },
  "support-retainer": {
    description:
      "A monthly bucket of hours for maintenance, monitoring and small improvements, with guaranteed response times for production issues.",
    howItWorks: [
      "Onboarding audit of your codebase and infrastructure",
      "Monthly hours bucket with agreed SLAs",
      "Ticket-based requests with weekly status updates",
      "Monthly health report: uptime, security, performance",
    ],
    goodFit: [
      "Live products after launch",
      "Apps built by another vendor",
      "Teams without in-house DevOps",
    ],
    notFit: "Major new features — scope those as a fixed-price project.",
  },
}

export const comparison: { label: string; values: [string, string, string] }[] = [
  { label: "Best for", values: ["Defined scope", "Evolving roadmap", "Live products"] },
  { label: "Pricing", values: ["Fixed per project", "Monthly per role", "Monthly hours bucket"] },
  { label: "Scope changes", values: ["Via change requests", "Anytime", "Within hours bucket"] },
  { label: "Team", values: ["Assembled for project", "Dedicated to you", "Shared support pod"] },
  { label: "Minimum commitment", values: ["One project", "3 months", "3 months"] },
  { label: "Typical start", values: ["1–2 weeks", "2–3 weeks", "1 week"] },
]

export const pricingFaqs = [
  {
    q: "Why don't you publish exact prices?",
    a: "Because two 'MVPs' can differ tenfold in effort. The ranges on this page are honest starting points; a short discovery call turns them into a fixed quote.",
  },
  {
    q: "Which currencies do you invoice in?",
    a: "INR for Indian clients (with GST) and USD, GBP or EUR for international clients. Payments by bank transfer, card or international wire.",
  },
  {
    q: "Is there a paid discovery phase?",
    a: "For larger projects, yes — a one to two week discovery sprint produces the scope, architecture and fixed quote. Its cost is credited to the project if you proceed.",
  },
  {
    q: "Can we switch models later?",
    a: "Yes. Many clients launch with a fixed-price MVP, move to a dedicated team as the product grows, and keep a support retainer for stability.",
  },
  {
    q: "What does the warranty cover?",
    a: "Fixed-price projects include a 30-day warranty after launch: any defect against the agreed scope is fixed at no cost.",
  },
]
