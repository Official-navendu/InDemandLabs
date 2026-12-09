import { ArrowRight, BrainCircuit, Cable, Check, Database, MonitorSmartphone } from "lucide-react"

import { SectionHeader } from "@/components/sections/section-header"

const layers = [
  {
    icon: Database,
    title: "Your data",
    note: "Wherever it lives today.",
    items: [
      "CRM and ERP",
      "Spreadsheets",
      "Documents and PDFs",
      "Email and WhatsApp",
      "Third-party APIs",
    ],
  },
  {
    icon: Cable,
    title: "Connected systems",
    note: "Clean, linked and secure.",
    items: ["Integrations and APIs", "Data pipelines", "Cloud hosting", "Access control"],
  },
  {
    icon: BrainCircuit,
    title: "Intelligence",
    note: "Software that understands your business.",
    items: ["AI agents", "Language models", "Forecasts and predictions", "Analytics"],
  },
  {
    icon: MonitorSmartphone,
    title: "What your team uses",
    note: "Where the change is felt.",
    items: ["Web and mobile apps", "Dashboards", "Automated workflows", "AI assistants"],
  },
]

const outcomes = ["Less manual work", "Faster operations", "Better decisions", "Room to scale"]

/** How everything we build fits together: data → connections → intelligence → apps → outcome. */
export function SystemStack() {
  return (
    <section
      aria-labelledby="stack-title"
      className="theme-ink relative isolate overflow-hidden py-20 md:py-28"
    >
      <div className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-96 w-[56rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(var(--glow)/0.35),transparent)]" />
      <div className="container-page">
        <SectionHeader
          id="stack-title"
          tone="dark"
          eyebrow="How it all connects"
          title={
            <>
              From scattered data to <em>one working system</em>.
            </>
          }
          intro="We connect every layer, from the data you already have to the tools your team uses each day, so websites, apps, automation and AI work together instead of in separate silos."
        />

        <ol className="mt-14 grid gap-4 lg:grid-cols-4 lg:gap-0">
          {layers.map(({ icon: Icon, title, note, items }, i) => (
            <li key={title} className="relative lg:pr-8 lg:last:pr-0">
              <div className="h-full rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-6">
                <div className="flex items-center justify-between">
                  <span className="bg-brand-gradient grid size-11 place-items-center rounded-xl text-white">
                    <Icon aria-hidden className="size-5" />
                  </span>
                  <span className="text-xs font-bold text-muted-foreground">0{i + 1}</span>
                </div>
                <h3 className="mt-5 text-xl font-bold">{title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{note}</p>
                <ul className="mt-5 space-y-2 text-sm">
                  {items.map((it) => (
                    <li key={it} className="flex items-center gap-2">
                      <span
                        aria-hidden
                        className="bg-brand-gradient size-1.5 shrink-0 rounded-full"
                      />
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
              {i < layers.length - 1 && (
                <span
                  aria-hidden
                  className="absolute top-1/2 right-0 hidden size-8 translate-x-0 -translate-y-1/2 place-items-center text-accent-text lg:grid"
                >
                  <ArrowRight className="size-5" />
                </span>
              )}
            </li>
          ))}
        </ol>

        <div className="mt-4 flex flex-col gap-4 rounded-[1.5rem] border border-white/10 bg-white/[0.06] p-6 md:flex-row md:items-center md:justify-between">
          <p className="text-lg font-bold">
            <span className="mr-2 text-xs font-bold text-muted-foreground">05</span>The outcome
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {outcomes.map((o) => (
              <li key={o} className="flex items-center gap-2">
                <Check aria-hidden className="size-4 text-[#86efac]" strokeWidth={3} />
                {o}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
