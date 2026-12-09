import { ArrowRight, ArrowUpRight, Check } from "lucide-react"
import Link from "next/link"

import { Waves } from "@/components/brand/ai-visuals"
import { buttonVariants } from "@/components/ui/button"
import { proofPoints } from "@/data/home"

import { AiHub } from "./ai-hub"

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative -mt-24 overflow-hidden pt-24">
      {/* Aurora + waves backdrop */}
      <div className="bg-dots pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_65%)]" />
      {/* Drifting aurora — a CSS "background video" */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-40 h-[52rem] blur-3xl"
      >
        <div className="aurora-a absolute top-0 left-[12%] size-[30rem] rounded-full bg-[#0F6B52]/16" />
        <div className="aurora-b absolute top-10 right-[10%] size-[34rem] rounded-full bg-[#D4A537]/16" />
        <div className="aurora-c absolute top-48 left-[38%] size-[26rem] rounded-full bg-[#8FE0BF]/20" />
      </div>
      <Waves className="bottom-[18%] left-0 h-[45%] w-full opacity-60" />

      <div className="container-page relative pt-14 pb-14 text-center md:pt-20 lg:pb-20">
        <Link
          href="/services/ai-automation"
          className="group glass mx-auto inline-flex items-center gap-2 rounded-full py-1.5 pr-4 pl-1.5 text-sm font-semibold"
        >
          <span className="bg-brand-gradient rounded-full px-2.5 py-0.5 text-xs text-white">
            New
          </span>
          Custom AI agents for your business
          <ArrowRight
            aria-hidden
            className="size-4 text-accent-text transition-transform group-hover:translate-x-0.5"
          />
        </Link>

        <h1
          id="hero-title"
          className="mx-auto mt-8 max-w-4xl text-[2.125rem] leading-[1.12] sm:text-[2.75rem] lg:text-[3.35rem] xl:text-[3.6rem]"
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
        <p className="mx-auto mt-6 max-w-2xl text-base leading-[1.65] text-muted-foreground md:text-[1.0625rem]">
          We design and ship <strong className="font-bold text-foreground">AI agents</strong>,
          automation and the web, SaaS and mobile products around them — so your team spends time on
          the work only people can do.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link href="/contact" className={buttonVariants({ size: "lg" })}>
            Start a project <ArrowUpRight aria-hidden />
          </Link>
          <Link href="#agent-demo" className={buttonVariants({ variant: "outline", size: "lg" })}>
            See an agent at work
          </Link>
        </div>

        <AiHub className="mt-16 text-left md:mt-20" />

        <ul className="mx-auto mt-10 flex max-w-5xl flex-wrap justify-center gap-x-8 gap-y-3 text-sm">
          {proofPoints.map((p) => (
            <li key={p.label} className="flex items-center gap-2" title={p.detail}>
              <span className="grid size-5 place-items-center rounded-full bg-signal-soft text-accent-text">
                <Check aria-hidden className="size-3" strokeWidth={3} />
              </span>
              <span className="font-semibold">{p.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
