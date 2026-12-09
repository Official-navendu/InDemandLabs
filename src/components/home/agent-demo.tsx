"use client"

import { ArrowRight, Bot, Clock, Mail, Zap } from "lucide-react"
import Link from "next/link"
import { useEffect, useId, useRef, useState } from "react"

import { NeuralCanvas } from "@/components/brand/neural-canvas"

import { SectionHeader } from "@/components/sections/section-header"
import { agentDemos } from "@/data/agent-demos"
import { cn } from "@/lib/utils"

/**
 * "See an agent at work": pick a scenario and watch the agent's steps stream in.
 * Pure CSS staggering (re-keyed on change), so reduced-motion users see everything at once.
 */
export function AgentDemo() {
  const uid = useId()
  const [active, setActive] = useState(agentDemos[0].id)
  const demo = agentDemos.find((d) => d.id === active) ?? agentDemos[0]
  // Auto-play: scenarios advance like a video until the visitor picks one themselves.
  // A CSS progress bar drives the timing, so hover pauses it and reduced motion stops it.
  const [auto, setAuto] = useState(true)
  const [inView, setInView] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.25 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const next = () => {
    const i = agentDemos.findIndex((d) => d.id === active)
    setActive(agentDemos[(i + 1) % agentDemos.length].id)
  }
  const choose = (id: string) => {
    setAuto(false)
    setActive(id)
  }

  return (
    <section
      ref={sectionRef}
      id="agent-demo"
      aria-labelledby="agent-demo-title"
      className="theme-ink relative isolate scroll-mt-28 overflow-hidden py-20 md:py-28"
    >
      <NeuralCanvas className="-z-10 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)] opacity-60" />
      <div className="container-page">
        <SectionHeader
          id="agent-demo-title"
          tone="dark"
          eyebrow="Live preview"
          title={
            <>
              See an agent <em>at work</em>.
            </>
          }
          intro="Agents read, decide and act inside the tools you already use — with guardrails and a human in the loop where it matters. Pick a scenario."
        />

        <div
          role="tablist"
          aria-label="Agent scenarios"
          onKeyDown={(e) => {
            if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return
            const i = agentDemos.findIndex((d) => d.id === active)
            const next =
              agentDemos[
                (i + (e.key === "ArrowRight" ? 1 : -1) + agentDemos.length) % agentDemos.length
              ]
            choose(next.id)
            document.getElementById(`${uid}-tab-${next.id}`)?.focus()
          }}
          className="mx-auto mt-10 flex w-fit flex-wrap justify-center gap-1 rounded-full border bg-white/[0.04] p-1.5"
        >
          {agentDemos.map((d) => (
            <button
              key={d.id}
              type="button"
              role="tab"
              id={`${uid}-tab-${d.id}`}
              aria-selected={d.id === active}
              tabIndex={d.id === active ? 0 : -1}
              aria-controls={`${uid}-panel`}
              onClick={() => choose(d.id)}
              className={cn(
                "h-11 cursor-pointer rounded-full px-5 text-sm font-semibold transition-colors",
                d.id === active
                  ? "bg-brand-gradient text-white shadow-[0_10px_24px_-10px_rgb(var(--glow)/0.9)]"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {d.label}
            </button>
          ))}
        </div>

        <div
          id={`${uid}-panel`}
          role="tabpanel"
          aria-labelledby={`${uid}-tab-${demo.id}`}
          className="group/panel relative mx-auto mt-10 max-w-5xl overflow-hidden rounded-[1.75rem] border bg-[var(--ink-window)]/80 shadow-[0_50px_100px_-50px_rgb(0_0_0/0.8)]"
        >
          {/* Video-style progress bar while auto-playing */}
          {auto && (
            <span
              key={`progress-${demo.id}`}
              aria-hidden
              onAnimationEnd={next}
              style={{ animationPlayState: inView ? undefined : "paused" }}
              className="demo-progress bg-brand-gradient absolute inset-x-0 top-0 z-10 h-[3px] origin-left group-focus-within/panel:[animation-play-state:paused] group-hover/panel:[animation-play-state:paused]"
            />
          )}
          {/* Window chrome */}
          <div className="flex items-center gap-2 border-b px-5 py-3.5">
            <span className="size-3 rounded-full bg-[#ff5f57]" />
            <span className="size-3 rounded-full bg-[#febc2e]" />
            <span className="size-3 rounded-full bg-[#28c840]" />
            <span className="ml-3 font-mono text-xs text-muted-foreground">
              {demo.agent} · run #{demo.id.length * 1371}
            </span>
            <span className="ml-auto flex items-center gap-1.5 rounded-full bg-[#16a34a]/15 px-2.5 py-0.5 text-[0.7rem] font-bold text-[#6ee7a0]">
              <span className="size-1.5 rounded-full bg-[#4ade80]" /> Running
            </span>
          </div>

          <div key={demo.id} className="grid lg:grid-cols-[1fr_1.2fr]">
            {/* Input */}
            <div className="border-b p-6 md:p-8 lg:border-r lg:border-b-0">
              <p className="flex items-center gap-2 text-xs font-bold tracking-wider text-muted-foreground uppercase">
                <Mail aria-hidden className="size-4" /> Incoming
              </p>
              <div className="step-in mt-4 rounded-2xl border bg-white/[0.04] p-5">
                <p className="font-mono text-xs text-muted-foreground">{demo.input.from}</p>
                <p className="mt-2 leading-relaxed">{demo.input.body}</p>
              </div>

              <dl className="mt-8 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border p-4">
                  <dt className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Clock aria-hidden className="size-3.5" /> By hand
                  </dt>
                  <dd className="mt-1 font-bold">{demo.before}</dd>
                </div>
                <div className="rounded-2xl border border-[var(--g2)]/60 bg-[var(--g2)]/15 p-4">
                  <dt className="flex items-center gap-1.5 text-xs text-accent-text">
                    <Zap aria-hidden className="size-3.5" /> With the agent
                  </dt>
                  <dd className="mt-1 font-bold">{demo.after}</dd>
                </div>
              </dl>
              <p className="mt-3 text-xs text-muted-foreground">
                Illustrative example of a typical workflow.
              </p>
            </div>

            {/* Steps + output */}
            <div className="p-6 md:p-8">
              <p className="flex items-center gap-2 text-xs font-bold tracking-wider text-muted-foreground uppercase">
                <Bot aria-hidden className="size-4" /> Agent steps
              </p>
              <ol className="relative mt-4 space-y-3">
                <span
                  aria-hidden
                  className="absolute top-3 bottom-3 left-[0.9rem] w-px bg-gradient-to-b from-[var(--g1)] via-[var(--g2)] to-[var(--g3)]"
                />
                {demo.steps.map((s, i) => (
                  <li
                    key={s.tool}
                    style={{ "--i": i + 1 } as React.CSSProperties}
                    className="step-in relative flex gap-4"
                  >
                    <span className="bg-brand-gradient relative z-10 grid size-7 shrink-0 place-items-center rounded-full text-xs font-bold text-white">
                      {i + 1}
                    </span>
                    <span className="pt-0.5">
                      <span className="text-sm font-bold text-accent-text">{s.tool}</span>
                      <span className="block text-[0.95rem] text-foreground/90">{s.text}</span>
                    </span>
                  </li>
                ))}
              </ol>
              <div
                style={{ "--i": demo.steps.length + 1 } as React.CSSProperties}
                className="step-in mt-6 rounded-2xl bg-[linear-gradient(120deg,rgb(var(--glow-b)/0.25),rgb(var(--glow-p)/0.25))] p-5 ring-1 ring-white/10"
              >
                <p className="text-xs font-bold tracking-wider text-[var(--ink-chip)] uppercase">
                  Reply sent
                </p>
                <p className="mt-2 leading-relaxed">{demo.output}</p>
              </div>
            </div>
          </div>
        </div>

        <p className="mt-10 text-center">
          <Link
            href="/services/ai-automation"
            className="inline-flex items-center gap-2 font-semibold text-accent-text hover:underline"
          >
            How we build safe, reliable agents <ArrowRight aria-hidden className="size-4" />
          </Link>
        </p>
      </div>
    </section>
  )
}
