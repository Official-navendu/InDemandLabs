import { Sparkle } from "lucide-react"

const rowA = [
  "AI agents",
  "RAG & knowledge bases",
  "Workflow automation",
  "Document AI",
  "Voice & chat assistants",
  "LLM evaluation",
]
const rowB = [
  "SaaS platforms",
  "Web apps",
  "Mobile apps",
  "Websites",
  "UI/UX design",
  "Cloud & DevOps",
]

function Track({ items, light }: { items: string[]; light?: boolean }) {
  // Two identical lists; the CSS slides each by its own width so the loop is seamless
  return (
    <div className="marquee flex overflow-hidden">
      {[0, 1].map((copy) => (
        <ul
          key={copy}
          aria-hidden={copy === 1 || undefined}
          className="marquee-track flex shrink-0 items-center gap-8 pr-8"
        >
          {items.map((label) => (
            <li
              key={label}
              className="flex items-center gap-8 text-xl font-bold tracking-tight whitespace-nowrap md:text-2xl"
            >
              {label}
              <Sparkle
                aria-hidden
                className={light ? "size-5 text-white/70" : "size-5 text-[var(--lilac-3)]"}
                fill="currentColor"
              />
            </li>
          ))}
        </ul>
      ))}
    </div>
  )
}

/** Two crossing ribbons of capabilities — energy between the hero and the services. */
export function CapabilityRibbon() {
  return (
    <section aria-label="What we build" className="relative overflow-hidden py-10 md:py-14">
      <div className="bg-brand-gradient -mx-4 -rotate-2 py-4 text-white shadow-[0_20px_40px_-20px_rgb(var(--glow)/0.7)] md:py-5">
        <Track items={rowA} light />
      </div>
      <div className="marquee-reverse relative -mx-4 mt-[-0.6rem] rotate-1 bg-[var(--ink)] py-4 text-white md:py-5">
        <Track items={rowB} />
      </div>
    </section>
  )
}
