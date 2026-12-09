import {
  CalendarCheck,
  CheckCircle2,
  FileText,
  Inbox,
  RefreshCcw,
  UserPlus,
  type LucideIcon,
} from "lucide-react"

import { cn } from "@/lib/utils"

type Node = { icon: LucideIcon; title: string; detail: string; tag: string }

const inputs: Node[] = [
  { icon: Inbox, title: "Support inbox", detail: "214 new emails", tag: "Unread" },
  { icon: FileText, title: "Invoice_0423.pdf", detail: "Scanned, 3 pages", tag: "Pending" },
  { icon: UserPlus, title: "New lead", detail: "Website form fill", tag: "Untriaged" },
]

const outputs: Node[] = [
  { icon: CheckCircle2, title: "Answered", detail: "Drafted & sent in 9s", tag: "Done" },
  { icon: RefreshCcw, title: "Synced to accounts", detail: "14 fields extracted", tag: "Done" },
  { icon: CalendarCheck, title: "Meeting booked", detail: "Qualified · Tue 4 pm", tag: "Done" },
]

function NodeCard({ node, done, index = 0 }: { node: Node; done?: boolean; index?: number }) {
  const Icon = node.icon
  return (
    <li
      style={{ "--i": index } as React.CSSProperties}
      className={cn("glass flex items-center gap-3 rounded-2xl p-3 pr-4", !done && "node-pulse")}
    >
      <span
        className={cn(
          "grid size-10 shrink-0 place-items-center rounded-xl",
          done ? "bg-brand-gradient text-white" : "bg-signal-soft text-[var(--signal-strong)]",
        )}
      >
        <Icon aria-hidden className="size-5" strokeWidth={2.2} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-bold">{node.title}</span>
        <span className="block truncate text-xs text-muted-foreground">{node.detail}</span>
      </span>
      <span
        className={cn(
          "hidden rounded-full px-2 py-0.5 text-[0.68rem] font-bold sm:inline",
          done && "tag-pop",
          done ? "bg-[#e6f6ee] text-[#11663f]" : "bg-[#fff1dc] text-[#8a4b00]",
        )}
      >
        {node.tag}
      </span>
    </li>
  )
}

/** The glowing core: an "AI" chip inside pulsing orbit rings. */
function AiCore() {
  return (
    <div className="relative mx-auto grid aspect-square w-48 place-items-center sm:w-56 lg:w-full lg:max-w-[17rem]">
      <div className="absolute inset-0 rounded-full border border-[var(--tint-3)]" />
      <div className="spin-slow absolute inset-[12%] rounded-full border border-dashed border-[var(--lilac)]" />
      <div className="spin-slower absolute inset-[-6%] rounded-full border border-dotted border-[var(--lilac-2)]" />
      <div className="absolute inset-[6%] rounded-full bg-[radial-gradient(circle,rgb(var(--glow)/0.4),transparent_65%)] blur-xl" />
      <div className="spin-slow absolute inset-0">
        <span className="absolute top-[3%] left-1/2 size-2.5 -translate-x-1/2 rounded-full bg-[var(--g1)] shadow-[0_0_12px_var(--g1)]" />
        <span className="absolute right-[9%] bottom-[18%] size-2 rounded-full bg-[var(--g3)] shadow-[0_0_12px_var(--g3)]" />
      </div>
      <div className="spin-slower absolute inset-[12%]">
        <span className="absolute bottom-[2%] left-[22%] size-2 rounded-full bg-[var(--g2)] shadow-[0_0_10px_var(--g2)]" />
      </div>
      <div className="float-slow relative grid size-[52%] place-items-center rounded-[1.6rem] bg-[linear-gradient(145deg,var(--core-1),var(--ink)_55%,var(--core-2))] shadow-[0_0_0_2px_rgb(var(--glow-l)/0.7),0_0_44px_8px_rgb(var(--glow)/0.55),inset_0_0_26px_rgb(var(--glow)/0.5)]">
        <div className="absolute inset-0 rounded-[1.6rem] [background-image:radial-gradient(rgb(255_255_255/0.25)_1px,transparent_1px)] [background-size:12px_12px] opacity-40" />
        <span className="relative font-display text-5xl leading-none font-extrabold tracking-[-0.06em] text-white italic [text-shadow:0_0_20px_rgb(var(--glow-l)/0.9),0_0_50px_rgb(var(--glow)/0.7)] sm:text-6xl">
          AI
        </span>
      </div>
    </div>
  )
}

/** Connector lines with data flowing from inputs → core → outputs (desktop only). */
function Connectors() {
  const ys = [16.7, 50, 83.3]
  return (
    <svg
      aria-hidden
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
    >
      <defs>
        <linearGradient id="hub-line" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" style={{ stopColor: "var(--g1)" }} />
          <stop offset="50%" style={{ stopColor: "var(--g2)" }} />
          <stop offset="100%" style={{ stopColor: "var(--g3)" }} />
        </linearGradient>
      </defs>
      {ys.map((y, idx) => (
        <g key={y}>
          <path
            d={`M31 ${y} C 37 ${y}, 37 50, 41 50`}
            fill="none"
            stroke="url(#hub-line)"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
            className="flow-line"
          />
          <path
            d={`M59 50 C 63 50, 63 ${y}, 69 ${y}`}
            fill="none"
            stroke="url(#hub-line)"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
            className="flow-line"
          />
          {/* Bright packets riding the lines: in on the left, out on the right */}
          <path
            d={`M31 ${y} C 37 ${y}, 37 50, 41 50`}
            pathLength={100}
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            className="packet text-[var(--g2)]"
            style={{ "--i": idx } as React.CSSProperties}
          />
          <path
            d={`M59 50 C 63 50, 63 ${y}, 69 ${y}`}
            pathLength={100}
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            className="packet text-[var(--g3)]"
            style={{ "--i": idx + 1.5 } as React.CSSProperties}
          />
        </g>
      ))}
    </svg>
  )
}

/** Hero visual: messy business inputs flowing through an AI core into finished outcomes. */
export function AiHub({ className }: { className?: string }) {
  return (
    <div
      role="img"
      aria-label="Illustration: emails, invoices and leads flow into an AI agent, which answers, syncs and books meetings automatically."
      className={cn(
        "hub-panel relative rounded-[2rem] border border-white/80 bg-white/40 p-4 shadow-[0_40px_90px_-50px_rgb(var(--shade)/0.6)] backdrop-blur-sm sm:p-6 lg:p-8",
        className,
      )}
    >
      <Connectors />
      <div className="relative grid items-center gap-6 lg:grid-cols-[31fr_28fr_31fr] lg:gap-0">
        <div>
          <p className="mb-3 text-xs font-bold tracking-wider text-muted-foreground uppercase">
            Your busywork
          </p>
          <ul className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
            {inputs.map((n, i) => (
              <NodeCard key={n.title} node={n} index={i} />
            ))}
          </ul>
        </div>
        <div className="lg:px-6">
          <AiCore />
        </div>
        <div>
          <p className="mb-3 flex items-center gap-2 text-xs font-bold tracking-wider text-muted-foreground uppercase">
            <span className="relative flex size-2">
              <span className="ping-soft absolute inline-flex size-full rounded-full bg-[#22c55e]" />
              <span className="relative inline-flex size-2 rounded-full bg-[#16a34a]" />
            </span>
            Handled by your agent
          </p>
          <ul className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
            {outputs.map((n, i) => (
              <NodeCard key={n.title} node={n} index={i} done />
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
