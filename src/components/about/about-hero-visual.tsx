import { Bot, Check, Cpu, Globe2, Layers, Sparkles } from "lucide-react"

/** Premium architectural visual representing AI, software engineering, and digital transformation. */
export function AboutHeroVisual() {
  return (
    <div
      aria-hidden
      className="theme-ink pointer-events-none relative isolate overflow-hidden rounded-2xl border border-[#1C4A3D] bg-[linear-gradient(155deg,#0A2620_0%,#0F3329_65%,#071C17_100%)] p-6 text-[#F7F5EE] shadow-[0_28px_60px_-30px_rgb(7_28_23/0.8)] select-none sm:p-8"
    >
      <div className="bg-grid absolute inset-0 -z-10 opacity-20 [mask-image:radial-gradient(ellipse_at_top_right,black_30%,transparent_85%)]" />

      {/* Top chrome */}
      <div className="flex items-center justify-between border-b border-[#1C4A3D] pb-3.5">
        <div className="flex items-center gap-2">
          <span className="grid size-8 place-items-center rounded-lg border border-[#2A5E4E] bg-[#164336] text-[#F0C75E]">
            <Sparkles className="size-4" />
          </span>
          <div>
            <p className="font-mono text-[0.6875rem] text-[#B4C4BC]">indemandlabs.core</p>
            <p className="text-xs font-semibold text-[#F7F5EE]">Building Intelligence. Creating Impact.</p>
          </div>
        </div>
        <span className="rounded-full border border-[#2A5E4E] bg-[#164336] px-2.5 py-0.5 font-mono text-[0.65rem] text-[#8FE0BF]">
          AI-First
        </span>
      </div>

      {/* Connected capability layers */}
      <div className="mt-5 space-y-2.5">
        {[
          {
            icon: Bot,
            title: "AI & Intelligent Automation",
            tag: "Agents · Workflows",
          },
          {
            icon: Layers,
            title: "Web & Application Engineering",
            tag: "Next.js · Mobile · SaaS",
          },
          {
            icon: Cpu,
            title: "Connected Systems & APIs",
            tag: "CRM · Databases · Cloud",
          },
          {
            icon: Globe2,
            title: "Digital Growth & Visibility",
            tag: "SEO · AEO/GEO · CRO",
          },
        ].map(({ icon: Icon, title, tag }) => (
          <div
            key={title}
            className="flex items-center justify-between gap-3 rounded-xl border border-[#1C4A3D] bg-[#071C17]/85 px-3.5 py-2.5"
          >
            <div className="flex items-center gap-3">
              <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-[#164336] text-[#8FE0BF]">
                <Icon className="size-3.5" />
              </span>
              <span className="text-xs font-semibold text-[#F7F5EE]">{title}</span>
            </div>
            <span className="font-mono text-[0.65rem] text-[#B4C4BC]">{tag}</span>
          </div>
        ))}
      </div>

      {/* Bottom commitment strip */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#1C4A3D] pt-3.5 text-[0.7rem] text-[#B4C4BC]">
        <span className="inline-flex items-center gap-1.5 text-[#8FE0BF]">
          <Check className="size-3.5" strokeWidth={2.5} /> End-to-End Execution
        </span>
        <span className="font-mono text-[#F0C75E]">US · UK · Canada · India</span>
      </div>
    </div>
  )
}
