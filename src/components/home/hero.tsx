import { ArrowRight, ArrowUpRight, Check } from "lucide-react"
import Link from "next/link"

import { Waves } from "@/components/brand/ai-visuals"
import { buttonVariants } from "@/components/ui/button"
import { CountUp } from "@/components/brand/count-up"
import { heroStats } from "@/data/home"
import { cn } from "@/lib/utils"

import { AiHub } from "./ai-hub"

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="hero-shell relative -mt-24 overflow-hidden pt-24"
    >
      {/* Aurora + waves backdrop */}
      <div className="bg-dots pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_65%)]" />
      {/* Drifting aurora — a CSS "background video" */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-40 h-[52rem] blur-3xl"
      >
        <div className="aurora-a absolute top-0 left-[12%] size-[30rem] rounded-full bg-[var(--g1)]/25" />
        <div className="aurora-b absolute top-10 right-[10%] size-[34rem] rounded-full bg-[var(--g3)]/20" />
        <div className="aurora-c absolute top-48 left-[38%] size-[26rem] rounded-full bg-[var(--g2)]/25" />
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
          className="mx-auto mt-8 max-w-4xl text-[2.4rem] leading-[1.04] sm:text-5xl lg:text-[4rem] xl:text-[4.4rem]"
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
        <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
          We build the software and <strong className="font-bold text-foreground">AI agents</strong>{" "}
          your business runs on, so your team spends less time on manual work and more time growing.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link href="/contact" className={buttonVariants({ size: "lg" })}>
            Book a free consultation <ArrowUpRight aria-hidden />
          </Link>
          <Link href="#agent-demo" className={buttonVariants({ variant: "outline", size: "lg" })}>
            See an agent at work
          </Link>
        </div>
        <p className="mt-4 flex flex-wrap items-center justify-center gap-x-2 text-sm text-muted-foreground">
          <Check aria-hidden className="size-4 text-accent-text" strokeWidth={3} />
          Complimentary consultation · No cost, no commitment
        </p>

        <AiHub className="mt-16 text-left md:mt-20" />

        <ul className="mx-auto mt-12 grid max-w-5xl grid-cols-2 gap-y-8 border-t border-[var(--border-strong)] pt-10 lg:grid-cols-4">
          {heroStats.map((s, i) => (
            <li
              key={s.label}
              className={cn(
                "flex flex-col items-center px-4",
                i % 2 === 1 && "border-l border-[var(--border-strong)]",
                i === 2 && "lg:border-l",
              )}
            >
              <span className="text-gradient text-4xl font-extrabold tracking-[-0.04em] md:text-5xl">
                <CountUp value={s.value} />
              </span>
              <span
                aria-hidden
                className="accent-bar bg-brand-gradient mt-3 h-1 w-8 rounded-full"
              />
              <span className="mt-2 text-sm text-muted-foreground">{s.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
