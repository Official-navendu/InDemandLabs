/** Home page content. Edit copy here without touching components. */

/** TODO: confirm these are policies you'll keep — they're specific on purpose. */
export const proofPoints = [
  { label: "Led by 5+ year engineers", detail: "The person on the first call writes the code" },
  { label: "A demo every Friday", detail: "Live staging link from week one" },
  { label: "Your repo from day one", detail: "Code, designs and docs in your GitHub" },
  { label: "3–4 hours of overlap", detail: "Live time daily with US, UK, EU & AU" },
]

/** Hero stats: promises, not past results. Keep each one true. */
export const heroStats = [
  { value: "Free", label: "First consultation" },
  { value: "< 24h", label: "Reply from a senior engineer" },
  { value: "10 days", label: "To your first working demo" },
  { value: "100%", label: "Code and IP ownership, yours" },
]

export const processSteps = [
  {
    name: "Discover",
    duration: "1–2 weeks",
    receive: "A discovery report: where time and money are lost, ranked",
    summary: "Workshops to understand your users, goals and constraints.",
    outputs: ["Scope & user stories", "Architecture plan", "Fixed quote or team plan"],
  },
  {
    name: "Design",
    duration: "2–4 weeks",
    receive: "A clickable prototype your team can try before we build",
    summary: "UX flows and UI designed in Figma, tested before we build.",
    outputs: ["User flows", "UI design system", "Clickable prototype"],
  },
  {
    name: "Build",
    duration: "4–12 weeks",
    receive: "A working demo every week on a live staging link",
    summary: "Two-week sprints with a demo every week and a live staging link.",
    outputs: ["Sprint demos", "Staging environment", "Automated tests"],
  },
  {
    name: "Launch",
    duration: "1 week",
    receive: "Your live product, plus code, docs and a handover session",
    summary: "Security, performance and accessibility checks, then go-live.",
    outputs: ["QA sign-off", "Production deploy", "Handover docs"],
  },
  {
    name: "Grow",
    duration: "Ongoing",
    receive: "A monthly report and a roadmap of improvements",
    summary: "Monitoring, support and a roadmap of improvements.",
    outputs: ["Uptime monitoring", "Monthly releases", "Analytics reviews"],
  },
]

/**
 * ⚠️ "from" prices are PLACEHOLDERS — replace with your real rates.
 */
export const engagementModels = [
  {
    id: "fixed-price",
    name: "Fixed-price project",
    bestFor: "MVPs, websites and well-defined scopes",
    billing: "Milestone-based payments",
    from: { usd: "$2,500", inr: "₹1.5L" },
    points: ["Fixed scope, cost and timeline", "Change requests priced upfront", "30-day warranty"],
  },
  {
    id: "dedicated-team",
    name: "Dedicated team",
    bestFor: "ongoing product development and scale-ups",
    billing: "Monthly, per engineer",
    from: { usd: "$3,200/mo", inr: "₹2.4L/mo" },
    points: [
      "Full-time engineers on your roadmap",
      "Scale up or down monthly",
      "Your tools, your rituals",
    ],
  },
  {
    id: "support-retainer",
    name: "Support retainer",
    bestFor: "live products that need care and improvement",
    billing: "Monthly hours bucket",
    from: { usd: "$800/mo", inr: "₹60k/mo" },
    points: [
      "Guaranteed response times",
      "Security updates & monitoring",
      "Unused hours roll over",
    ],
  },
]

export const homeFaqs = [
  {
    q: "How much does a project cost?",
    a: "It depends on scope. Marketing websites usually start around $2,500 (₹1.5 lakh) and SaaS MVPs typically range from $15,000 to $30,000. After a free discovery call we send a fixed quote or a team plan — no surprises.",
  },
  {
    q: "How long does it take to build an MVP?",
    a: "Most MVPs launch in 8–14 weeks: 1–2 weeks of discovery, 2–3 weeks of design (overlapping with build) and 6–10 weeks of development. Use the project planner on our contact page to see a typical timeline for your project type.",
  },
  {
    q: "Who owns the code and intellectual property?",
    a: "You do. All code, designs and documentation are yours, and you have access to the repository from day one. We sign an NDA before discovery if you need one.",
  },
  {
    q: "How do you work across time zones?",
    a: "We're based in India (IST) and keep 3–4 hours of overlap with US, UK, EU and Australian teams. You get a dedicated project lead, a shared Slack channel, weekly demos and async written updates.",
  },
  {
    q: "Can you take over an existing project?",
    a: "Yes. We start with a short code and infrastructure audit, share what we find, and then propose a plan to stabilise and continue development.",
  },
  {
    q: "What happens after launch?",
    a: "Every project includes a 30-day warranty. After that you can move to a support retainer for monitoring, security updates and ongoing improvements, or keep a dedicated team for new features.",
  },
  {
    q: "How do payments work?",
    a: "Fixed-price projects are billed by milestone. Dedicated teams and retainers are billed monthly. We invoice in INR for Indian clients and USD (or GBP/EUR) for international clients.",
  },
]
