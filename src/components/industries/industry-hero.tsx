import {
  ArrowRight,
  Building2,
  Check,
  GraduationCap,
  HeartPulse,
  Hotel,
  Landmark,
  Scale,
  ShoppingBag,
  Truck,
  type LucideIcon,
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import type { CSSProperties, ReactNode } from "react"

import { AccentText, Breadcrumbs } from "@/components/sections/page-hero"
import type { FlagshipIndustryPageData } from "@/data/flagship-industry-types"
import type { IndustrySlug } from "@/data/industries"
import { industryEditorialConfigs } from "@/data/industry-editorial-configs"
import { cn } from "@/lib/utils"

import { MockupSurface } from "./editorial-patterns"

/* ────────────────────────────────────────────────────────────────────────────
   Industry detail hero. One light, editorial two-column system for all eight
   industries; each industry gets its own image composition, crop, motif and
   icon so the pages feel related but never identical.
   ──────────────────────────────────────────────────────────────────────────── */

type Composition = "portrait" | "arch" | "collage" | "landscape"
type Motif = "pulse" | "ledger" | "route" | "chart" | "grid" | "none"

type Identity = {
  icon: LucideIcon
  composition: Composition
  motif: Motif
  /** object-position for the main crop, chosen per photo */
  focus: string
  /** second crop used by the collage composition */
  detailFocus?: string
  frame: "emerald" | "gold"
}

const identities: Record<IndustrySlug, Identity> = {
  healthcare: { icon: HeartPulse, composition: "portrait", motif: "pulse", focus: "38% 50%", frame: "emerald" },
  "legal-services": { icon: Scale, composition: "portrait", motif: "ledger", focus: "55% 50%", frame: "gold" },
  education: { icon: GraduationCap, composition: "arch", motif: "grid", focus: "50% 45%", frame: "emerald" },
  "retail-d2c": { icon: ShoppingBag, composition: "arch", motif: "none", focus: "30% 50%", frame: "gold" },
  "real-estate": {
    icon: Building2,
    composition: "collage",
    motif: "none",
    focus: "50% 40%",
    detailFocus: "85% 30%",
    frame: "emerald",
  },
  hospitality: {
    icon: Hotel,
    composition: "collage",
    motif: "none",
    focus: "45% 55%",
    detailFocus: "90% 80%",
    frame: "gold",
  },
  fintech: { icon: Landmark, composition: "landscape", motif: "chart", focus: "50% 50%", frame: "gold" },
  logistics: { icon: Truck, composition: "landscape", motif: "route", focus: "50% 55%", frame: "emerald" },
}

/** Entrance: the site's existing `step-in` keyframes, staggered; off for reduced motion. */
const enter = "motion-safe:animate-[step-in_0.7s_var(--ease-out-expo)_both]"
const delay = (ms: number) => ({ animationDelay: `${ms}ms` }) as CSSProperties

export function IndustryHero({ data }: { data: FlagshipIndustryPageData }) {
  const slug = data.slug as IndustrySlug
  const ed = industryEditorialConfigs[slug]
  const id = identities[slug]
  const Icon = id.icon

  return (
    <section
      aria-labelledby="industry-hero-title"
      className="relative isolate overflow-hidden border-b border-[#E7E2D4] bg-[#FAF8F2] text-[#0A2620]"
    >
      {/* Ambient light: soft emerald top-right, a whisper of gold lower-left */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60rem_34rem_at_88%_-8%,rgb(15_107_82/0.10),transparent_65%),radial-gradient(40rem_26rem_at_-6%_108%,rgb(212_165_55/0.08),transparent_70%)]"
      />

      <div className="container-page pt-8 pb-16 md:pt-12 md:pb-20 lg:pb-24">
        <Breadcrumbs
          items={[
            { name: "Industries", path: "/industries" },
            { name: data.name, path: `/industries/${data.slug}` },
          ]}
        />

        <div className="mt-10 grid grid-cols-1 items-center gap-12 md:mt-12 lg:grid-cols-12 lg:gap-10 xl:gap-16">
          {/* ── Copy ── */}
          <div className="lg:col-span-6 xl:col-span-6">
            <p
              className={cn(
                "inline-flex items-center gap-2 rounded-full border border-[#D6CFBB] bg-white/80 py-1.5 pr-3.5 pl-1.5 text-xs font-semibold tracking-[0.12em] text-[#0B4A3A] uppercase",
                enter,
              )}
            >
              <span className="grid size-6 place-items-center rounded-full bg-[#0F6B52] text-white">
                <Icon aria-hidden className="size-3.5" strokeWidth={2.25} />
              </span>
              {data.name}
            </p>

            <h1
              id="industry-hero-title"
              style={delay(80)}
              className={cn(
                "mt-6 max-w-[16ch] text-[2.125rem] leading-[1.1] font-extrabold tracking-tight text-balance text-[#0A2620] sm:text-[2.75rem] lg:text-[3rem] xl:text-[3.25rem]",
                enter,
              )}
            >
              <AccentText text={data.hero.headline} accent={data.hero.accent} />
            </h1>

            <p
              style={delay(160)}
              className={cn(
                "mt-6 max-w-[34rem] text-[1.0625rem] leading-[1.7] text-[#4F5D57] sm:text-lg",
                enter,
              )}
            >
              {data.hero.description}
            </p>

            <div style={delay(240)} className={cn("mt-8 flex flex-wrap items-center gap-3", enter)}>
              <Link
                href={`/contact?industry=${data.slug}&intent=project`}
                className="group inline-flex items-center gap-2 rounded-full bg-[#0F6B52] px-6 py-3.5 text-[0.9375rem] font-semibold text-white shadow-[0_12px_28px_-14px_rgb(11_74_58/0.7)] transition-[background-color,box-shadow,transform] duration-300 hover:-translate-y-px hover:bg-[#0B4A3A] hover:shadow-[0_16px_32px_-14px_rgb(11_74_58/0.8)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A537]"
              >
                Discuss Your Project
                <ArrowRight
                  aria-hidden
                  className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
                />
              </Link>
              <a
                href="#solutions"
                className="inline-flex items-center gap-2 rounded-full border border-[#D6CFBB] bg-white px-6 py-3.5 text-[0.9375rem] font-semibold text-[#0A2620] transition-colors duration-300 hover:border-[#0F6B52] hover:text-[#0F6B52] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6B52]"
              >
                Explore Our Solutions
              </a>
            </div>

            <ul
              style={delay(320)}
              aria-label={`${data.name} capabilities`}
              className={cn(
                "mt-10 grid gap-x-6 gap-y-3 border-t border-[#E7E2D4] pt-6 text-sm font-medium text-[#0A2620] sm:grid-cols-3",
                enter,
              )}
            >
              {ed.heroHighlights.slice(0, 3).map((h) => (
                <li key={h} className="flex items-start gap-2 leading-snug">
                  <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-[#0F6B52]" strokeWidth={2.5} />
                  {h}
                </li>
              ))}
            </ul>
          </div>

          {/* ── Visual ── */}
          <div style={delay(200)} className={cn("lg:col-span-6 xl:col-span-6", enter)}>
            <HeroVisual identity={id} src={ed.imageSrc} alt={ed.imageAlt} label={data.name} icon={Icon}>
              <MockupSurface card={ed.heroMockup} className="shadow-[0_24px_50px_-28px_rgb(10_38_32/0.45)]" />
            </HeroVisual>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ── Visual compositions ─────────────────────────────────────────────────── */

function HeroVisual({
  identity,
  src,
  alt,
  label,
  icon: Icon,
  children,
}: {
  identity: Identity
  src: string
  alt: string
  label: string
  icon: LucideIcon
  children: ReactNode
}) {
  const frameColor = identity.frame === "gold" ? "border-[#D4A537]/55" : "border-[#0F6B52]/35"
  const photo = (className: string, focus = identity.focus, sizes = "(min-width: 1024px) 40vw, 92vw") => (
    <div className={cn("relative overflow-hidden bg-[#E7E2D4]", className)}>
      <Image
        src={src}
        alt={alt}
        fill
        priority
        quality={85}
        sizes={sizes}
        style={{ objectPosition: focus }}
        className="object-cover motion-safe:animate-[hero-photo-in_1.4s_var(--ease-out-expo)_both]"
      />
    </div>
  )
  const chip = (
    <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#0B4A3A] shadow-sm">
      <Icon aria-hidden className="size-3.5 text-[#0F6B52]" />
      {label}
    </span>
  )
  const card = <div className="w-full max-w-[23.5rem]">{children}</div>

  switch (identity.composition) {
    /* Tall photo with an offset outline frame; card overlaps the lower-left edge */
    case "portrait":
      return (
        <div className="relative mx-auto max-w-[34rem] sm:pb-16 lg:mr-0 lg:pl-10">
          <div aria-hidden className={cn("absolute top-6 right-0 bottom-28 left-16 hidden rounded-[2rem] border sm:block sm:bottom-20 lg:left-24", frameColor, "translate-x-4 -translate-y-4")} />
          <div className="relative">
            {photo("aspect-[4/5] rounded-[2rem] shadow-[0_30px_60px_-36px_rgb(10_38_32/0.55)] sm:aspect-[5/6]")}
            {chip}
            <Motif motif={identity.motif} className="absolute right-5 bottom-5 hidden sm:block" />
          </div>
          <div className="relative mx-4 -mt-12 sm:absolute sm:bottom-0 sm:-left-2 sm:mx-0 sm:mt-0 lg:-left-6">{card}</div>
        </div>
      )

    /* Arched-top photo (an architectural, gallery feel); card overlaps the lower-right */
    case "arch":
      return (
        <div className="relative mx-auto max-w-[34rem] sm:pb-14 lg:mr-0">
          <div aria-hidden className={cn("absolute -top-3 left-6 hidden h-full w-[78%] rounded-t-full border sm:block", frameColor)} />
          <div className="relative w-[88%] sm:w-[78%]">
            {photo("aspect-[4/5] rounded-t-full rounded-b-[1.75rem] shadow-[0_30px_60px_-36px_rgb(10_38_32/0.55)]")}
            {identity.motif !== "none" && (
              <Motif motif={identity.motif} className="absolute bottom-5 left-5 hidden sm:block" />
            )}
          </div>
          <div className="relative -mt-12 ml-6 flex justify-end sm:absolute sm:right-0 sm:bottom-0 sm:mt-0 sm:ml-0">{card}</div>
        </div>
      )

    /* Large landscape photo plus a second, tighter crop of the same scene */
    case "collage":
      return (
        <div className="relative mx-auto max-w-[36rem] sm:pb-36 lg:mr-0">
          <div className="relative">
            {photo("aspect-[5/4] rounded-[1.75rem] shadow-[0_30px_60px_-36px_rgb(10_38_32/0.55)]")}
            {chip}
          </div>
          <div className="absolute -top-6 -right-3 hidden w-[34%] rounded-[1.25rem] border-4 border-[#FAF8F2] shadow-[0_20px_40px_-24px_rgb(10_38_32/0.5)] sm:block lg:-right-6">
            {photo("aspect-square rounded-[1rem]", identity.detailFocus, "14rem")}
          </div>
          <div aria-hidden className={cn("absolute -bottom-0 -left-4 hidden h-28 w-28 rounded-full border sm:block", frameColor)} />
          <div className="relative mx-4 -mt-12 sm:absolute sm:bottom-0 sm:left-6 sm:mx-0 sm:mt-0">{card}</div>
        </div>
      )

    /* Wide "operations" photo with a data motif; card docks beneath like a console */
    case "landscape":
      return (
        <div className="relative mx-auto max-w-[36rem] lg:mr-0">
          <div aria-hidden className={cn("absolute -top-4 -right-4 bottom-24 left-12 hidden rounded-[2rem] border sm:block", frameColor)} />
          <div className="relative">
            {photo("aspect-[4/3] rounded-[1.75rem] shadow-[0_30px_60px_-36px_rgb(10_38_32/0.55)]")}
            {chip}
            <Motif motif={identity.motif} className="absolute top-4 right-4 hidden sm:block" />
          </div>
          <div className="relative -mt-16 flex justify-end px-4 sm:px-6">{card}</div>
        </div>
      )
  }
}

/** Small line-art accents in brand gold/emerald, drawn over the photo on a white tile. */
function Motif({ motif, className }: { motif: Motif; className?: string }) {
  if (motif === "none") return null
  const paths: Record<Exclude<Motif, "none">, ReactNode> = {
    pulse: <path d="M4 22h14l5-12 7 22 6-16 4 6h16" />,
    ledger: (
      <>
        <path d="M12 10h32M12 18h32M12 26h22" />
        <path d="M38 30l4 4 8-9" stroke="#D4A537" />
      </>
    ),
    route: (
      <>
        <path d="M8 32c10 0 10-20 22-20s12 14 22 14" strokeDasharray="3 4" />
        <circle cx="8" cy="32" r="3" fill="#0F6B52" stroke="none" />
        <circle cx="52" cy="26" r="3" fill="#D4A537" stroke="none" />
      </>
    ),
    chart: (
      <>
        <path d="M8 34V8M8 34h48" stroke="#C9C1AA" />
        <path d="M12 28l10-8 9 5 11-12 10 4" />
        <circle cx="52" cy="17" r="2.5" fill="#D4A537" stroke="none" />
      </>
    ),
    grid: (
      <>
        <rect x="8" y="8" width="18" height="12" rx="2" />
        <rect x="32" y="8" width="18" height="12" rx="2" />
        <rect x="8" y="24" width="42" height="8" rx="2" stroke="#D4A537" />
      </>
    ),
  }
  return (
    <span
      aria-hidden
      className={cn("rounded-2xl bg-white/95 p-2.5 shadow-[0_10px_24px_-14px_rgb(10_38_32/0.5)]", className)}
    >
      <svg
        viewBox="0 0 60 42"
        className="h-9 w-[3.25rem]"
        fill="none"
        stroke="#0F6B52"
        strokeWidth="2.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {paths[motif]}
      </svg>
    </span>
  )
}

/** Target for the hero's "Explore Our Solutions" link; offset clears the sticky header. */
export function SolutionsAnchor() {
  return <span id="solutions" aria-hidden className="block scroll-mt-24" />
}
