import { ArrowUpRight, Mail } from "lucide-react"
import Link from "next/link"

import { NeuralCanvas } from "@/components/brand/neural-canvas"
import { Waves } from "@/components/brand/ai-visuals"
import { buttonVariants } from "@/components/ui/button"
import { siteConfig } from "@/config/site"
import { cn } from "@/lib/utils"

type Props = {
  title: React.ReactNode
  text?: string
  primary?: { label: string; href: string }
}

/** Closing call-to-action: a full gradient stage with the studio's email front and centre. */
export function CtaPanel({
  title,
  text = "Share a few details and we'll reply within one business day with questions, a rough timeline and next steps.",
  primary = { label: "Start a project", href: "/contact" },
}: Props) {
  return (
    <section className="container-page py-20 md:py-28">
      <div className="gradient-pan relative isolate overflow-hidden rounded-[2rem] bg-[linear-gradient(120deg,var(--cta-1),var(--cta-2)_30%,var(--cta-3)_55%,var(--cta-2)_80%,var(--cta-1))] px-6 py-14 text-center text-white shadow-[0_40px_80px_-40px_rgb(var(--glow-2)/0.7)] md:px-12 md:py-20">
        <NeuralCanvas
          rgb="255 255 255"
          pulseRgb="255 255 255"
          density={0.7}
          className="-z-10 opacity-50"
        />
        <Waves tone="light" className="inset-0 -z-10 h-full w-full opacity-60" />
        <div className="pointer-events-none absolute -top-24 -left-24 -z-10 size-72 rounded-full bg-white/15 blur-3xl" />
        <div className="pointer-events-none absolute -right-20 -bottom-28 -z-10 size-80 rounded-full bg-[var(--g3)]/50 blur-3xl" />

        <h2 className="mx-auto max-w-3xl text-4xl leading-[1.05] text-white md:text-6xl [&_em]:!bg-none [&_em]:!text-white [&_em]:underline [&_em]:decoration-white/40 [&_em]:decoration-4 [&_em]:underline-offset-[0.18em]">
          {title}
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg text-white/85">{text}</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link
            href={primary.href}
            className={buttonVariants({
              variant: "secondary",
              size: "lg",
              className:
                "bg-white text-[var(--cta-ink)] shadow-[0_14px_30px_-12px_rgb(0_0_0/0.45)] hover:bg-white/90",
            })}
          >
            {primary.label} <ArrowUpRight aria-hidden />
          </Link>
          <a
            href={siteConfig.contact.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "border-white/40 bg-white/10 text-white hover:bg-white/20",
            )}
          >
            Book a call
          </a>
        </div>
        <a
          href={`mailto:${siteConfig.contact.email}`}
          className="mt-10 inline-flex items-center gap-2 text-white/85 underline-offset-4 hover:text-white hover:underline"
        >
          <Mail aria-hidden className="size-4" /> {siteConfig.contact.email}
        </a>
      </div>
    </section>
  )
}
