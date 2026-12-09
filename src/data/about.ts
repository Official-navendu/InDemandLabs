/**
 * About page content.
 * TODO: personalise the story with your founding year, founder names and city.
 */

export const story = [
  "InDemand Labs started with a simple frustration: too many good products were being built badly. Founders paid for code they couldn't maintain, timelines slipped without explanation, and 'offshore' had become shorthand for 'cheap but risky'.",
  "We set out to prove the opposite — that a senior team in India can deliver product engineering at the standard of the best studios anywhere, with the transparency of an in-house team and the economics that make sense for startups and growing businesses.",
  "Today we design, build and run web apps, SaaS platforms, AI automation, websites and mobile apps for clients worldwide. Every project is led by senior engineers, shipped in weekly increments and handed over with code you fully own.",
]

export const values = [
  {
    title: "Show, don't tell",
    detail:
      "Working software every week beats status reports. You always know exactly where things stand.",
  },
  {
    title: "Senior by default",
    detail: "Experienced engineers lead every project. We don't learn on your budget.",
  },
  {
    title: "Own the outcome",
    detail:
      "We care whether the product works for your users and your business — not just whether tickets close.",
  },
  {
    title: "Plain language",
    detail:
      "No jargon, no hidden costs, no surprises. Bad news travels fast and comes with a plan.",
  },
  {
    title: "Built to last",
    detail:
      "Clean architecture, tests and documentation, so your next team — or ours — can move fast.",
  },
]

export const howWeWork = [
  {
    label: "Communication",
    detail: "Shared Slack channel, weekly demo calls and written Friday updates.",
  },
  {
    label: "Time zones",
    detail: "Based in IST with 3–4 overlap hours for the US, UK, EU and Australia.",
  },
  {
    label: "Tools",
    detail: "Your Jira, Linear or GitHub — or ours. Figma for design, GitHub for code.",
  },
  {
    label: "Quality",
    detail: "Code review on every change, automated tests, CI/CD and staging environments.",
  },
  {
    label: "Security",
    detail: "NDAs, least-privilege access, secrets management and secure SDLC practices.",
  },
  { label: "Ownership", detail: "You own all IP and have repository access from day one." },
]

export const whyIndia = [
  {
    title: "Deep talent pool",
    detail: "Access to one of the largest, most experienced engineering communities in the world.",
  },
  {
    title: "Real value",
    detail: "Senior expertise at rates that let startups build more, and enterprises move faster.",
  },
  {
    title: "Follow-the-sun",
    detail: "Work progresses while you sleep, with overlap hours for live collaboration.",
  },
]

/* ── People & milestones ─────────────────────────────────────────────────────
   ⚠️ PLACEHOLDERS (sample: true): shown locally and on previews with a "Sample" tag,
   hidden on the production site until you replace them and set sample: false.
   Photos: put files in /public/team/ and set `photo: "/team/name.jpg"` — until then
   a monogram avatar is shown. */

export type Person = {
  name: string
  role: string
  /** Path under /public, e.g. "/team/ananya.jpg" */
  photo?: string
  /** One line shown on hover / under the name */
  focus?: string
  sample?: boolean
}

export const founderNote = {
  quote:
    "I started InDemand Labs because I was tired of watching good ideas get built badly. We keep teams small and senior, show working software every week, and tell clients the truth — especially when it's inconvenient. That's the whole playbook.",
  person: { name: "Founder Name", role: "Founder & Principal Engineer", sample: true } as Person,
}

export const team: Person[] = [
  {
    name: "Founder Name",
    role: "Founder & Principal Engineer",
    focus: "Architecture, AI",
    sample: true,
  },
  { name: "Team Member", role: "Head of Design", focus: "Product & design systems", sample: true },
  { name: "Team Member", role: "Lead Engineer", focus: "Web apps & SaaS", sample: true },
  { name: "Team Member", role: "AI Engineer", focus: "LLM features & agents", sample: true },
  { name: "Team Member", role: "Mobile Lead", focus: "React Native & Flutter", sample: true },
  { name: "Team Member", role: "DevOps Engineer", focus: "Cloud & reliability", sample: true },
]

export const milestones: { year: string; title: string; detail: string; sample?: boolean }[] = [
  {
    year: "2026",
    title: "InDemand Labs founded",
    detail: "Started with one rule: senior people only.",
    sample: true,
  },
  {
    year: "2026",
    title: "First SaaS MVP shipped",
    detail: "Kickoff to paying customers in 12 weeks.",
    sample: true,
  },
  {
    year: "2027",
    title: "AI & automation practice",
    detail: "Dedicated team for LLM features and agents.",
    sample: true,
  },
  {
    year: "Next",
    title: "Your product",
    detail: "The next chapter is the one we build together.",
    sample: true,
  },
]
