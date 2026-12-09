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
  secondary?: { label: string; href: string }
}

/** Closing call-to-action: a full gradient stage with the studio's email front and centre. */
export function CtaPanel({
  title,
  text = "Share a few details and we'll reply within one business day with questions, a rough timeline and next steps.",
  primary = { label: "Start a project", href: "/contact" },
  secondary,
}: Props) {
  return (
    <section className="container-page py-20 md:py-28">
      <div className="gradient-pan relative isolate overflow-hidden rounded-[2rem] border border-[#1C4A3D] bg-[linear-gradient(120deg,#0A2620,#0F6B52_42%,#7A5D17_78%,#0B4A3A)] px-6 py-14 text-center text-[#F7F5EE] shadow-[0_40px_80px_-40px_rgb(10_38_32/0.55)] md:px-12 md:py-20">
        <NeuralCanvas
          rgb="143 224 191"
          pulseRgb="240 199 94"
          density={0.7}
          className="-z-10 opacity-45"
        />
        <Waves tone="light" className="inset-0 -z-10 h-full w-full opacity-50" />
        <div className="pointer-events-none absolute -top-24 -left-24 -z-10 size-72 rounded-full bg-white/10 blur-3xl" />
        <div className="pointer-events-none absolute -right-20 -bottom-28 -z-10 size-80 rounded-full bg-[#D4A537]/25 blur-3xl" />

        <h2 className="mx-auto max-w-3xl text-[1.75rem] leading-[1.18] text-[#F7F5EE] sm:text-[2.125rem] lg:text-[2.625rem] [&_em]:!bg-none [&_em]:!text-[#F0C75E] [&_em]:underline [&_em]:decoration-[#F0C75E]/40 [&_em]:decoration-4 [&_em]:underline-offset-[0.18em]">
          {title}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base leading-[1.65] text-[#F7F5EE]/85 md:text-[1.0625rem]">{text}</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link
            href={primary.href}
            className={buttonVariants({
              variant: "secondary",
              size: "lg",
              className:
                "bg-[#F0C75E] text-[#0A2620] shadow-[0_14px_30px_-12px_rgb(0_0_0/0.45)] hover:bg-[#D9B45A]",
            })}
          >
            {primary.label} <ArrowUpRight aria-hidden />
          </Link>
          {secondary ? (
            <Link
              href={secondary.href}
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "border-white/40 bg-white/10 text-white hover:bg-white/20",
              )}
            >
              {secondary.label}
            </Link>
          ) : (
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
          )}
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
