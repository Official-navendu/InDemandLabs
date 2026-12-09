import { ArrowUpRight, Check } from "lucide-react"
import Link from "next/link"

import { SectionHeader } from "@/components/sections/section-header"
import { buttonVariants } from "@/components/ui/button"
import { engagementModels } from "@/data/home"
import { cn } from "@/lib/utils"

/** Engagement models as pricing cards, with the most common choice lifted. */
export function PricingCards() {
  return (
    <section aria-labelledby="engagement-title" className="bg-sunken py-20 md:py-28">
      <div className="container-page">
        <SectionHeader
          id="engagement-title"
          eyebrow="Engagement models"
          title={
            <>
              Three ways to <em>work with us</em>.
            </>
          }
          intro="Start with a fixed-price project, grow into a dedicated team, keep things healthy with a retainer — or mix them."
        />

        <div className="mx-auto mt-14 grid max-w-6xl items-stretch gap-5 lg:grid-cols-3">
          {engagementModels.map((m) => {
            const hot = m.id === "dedicated-team"
            return (
              <article
                key={m.id}
                className={cn(
                  "reveal relative flex flex-col rounded-[1.75rem] p-7 md:p-8",
                  hot
                    ? "spin-border shadow-[0_40px_80px_-40px_rgb(15_107_82/0.35)] lg:-my-4 lg:py-12"
                    : "border bg-surface",
                )}
              >
                {hot && (
                  <span className="bg-brand-gradient absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full px-4 py-1 text-xs font-bold whitespace-nowrap text-white">
                    Most chosen
                  </span>
                )}
                <h3 className="text-xl font-bold">{m.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">Best for {m.bestFor}.</p>
                <p className="mt-6 text-sm text-muted-foreground">From</p>
                <p className="text-3xl font-extrabold tracking-[-0.03em] md:text-[2.25rem]">
                  {m.from.usd}
                  <span className="ml-2 align-middle font-mono text-sm font-normal text-muted-foreground">
                    {m.from.inr}
                  </span>
                </p>
                <p className="mt-1 text-sm text-muted-foreground">{m.billing}</p>
                <ul className="mt-6 space-y-3 border-t pt-6">
                  {m.points.map((p) => (
                    <li key={p} className="flex gap-3 text-[0.95rem]">
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-signal-soft text-accent-text">
                        <Check aria-hidden className="size-3" strokeWidth={3} />
                      </span>
                      {p}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className={buttonVariants({
                    variant: hot ? "primary" : "outline",
                    className: "mt-8 w-full",
                  })}
                >
                  Get a quote <ArrowUpRight aria-hidden />
                </Link>
              </article>
            )
          })}
        </div>

        <p className="mt-12 text-center text-sm text-muted-foreground lg:mt-16">
          Prices are starting points.{" "}
          <Link href="/engagement" className="font-semibold text-accent-text hover:underline">
            Compare the models in detail →
          </Link>
        </p>
      </div>
    </section>
  )
}
