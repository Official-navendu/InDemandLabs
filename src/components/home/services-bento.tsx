import { ArrowUpRight, Bot, Sparkles, User } from "lucide-react"
import Link from "next/link"

import { IconTile } from "@/components/brand/ai-visuals"
import { serviceIcons } from "@/components/brand/service-icons"
import { SectionHeader } from "@/components/sections/section-header"
import { services, type ServiceSlug } from "@/data/services"
import { cn } from "@/lib/utils"

const byslug = (slug: ServiceSlug) => services.find((s) => s.slug === slug)!

/* ── Tiny illustrative visuals, one per service ─────────────────── */

function ChatVisual() {
  return (
    <div aria-hidden className="mt-8 space-y-3 text-sm">
      <div className="flex justify-end">
        <p className="max-w-[80%] rounded-2xl rounded-br-md bg-white/10 px-4 py-2.5">
          Where&apos;s order #48213? It was due yesterday.
        </p>
        <span className="ml-2 grid size-8 shrink-0 place-items-center rounded-full bg-white/10">
          <User className="size-4" />
        </span>
      </div>
      <div className="flex">
        <span className="bg-[#0F6B52] mr-2 grid size-8 shrink-0 place-items-center rounded-full text-white">
          <Bot className="size-4" />
        </span>
        <div className="max-w-[85%] rounded-2xl rounded-bl-md border border-[#2A5E4E] bg-[#164336] px-4 py-2.5">
          <p>
            It left the Pune hub this morning and arrives tomorrow by 2 pm. I&apos;ve added a ₹150
            credit for the delay.
          </p>
          <p className="mt-2 flex flex-wrap gap-1.5 text-[0.7rem] font-semibold text-[#F0C75E]">
            <span className="rounded-full bg-white/10 px-2 py-0.5">✓ Checked courier API</span>
            <span className="rounded-full bg-white/10 px-2 py-0.5">✓ Applied policy</span>
            <span className="rounded-full bg-white/10 px-2 py-0.5">✓ Logged in CRM</span>
          </p>
        </div>
      </div>
      <div className="flex justify-end">
        <p className="typing flex items-center gap-1 rounded-2xl rounded-br-md bg-white/10 px-4 py-3">
          <span className="size-1.5 rounded-full bg-white" />
          <span className="size-1.5 rounded-full bg-white" />
          <span className="size-1.5 rounded-full bg-white" />
        </p>
        <span className="ml-2 size-8 shrink-0" />
      </div>
    </div>
  )
}

function BarsVisual() {
  const bars = [38, 52, 46, 64, 58, 76, 88]
  return (
    <div aria-hidden className="mt-6 flex h-24 items-end gap-1.5">
      {bars.map((h, i) => (
        <span
          key={i}
          style={{ height: `${h}%` }}
          className={cn(
            "grow-y flex-1 rounded-t-md",
            i === bars.length - 1 ? "bg-brand-gradient" : "bg-[#D3E6DB]",
          )}
        />
      ))}
    </div>
  )
}

function ScoreVisual() {
  return (
    <div aria-hidden className="mt-6 flex gap-3">
      {["Perf", "SEO", "A11y"].map((l) => (
        <span key={l} className="flex flex-col items-center gap-1.5">
          <span className="relative grid size-14 place-items-center text-sm font-bold text-[#0B5440]">
            <svg viewBox="0 0 36 36" className="absolute inset-0 -rotate-90">
              <circle cx="18" cy="18" r="16" fill="none" stroke="#E6F1EA" strokeWidth="3" />
              <circle
                cx="18"
                cy="18"
                r="16"
                fill="none"
                stroke="#0F6B52"
                strokeWidth="3"
                strokeLinecap="round"
                pathLength={100}
                strokeDasharray="100"
                className="ring-draw"
              />
            </svg>
            100
          </span>
          <span className="text-[0.7rem] font-semibold text-muted-foreground">{l}</span>
        </span>
      ))}
    </div>
  )
}

function PhoneVisual() {
  return (
    <div aria-hidden className="mt-6 flex justify-center">
      <div className="h-28 w-20 rounded-t-[1.1rem] border-x-4 border-t-4 border-[var(--ink)] bg-gradient-to-b from-[#E6F1EA] to-white p-2">
        <div className="mx-auto h-1 w-6 rounded-full bg-[var(--ink)]" />
        <div className="bg-brand-gradient mt-2 h-6 rounded-md" />
        <div className="mt-1.5 h-2 w-3/4 rounded-full bg-[#C2DCCD]" />
        <div className="mt-1 h-2 w-1/2 rounded-full bg-[#C2DCCD]" />
      </div>
    </div>
  )
}

function SwatchVisual() {
  return (
    <div aria-hidden className="mt-6 flex items-center gap-2">
      {["#0B4A3A", "#0F6B52", "#D4A537", "#0A2620", "#E6F1EA"].map((c) => (
        <span
          key={c}
          className="size-9 rounded-full ring-2 ring-white"
          style={{ backgroundColor: c }}
        />
      ))}
      <span className="ml-1 rounded-lg border bg-white px-2.5 py-1.5 font-mono text-xs">Aa</span>
    </div>
  )
}

function UptimeVisual() {
  return (
    <div aria-hidden className="mt-6">
      <div className="flex gap-[3px]">
        {Array.from({ length: 40 }, (_, i) => (
          <span
            key={i}
            className={cn("h-8 flex-1 rounded-sm", i === 27 ? "bg-[#D4A537]" : "bg-[#0F6B52]/80")}
          />
        ))}
      </div>
      <p className="mt-2 flex justify-between font-mono text-[0.7rem] text-muted-foreground">
        <span>40 days ago</span>
        <span className="font-semibold text-[#0B5440]">99.98% uptime</span>
        <span>today</span>
      </p>
    </div>
  )
}

const useCases = [
  "Support agents",
  "Document & invoice AI",
  "Lead qualification",
  "Internal knowledge search",
  "Voice assistants",
  "Reporting copilots",
]

function AgentUseCases() {
  return (
    <div className="mt-6">
      <p className="inline-flex items-center gap-1.5 rounded-full bg-[#164336] border border-[#2A5E4E] px-3 py-1 text-xs font-semibold text-[#F0C75E]">
        <Sparkles aria-hidden className="size-3.5" /> Our lead practice
      </p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {useCases.map((u) => (
          <li
            key={u}
            className="rounded-full border border-[#1C4A3D] bg-[#0F3329]/80 px-3.5 py-1.5 text-sm"
          >
            {u}
          </li>
        ))}
      </ul>
    </div>
  )
}

/* ── Card shell ─────────────────────────────────────────────────── */

function BentoCard({
  slug,
  className,
  children,
  dark,
}: {
  slug: ServiceSlug
  className?: string
  children: React.ReactNode
  dark?: boolean
}) {
  const s = byslug(slug)
  return (
    <article
      className={cn(
        "group reveal shine relative flex flex-col overflow-hidden rounded-[1.75rem] border p-6 transition-[transform,box-shadow,border-color] duration-300 ease-out-expo hover:-translate-y-1 md:p-7",
        dark
          ? "theme-ink border-[#1C4A3D] shadow-[0_40px_80px_-40px_rgb(10_38_32/0.75)]"
          : "border-border bg-surface shadow-[0_20px_50px_-35px_rgb(10_38_32/0.2)] hover:border-[var(--signal)] hover:shadow-[0_30px_60px_-30px_rgb(10_38_32/0.25)]",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <IconTile icon={serviceIcons[slug]} size="sm" />
        <ArrowUpRight
          aria-hidden
          className="size-5 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-text"
        />
      </div>
      <h3 className="mt-5 text-[1.1875rem] leading-snug font-bold md:text-[1.3125rem]">
        <Link href={`/services/${slug}`} className="after:absolute after:inset-0">
          {s.name}
        </Link>
      </h3>
      <p className="mt-2 text-[0.95rem] leading-relaxed text-muted-foreground">{s.blurb}</p>
      <div className={cn("flex flex-1 flex-col", dark ? "justify-between" : "justify-end")}>
        {children}
      </div>
    </article>
  )
}

/** Services as a bento grid — each tile previews what we actually deliver. */
export function ServicesBento() {
  return (
    <section aria-labelledby="services-title" className="py-20 md:py-28">
      <div className="container-page">
        <SectionHeader
          id="services-title"
          eyebrow="What we build"
          title={
            <>
              AI at the core. <em>Great products</em> around it.
            </>
          }
          intro="Most clients come to us for an AI workflow or a SaaS product — then keep us for the design, mobile and cloud work around it. One team, one contract, one Slack channel."
        />

        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-6 lg:gap-5">
          <BentoCard
            slug="ai-automation"
            dark
            className="md:col-span-2 lg:col-span-4 lg:row-span-2"
          >
            <AgentUseCases />
            <ChatVisual />
          </BentoCard>
          <BentoCard slug="web-apps-saas" className="lg:col-span-2">
            <BarsVisual />
          </BentoCard>
          <BentoCard slug="websites" className="lg:col-span-2">
            <ScoreVisual />
          </BentoCard>
          <BentoCard slug="mobile-apps" className="lg:col-span-2">
            <PhoneVisual />
          </BentoCard>
          <BentoCard slug="ui-ux-design" className="lg:col-span-2">
            <SwatchVisual />
          </BentoCard>
          <BentoCard slug="cloud-devops" className="md:col-span-2 lg:col-span-2">
            <UptimeVisual />
          </BentoCard>
        </div>

        <p className="mt-10 text-center">
          <Link href="/services" className="font-semibold text-accent-text hover:underline">
            Explore all services →
          </Link>
        </p>
      </div>
    </section>
  )
}
