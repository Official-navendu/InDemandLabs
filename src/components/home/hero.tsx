import { ArrowUpRight, Check } from "lucide-react"
import Link from "next/link"

import { HeroDashboard } from "./hero-dashboard"

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative -mt-24 overflow-hidden pt-24">
      {/* Dot grid + soft emerald glow (top-left) and warm gold wash (right) */}
      <div className="bg-dots pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_90%)]" />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -left-40 size-[38rem] rounded-full bg-[#0F6B52]/14 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-0 -right-40 size-[32rem] rounded-full bg-[#D4A537]/10 blur-3xl"
      />

      <div className="container-page relative grid items-center gap-14 pt-12 pb-20 md:pt-16 lg:pb-24 min-[1180px]:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)] min-[1180px]:gap-10">
        <div>
          <h1
            id="hero-title"
            className="text-[2.5rem] leading-[1.06] tracking-[-0.035em] sm:max-[1179px]:text-[3.25rem] min-[1180px]:text-[clamp(3.25rem,4.6vw,3.85rem)]"
          >
            <span className="line-mask">
              <span className="line-rise">
                Building <em>Intelligence</em>.
              </span>
            </span>
            <span className="line-mask">
              <span className="line-rise" style={{ "--i": 1 } as React.CSSProperties}>
                Creating Impact.
              </span>
            </span>
          </h1>
          <p className="mt-6 max-w-[36rem] text-[1.0625rem] leading-[1.65] text-[#4F5D57] md:text-[1.25rem]">
            We build the software and{" "}
            <strong className="font-bold text-[#0A2620]">AI agents</strong> your business runs on,
            so your team spends less time on manual work and more time growing.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="bg-brand-gradient inline-flex h-14 items-center gap-2.5 rounded-full px-8 text-base font-semibold text-white shadow-[0_14px_30px_-14px_rgb(11_74_58/0.7)] transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_34px_-14px_rgb(11_74_58/0.75)]"
            >
              Book a free consultation <ArrowUpRight aria-hidden className="size-4" />
            </Link>
            <Link
              href="#agent-demo"
              className="inline-flex h-14 items-center rounded-full border border-[#DCD5C3] bg-white/70 px-8 text-base font-semibold text-[#0A2620] transition-colors duration-200 hover:border-[#0F6B52] hover:bg-white"
            >
              See an agent at work
            </Link>
          </div>

          <p className="mt-6 flex items-center gap-2.5 text-[0.9375rem] text-[#4F5D57]">
            <Check aria-hidden className="size-4 text-[#0F6B52]" strokeWidth={2.5} />
            Complimentary consultation · No cost, no commitment
          </p>
        </div>

        <HeroDashboard className="mx-auto w-full max-w-[38rem] min-[1180px]:max-w-none" />
      </div>
    </section>
  )
}
