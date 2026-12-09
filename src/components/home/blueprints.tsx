import { ArrowUpRight, Check } from "lucide-react"
import Link from "next/link"

import { SectionHeader } from "@/components/sections/section-header"
import { blueprints } from "@/data/blueprints"

/** Illustrative J-curve: a small dip while we build, then value grows. */
function JCurve({ id }: { id: string }) {
  return (
    <svg aria-hidden viewBox="0 0 200 70" className="h-16 w-full" preserveAspectRatio="none">
      <defs>
        <linearGradient id={`jc-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" style={{ stopColor: "var(--g1)" }} />
          <stop offset=".5" style={{ stopColor: "var(--g2)" }} />
          <stop offset="1" style={{ stopColor: "var(--g3)" }} />
        </linearGradient>
      </defs>
      <line x1="0" y1="44" x2="200" y2="44" stroke="currentColor" strokeOpacity=".15" />
      <line
        x1="72"
        y1="6"
        x2="72"
        y2="66"
        stroke="currentColor"
        strokeOpacity=".25"
        strokeDasharray="3 3"
      />
      <path
        d="M0 44 C 20 44, 30 60, 45 58 S 65 48, 72 44 S 140 14, 200 6"
        fill="none"
        stroke={`url(#jc-${id})`}
        strokeWidth="3"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
}

/** Example solution plans: how we'd solve common problems, with honest estimates. */
export function Blueprints({ className }: { className?: string }) {
  return (
    <section aria-labelledby="blueprints-title" className={className ?? "py-20 md:py-28"}>
      <div className="container-page">
        <SectionHeader
          id="blueprints-title"
          eyebrow="Example plans"
          title={
            <>
              How we&apos;d solve it, <em>with the numbers</em>.
            </>
          }
          intro="Four problems growing businesses share, and the system we'd build for each. Every figure is an estimate with its assumption shown, so you can judge it yourself."
        />

        <ul className="mt-14 grid gap-5 md:grid-cols-2">
          {blueprints.map((b) => (
            <li
              key={b.id}
              className="reveal flex flex-col rounded-[1.75rem] border bg-surface p-6 shadow-card md:p-8"
            >
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                <span className="rounded-full bg-signal-soft px-3 py-1 text-accent-text">
                  {b.industry}
                </span>
                <span className="rounded-full border px-3 py-1 text-muted-foreground">
                  Example plan · estimates
                </span>
              </div>
              <h3 className="mt-4 text-2xl leading-tight font-bold">{b.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">Plan for:</span> {b.planFor}.{" "}
                {b.problem}
              </p>

              <p className="mt-5 text-xs font-bold tracking-wider text-muted-foreground uppercase">
                What we&apos;d build
              </p>
              <ul className="mt-2 space-y-1.5 text-sm">
                {b.build.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check
                      aria-hidden
                      className="mt-0.5 size-4 shrink-0 text-accent-text"
                      strokeWidth={3}
                    />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-6">
                <div className="rounded-[1.25rem] bg-sunken p-4 text-foreground">
                  <JCurve id={b.id} />
                  <p className="-mt-1 flex justify-between text-[0.65rem] font-semibold text-muted-foreground">
                    <span>Build</span>
                    <span>First value</span>
                    <span>Year 1</span>
                  </p>
                  <dl className="mt-4 grid grid-cols-3 gap-3 border-t border-[var(--border-strong)] pt-4">
                    <div>
                      <dt className="text-[0.7rem] text-muted-foreground">First value</dt>
                      <dd className="text-lg font-bold">{b.firstValue}</dd>
                    </div>
                    <div>
                      <dt className="text-[0.7rem] text-muted-foreground">Hours back / yr*</dt>
                      <dd className="text-lg font-bold">{b.hoursBack}</dd>
                    </div>
                    <div>
                      <dt className="text-[0.7rem] text-muted-foreground">Value / yr*</dt>
                      <dd className="text-gradient text-lg font-extrabold">{b.value}</dd>
                    </div>
                  </dl>
                </div>
                <p className="mt-3 text-xs text-muted-foreground">* {b.assumption}</p>
              </div>
            </li>
          ))}
        </ul>

        <p className="mt-10 text-center">
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 font-semibold text-accent-text hover:underline"
          >
            Get a plan like this for your business <ArrowUpRight aria-hidden className="size-4" />
          </Link>
        </p>
      </div>
    </section>
  )
}
