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
              className="flex items-center gap-8 text-base font-bold tracking-tight whitespace-nowrap md:text-lg"
            >
              {label}
              <Sparkle
                aria-hidden
                className={light ? "size-5 text-[#F0C75E]" : "size-5 text-[#F0C75E]"}
                fill="currentColor"
              />
            </li>
          ))}
        </ul>
      ))}
    </div>
  )
}

const ribbon = "py-4 text-white shadow-[0_20px_40px_-20px_rgb(10_38_32/0.45)] md:py-5"

/** Two straight, parallel ribbons of capabilities between the hero and the services. */
export function CapabilityRibbon() {
  return (
    <section aria-label="What we build" className="relative overflow-x-clip py-8 sm:py-10 lg:py-12">
      <div className="space-y-2.5 sm:space-y-3">
        <div className={`bg-brand-gradient ${ribbon}`}>
          <Track items={rowA} light />
        </div>
        <div className={`marquee-reverse bg-[var(--ink)] ${ribbon}`}>
          <Track items={rowB} />
        </div>
      </div>
    </section>
  )
}
