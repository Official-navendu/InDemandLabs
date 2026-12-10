"use client"

import { useState, type ReactNode } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react"
import { Breadcrumbs, AccentText } from "@/components/sections/page-hero"
import { RevealBlock } from "@/components/motion/reveal"
import type { FlagshipIndustryPageData } from "@/data/flagship-industry-types"

export type HeroMockupCard = {
  badge: string
  title: string
  subtitle: string
  rows: readonly { label: string; value: string; tone?: "emerald" | "gold" | "neutral" }[]
  footerNote?: string
}

export type JourneyStage = {
  stage: string
  headline: string
  detail: string
  touchpoint: string
  outcome: string
}

export type AssistantScenario = {
  id: string
  label: string
  userPrompt: string
  assistantReply: string
  systemAction: string
}

function HeroCtaGroup({ slug, dark = false }: { slug: string; dark?: boolean }) {
  return (
    <div className="mt-7 flex flex-wrap items-center gap-3.5">
      <Link
        href={`/contact?industry=${slug}`}
        className="inline-flex items-center gap-2 rounded-full bg-[#0F6B52] px-6 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-[#0B4A3A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A537]"
      >
        Book a Consultation
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
      <Link
        href={`/contact?industry=${slug}&intent=project`}
        className={
          dark
            ? "inline-flex items-center gap-2 rounded-full border border-[#2A5E4E] bg-[#0F3329] px-6 py-3.5 text-[15px] font-semibold text-[#F7F5EE] transition-colors hover:border-[#D4A537] hover:text-[#F0C75E]"
            : "inline-flex items-center gap-2 rounded-full border border-[#D6CFBB] bg-white px-6 py-3.5 text-[15px] font-semibold text-[#0A2620] transition-colors hover:border-[#0F6B52] hover:text-[#0F6B52]"
        }
      >
        Discuss Your Project
      </Link>
    </div>
  )
}

function MockupSurface({
  card,
  dark = false,
  className = "",
}: {
  card: HeroMockupCard
  dark?: boolean
  className?: string
}) {
  return (
    <div
      className={`${
        dark
          ? "border-[#1C4A3D] bg-[#0F3329]/95 text-[#F7F5EE]"
          : "border-[#E7E2D4] bg-white/95 text-[#0A2620]"
      } rounded-2xl border p-5 shadow-xl ${className}`}
    >
      <div className="flex items-center justify-between gap-3">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] ${
            dark ? "bg-[#164336] text-[#F0C75E]" : "bg-[#E6F1EA] text-[#0B5440]"
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#D4A537]" />
          {card.badge}
        </span>
        <span className={`text-xs font-medium ${dark ? "text-[#B4C4BC]" : "text-[#4F5D57]"}`}>
          Illustrative UI
        </span>
      </div>
      <p className={`mt-3 text-[16px] font-bold leading-snug ${dark ? "text-[#F7F5EE]" : "text-[#0A2620]"}`}>
        {card.title}
      </p>
      <p className={`mt-1 text-[13px] ${dark ? "text-[#B4C4BC]" : "text-[#4F5D57]"}`}>{card.subtitle}</p>
      <div className="mt-4 space-y-2.5">
        {card.rows.map((row) => (
          <div
            key={row.label}
            className={`flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-[13px] ${
              dark ? "bg-[#071C17] border border-[#1C4A3D]" : "bg-[#FAF8F2] border border-[#E7E2D4]"
            }`}
          >
            <span className={dark ? "text-[#B4C4BC]" : "text-[#4F5D57]"}>{row.label}</span>
            <span
              className={`font-semibold ${
                row.tone === "gold"
                  ? dark
                    ? "text-[#F0C75E]"
                    : "text-[#9A6F10]"
                  : row.tone === "emerald"
                    ? dark
                      ? "text-[#8FE0BF]"
                      : "text-[#0F6B52]"
                    : dark
                      ? "text-[#F7F5EE]"
                      : "text-[#0A2620]"
              }`}
            >
              {row.value}
            </span>
          </div>
        ))}
      </div>
      {card.footerNote && (
        <p className={`mt-3 text-xs ${dark ? "text-[#9AA59F]" : "text-[#4F5D57]"}`}>{card.footerNote}</p>
      )}
    </div>
  )
}

/** Hero Pattern 1: Split Editorial + Photographic Canvas + Floating Mockup (Healthcare, Legal) */
export function SplitHeroWithFloatingUI({
  data,
  imageSrc,
  imageAlt,
  mockup,
  darkTheme = false,
}: {
  data: FlagshipIndustryPageData
  imageSrc: string
  imageAlt: string
  mockup: HeroMockupCard
  darkTheme?: boolean
}) {
  return (
    <section
      className={
        darkTheme
          ? "relative overflow-hidden border-b border-[#1C4A3D] bg-[#0A2620] text-[#F7F5EE]"
          : "relative overflow-hidden border-b border-[#E7E2D4] bg-[#FAF8F2] text-[#0A2620]"
      }
    >
      <div className="mx-auto max-w-7xl px-6 pb-16 pt-28 sm:px-8 lg:px-10 lg:pb-20 lg:pt-32">
        <div className={darkTheme ? "[&_a]:text-[#B4C4BC] [&_li]:text-[#B4C4BC] [&_[aria-current]]:text-[#F7F5EE]" : ""}>
          <Breadcrumbs
            items={[
              { name: "Industries", path: "/industries" },
              { name: data.name, path: `/industries/${data.slug}` },
            ]}
          />
        </div>

        <div className="mt-6 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <span
              className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[12px] font-semibold uppercase tracking-[0.14em] ${
                darkTheme
                  ? "border-[#2A5E4E] bg-[#0F3329] text-[#F0C75E]"
                  : "border-[#D6CFBB] bg-[#E6F1EA] text-[#0B5440]"
              }`}
            >
              {data.name}
            </span>
            <h1
              className={`mt-5 text-[34px] font-extrabold leading-[1.12] tracking-tight sm:text-[44px] lg:text-[50px] ${
                darkTheme
                  ? "text-[#F7F5EE] [&_em]:bg-[linear-gradient(115deg,#8fe0bf_0%,#f4c96b_100%)]!"
                  : "text-[#0A2620]"
              }`}
            >
              <AccentText text={data.hero.headline} accent={data.hero.accent} />
            </h1>
            <p
              className={`mt-5 max-w-xl text-[16px] leading-[1.65] sm:text-[17px] ${
                darkTheme ? "text-[#B4C4BC]" : "text-[#4F5D57]"
              }`}
            >
              {data.hero.description}
            </p>
            <HeroCtaGroup slug={data.slug} dark={darkTheme} />
          </div>

          <div className="relative lg:col-span-6">
            <div
              className={`relative aspect-[16/11] overflow-hidden rounded-3xl border shadow-2xl ${
                darkTheme ? "border-[#1C4A3D]" : "border-[#E7E2D4]"
              }`}
            >
              <Image
                src={imageSrc}
                alt={imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background: "linear-gradient(180deg, rgba(10,38,32,0.05) 0%, rgba(10,38,32,0.45) 100%)",
                }}
              />
            </div>
            <div className="relative z-10 mx-4 -mt-14 sm:mx-0 sm:ml-auto sm:mr-6 sm:max-w-sm">
              <MockupSurface card={mockup} dark={darkTheme} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/** Hero Pattern 2: Full-Bleed Architectural / Photographic Overlay Hero (Real Estate, Hospitality) */
export function FullBleedOverlayHero({
  data,
  imageSrc,
  imageAlt,
  mockup,
}: {
  data: FlagshipIndustryPageData
  imageSrc: string
  imageAlt: string
  mockup: HeroMockupCard
}) {
  return (
    <section className="relative min-h-[600px] overflow-hidden border-b border-[#1C4A3D] bg-[#0A2620] text-[#F7F5EE]">
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(95deg, rgba(10,38,32,0.94) 0%, rgba(10,38,32,0.82) 52%, rgba(10,38,32,0.52) 100%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 pb-16 pt-28 sm:px-8 lg:px-10 lg:pb-20 lg:pt-36">
        <div className="[&_a]:text-[#CFE3D7] [&_li]:text-[#CFE3D7] [&_[aria-current]]:text-[#F7F5EE]">
          <Breadcrumbs
            items={[
              { name: "Industries", path: "/industries" },
              { name: data.name, path: `/industries/${data.slug}` },
            ]}
          />
        </div>

        <div className="mt-8 grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#2A5E4E] bg-[#0F3329]/90 px-3.5 py-1.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#F0C75E]">
              {data.name}
            </span>
            <h1 className="mt-5 text-[34px] font-extrabold leading-[1.12] tracking-tight text-[#F7F5EE] [&_em]:bg-[linear-gradient(115deg,#8fe0bf_0%,#f4c96b_100%)]! sm:text-[46px] lg:text-[52px]">
              <AccentText text={data.hero.headline} accent={data.hero.accent} />
            </h1>
            <p className="mt-5 max-w-2xl text-[16px] leading-[1.65] text-[#E2EFE7] sm:text-[17px]">
              {data.hero.description}
            </p>
            <HeroCtaGroup slug={data.slug} dark />
          </div>

          <div className="lg:col-span-5">
            <MockupSurface card={mockup} dark />
          </div>
        </div>
      </div>
    </section>
  )
}

/** Hero Pattern 3: Deep Emerald Command Center Hero (Fintech, Logistics) */
export function DeepEmeraldCommandHero({
  data,
  imageSrc,
  imageAlt,
  mockup,
  highlights,
}: {
  data: FlagshipIndustryPageData
  imageSrc: string
  imageAlt: string
  mockup: HeroMockupCard
  highlights: readonly string[]
}) {
  return (
    <section className="relative overflow-hidden border-b border-[#1C4A3D] bg-[#0A2620] text-[#F7F5EE]">
      <div className="mx-auto max-w-7xl px-6 pb-16 pt-28 sm:px-8 lg:px-10 lg:pb-20 lg:pt-32">
        <div className="[&_a]:text-[#B4C4BC] [&_li]:text-[#B4C4BC] [&_[aria-current]]:text-[#F7F5EE]">
          <Breadcrumbs
            items={[
              { name: "Industries", path: "/industries" },
              { name: data.name, path: `/industries/${data.slug}` },
            ]}
          />
        </div>

        <div className="mt-8 grid items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#2A5E4E] bg-[#0F3329] px-3.5 py-1.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#F0C75E]">
              {data.name}
            </span>
            <h1 className="mt-5 text-[34px] font-extrabold leading-[1.12] tracking-tight text-[#F7F5EE] [&_em]:bg-[linear-gradient(115deg,#8fe0bf_0%,#f4c96b_100%)]! sm:text-[44px] lg:text-[50px]">
              <AccentText text={data.hero.headline} accent={data.hero.accent} />
            </h1>
            <p className="mt-5 max-w-xl text-[16px] leading-[1.65] text-[#B4C4BC] sm:text-[17px]">
              {data.hero.description}
            </p>
            <HeroCtaGroup slug={data.slug} dark />

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {highlights.slice(0, 3).map((item) => (
                <div
                  key={item}
                  className="rounded-xl border border-[#1C4A3D] bg-[#0F3329] px-3.5 py-3 text-[13px] font-medium text-[#E2EFE7]"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4 lg:col-span-6">
            <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-[#1C4A3D]">
              <Image
                src={imageSrc}
                alt={imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <MockupSurface card={mockup} dark />
          </div>
        </div>
      </div>
    </section>
  )
}

/** Hero Pattern 4: Wide Ivory Header + Overlapping Canvas & Product Console (Education, Retail D2C) */
export function WideCanvasOverlapHero({
  data,
  imageSrc,
  imageAlt,
  mockup,
}: {
  data: FlagshipIndustryPageData
  imageSrc: string
  imageAlt: string
  mockup: HeroMockupCard
}) {
  return (
    <section className="border-b border-[#E7E2D4] bg-[#FAF8F2] text-[#0A2620]">
      <div className="mx-auto max-w-7xl px-6 pb-16 pt-28 sm:px-8 lg:px-10 lg:pt-32">
        <Breadcrumbs
          items={[
            { name: "Industries", path: "/industries" },
            { name: data.name, path: `/industries/${data.slug}` },
          ]}
        />

        <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D6CFBB] bg-[#E6F1EA] px-3.5 py-1.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0B5440]">
              {data.name}
            </span>
            <h1 className="mt-4 text-[34px] font-extrabold leading-[1.12] tracking-tight text-[#0A2620] sm:text-[46px] lg:text-[52px]">
              <AccentText text={data.hero.headline} accent={data.hero.accent} />
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="text-[15.5px] leading-[1.65] text-[#4F5D57]">{data.hero.description}</p>
            <HeroCtaGroup slug={data.slug} />
          </div>
        </div>

        <div className="relative mt-10">
          <div className="relative aspect-[16/8] overflow-hidden rounded-3xl border border-[#E7E2D4] shadow-lg">
            <Image
              src={imageSrc}
              alt={imageAlt}
              fill
              priority
              sizes="(max-width: 1280px) 100vw, 1200px"
              className="object-cover"
            />
          </div>
          <div className="relative z-10 mx-4 -mt-16 sm:mx-0 sm:ml-auto sm:mr-8 sm:max-w-md">
            <MockupSurface card={mockup} />
          </div>
        </div>
      </div>
    </section>
  )
}

/** Editorial Asymmetric Image + Content Split */
export function AsymmetricImageSplit({
  eyebrow,
  title,
  description,
  imageSrc,
  imageAlt,
  bullets,
  imagePosition = "left",
  surface = "ivory",
  overlayCard,
}: {
  eyebrow: string
  title: string
  description: string
  imageSrc: string
  imageAlt: string
  bullets: readonly { title: string; detail: string }[]
  imagePosition?: "left" | "right"
  surface?: "ivory" | "beige" | "white"
  overlayCard?: { label: string; value: string }
}) {
  const bg =
    surface === "beige" ? "bg-[#F3EFE4]" : surface === "white" ? "bg-white" : "bg-[#FAF8F2]"

  const imageCol = (
    <div className="relative lg:col-span-6">
      <div className="relative aspect-[16/11] overflow-hidden rounded-3xl border border-[#E7E2D4] shadow-md">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />
      </div>
      {overlayCard && (
        <div className="mt-4 inline-flex items-center gap-3 rounded-2xl border border-[#D6CFBB] bg-white px-4 py-3 shadow-sm sm:absolute sm:bottom-4 sm:left-4 sm:mt-0">
          <span className="h-2.5 w-2.5 rounded-full bg-[#0F6B52]" />
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#4F5D57]">
              {overlayCard.label}
            </p>
            <p className="text-[13px] font-bold text-[#0A2620]">{overlayCard.value}</p>
          </div>
        </div>
      )}
    </div>
  )

  const copyCol = (
    <div className="lg:col-span-6">
      <span className="inline-block text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0F6B52]">
        {eyebrow}
      </span>
      <h2 className="mt-3 text-[28px] font-extrabold leading-[1.2] text-[#0A2620] sm:text-[34px]">
        {title}
      </h2>
      <p className="mt-4 text-[16px] leading-[1.65] text-[#4F5D57]">{description}</p>
      <div className="mt-6 space-y-4">
        {bullets.map((item) => (
          <div
            key={item.title}
            className="flex items-start gap-3.5 rounded-2xl border border-[#E7E2D4] bg-white p-4"
          >
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0F6B52]" aria-hidden="true" />
            <div>
              <h3 className="text-[16px] font-bold text-[#0A2620]">{item.title}</h3>
              <p className="mt-1 text-[14px] leading-[1.55] text-[#4F5D57]">{item.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )

  return (
    <section className={`border-b border-[#E7E2D4] py-16 lg:py-20 ${bg}`}>
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
        <RevealBlock>
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {imagePosition === "left" ? (
              <>
                {imageCol}
                {copyCol}
              </>
            ) : (
              <>
                {copyCol}
                {imageCol}
              </>
            )}
          </div>
        </RevealBlock>
      </div>
    </section>
  )
}

/** Full-bleed photographic editorial band with anchored dark emerald panel */
export function FullBleedVisualBand({
  eyebrow,
  title,
  description,
  imageSrc,
  imageAlt,
  points,
  ctaHref,
  ctaLabel = "Explore Architecture",
}: {
  eyebrow: string
  title: string
  description: string
  imageSrc: string
  imageAlt: string
  points: readonly string[]
  ctaHref: string
  ctaLabel?: string
}) {
  return (
    <section className="relative overflow-hidden border-b border-[#1C4A3D] bg-[#0A2620] py-16 text-[#F7F5EE] lg:py-24">
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        sizes="100vw"
        className="object-cover opacity-35"
      />
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(120deg, rgba(10,38,32,0.92) 0%, rgba(11,74,58,0.8) 100%)",
        }}
      />
      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#F0C75E]">
              {eyebrow}
            </span>
            <h2 className="mt-3 text-[28px] font-extrabold leading-[1.2] text-[#F7F5EE] sm:text-[36px]">
              {title}
            </h2>
            <p className="mt-4 max-w-2xl text-[16px] leading-[1.65] text-[#CFE3D7]">{description}</p>
          </div>
          <div className="rounded-3xl border border-[#2A5E4E] bg-[#0F3329]/95 p-6 lg:col-span-5">
            <ul className="space-y-3">
              {points.map((pt) => (
                <li key={pt} className="flex items-start gap-3 text-[14.5px] text-[#E2EFE7]">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#D4A537]" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <Link
              href={ctaHref}
              className="mt-6 inline-flex items-center gap-2 text-[14px] font-semibold text-[#F0C75E] transition-colors hover:text-white"
            >
              {ctaLabel}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

/** Interactive horizontal lifecycle / journey selector */
export function InteractiveHorizontalJourney({
  eyebrow,
  title,
  intro,
  stages,
  surface = "beige",
}: {
  eyebrow: string
  title: string
  intro: string
  stages: readonly JourneyStage[]
  surface?: "ivory" | "beige" | "white"
}) {
  const [activeIndex, setActiveIndex] = useState(0)
  const current = stages[activeIndex] ?? stages[0]
  const bg =
    surface === "beige" ? "bg-[#F3EFE4]" : surface === "white" ? "bg-white" : "bg-[#FAF8F2]"

  return (
    <section className={`border-b border-[#E7E2D4] py-16 lg:py-20 ${bg}`}>
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
        <div className="max-w-3xl">
          <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0F6B52]">
            {eyebrow}
          </span>
          <h2 className="mt-2 text-[28px] font-extrabold leading-[1.2] text-[#0A2620] sm:text-[34px]">
            {title}
          </h2>
          <p className="mt-3 text-[16px] leading-[1.65] text-[#4F5D57]">{intro}</p>
        </div>

        <div
          className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
          role="tablist"
          aria-label={title}
        >
          {stages.map((st, idx) => {
            const active = idx === activeIndex
            return (
              <button
                key={st.stage}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveIndex(idx)}
                className={`rounded-2xl border p-4 text-left transition-all ${
                  active
                    ? "border-[#0F6B52] bg-[#0A2620] text-[#F7F5EE] shadow-md"
                    : "border-[#E7E2D4] bg-white text-[#0A2620] hover:border-[#0F6B52]/50"
                }`}
              >
                <span
                  className={`text-[11px] font-bold uppercase tracking-[0.14em] ${
                    active ? "text-[#F0C75E]" : "text-[#0F6B52]"
                  }`}
                >
                  0{idx + 1} · {st.stage}
                </span>
                <p className="mt-1.5 text-[15px] font-bold leading-snug">{st.headline}</p>
              </button>
            )
          })}
        </div>

        {current && (
          <div
            role="tabpanel"
            className="mt-6 grid gap-6 rounded-3xl border border-[#E7E2D4] bg-white p-6 shadow-sm lg:grid-cols-12 lg:p-8"
          >
            <div className="lg:col-span-7">
              <span className="inline-block rounded-full bg-[#E6F1EA] px-3 py-1 text-[12px] font-semibold text-[#0B5440]">
                {current.stage}
              </span>
              <h3 className="mt-3 text-[22px] font-bold text-[#0A2620]">{current.headline}</h3>
              <p className="mt-2.5 text-[15.5px] leading-[1.65] text-[#4F5D57]">{current.detail}</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
              <div className="rounded-2xl border border-[#E7E2D4] bg-[#FAF8F2] p-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#4F5D57]">
                  Primary Digital Touchpoint
                </p>
                <p className="mt-1 text-[14.5px] font-semibold text-[#0A2620]">{current.touchpoint}</p>
              </div>
              <div className="rounded-2xl border border-[#D3E6DB] bg-[#E6F1EA] p-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0B5440]">
                  Operational Outcome
                </p>
                <p className="mt-1 text-[14.5px] font-semibold text-[#0A2620]">{current.outcome}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

/** Interactive AI Assistant / Workflow Conversation Preview */
export function AssistantConversationPreview({
  eyebrow,
  title,
  description,
  guardrailNote,
  scenarios,
}: {
  eyebrow: string
  title: string
  description: string
  guardrailNote?: string
  scenarios: readonly AssistantScenario[]
}) {
  const [selectedId, setSelectedId] = useState(scenarios[0]?.id ?? "")
  const active = scenarios.find((s) => s.id === selectedId) ?? scenarios[0]

  return (
    <section className="border-b border-[#1C4A3D] bg-[#0A2620] py-16 text-[#F7F5EE] lg:py-20">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#F0C75E]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {eyebrow}
            </span>
            <h2 className="mt-3 text-[28px] font-extrabold leading-[1.2] text-[#F7F5EE] sm:text-[34px]">
              {title}
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.65] text-[#B4C4BC]">{description}</p>
            {guardrailNote && (
              <p className="mt-4 rounded-xl border border-[#2A5E4E] bg-[#0F3329] p-3.5 text-[13px] leading-relaxed text-[#CFE3D7]">
                {guardrailNote}
              </p>
            )}
            <div className="mt-6 flex flex-wrap gap-2.5">
              {scenarios.map((sc) => {
                const isSelected = sc.id === active?.id
                return (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => setSelectedId(sc.id)}
                    className={`rounded-full border px-4 py-2 text-[13px] font-semibold transition-colors ${
                      isSelected
                        ? "border-[#D4A537] bg-[#0F6B52] text-white"
                        : "border-[#2A5E4E] bg-[#0F3329] text-[#B4C4BC] hover:border-[#8FE0BF] hover:text-white"
                    }`}
                  >
                    {sc.label}
                  </button>
                )
              })}
            </div>
          </div>

          {active && (
            <div className="rounded-3xl border border-[#1C4A3D] bg-[#0F3329] p-6 shadow-xl lg:col-span-7 lg:p-8">
              <div className="flex items-center justify-between border-b border-[#1C4A3D] pb-4">
                <span className="text-[13px] font-bold text-[#F7F5EE]">
                  Illustrative Assistant Workflow
                </span>
                <span className="rounded-full bg-[#164336] px-3 py-1 text-xs font-semibold text-[#F0C75E]">
                  Simulated Preview
                </span>
              </div>
              <div className="mt-5 space-y-4">
                <div className="ml-auto max-w-lg rounded-2xl rounded-br-sm border border-[#2A5E4E] bg-[#164336] px-4 py-3 text-[14.5px] text-[#F7F5EE]">
                  {active.userPrompt}
                </div>
                <div className="max-w-xl rounded-2xl rounded-bl-sm border border-[#1C4A3D] bg-[#071C17] px-4 py-3.5 text-[14.5px] leading-relaxed text-[#E2EFE7]">
                  {active.assistantReply}
                </div>
                <div className="flex items-center gap-2.5 rounded-xl border border-[#2A5E4E]/70 bg-[#0A2620] px-4 py-2.5 text-[13px] text-[#8FE0BF]">
                  <span className="h-2 w-2 rounded-full bg-[#D4A537]" />
                  <span>{active.systemAction}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

/** Asymmetric Bento Showcase for Capabilities & Platforms */
export function AsymmetricBentoShowcase({
  eyebrow,
  title,
  intro,
  items,
  featuredNote,
  surface = "ivory",
  extraRightSlot,
}: {
  eyebrow: string
  title: string
  intro: string
  items: readonly { title: string; detail: string }[]
  featuredNote?: string
  surface?: "ivory" | "beige" | "white"
  extraRightSlot?: ReactNode
}) {
  const bg =
    surface === "beige" ? "bg-[#F3EFE4]" : surface === "white" ? "bg-white" : "bg-[#FAF8F2]"
  const [lead, ...rest] = items

  return (
    <section className={`border-b border-[#E7E2D4] py-16 lg:py-20 ${bg}`}>
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0F6B52]">
              {eyebrow}
            </span>
            <h2 className="mt-2 text-[28px] font-extrabold leading-[1.2] text-[#0A2620] sm:text-[34px]">
              {title}
            </h2>
            <p className="mt-3 text-[16px] leading-[1.65] text-[#4F5D57]">{intro}</p>
          </div>
          {extraRightSlot}
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-12">
          {lead && (
            <div className="flex flex-col justify-between rounded-3xl border border-[#1C4A3D] bg-[#0A2620] p-7 text-[#F7F5EE] lg:col-span-5">
              <div>
                <span className="inline-block rounded-full bg-[#164336] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#F0C75E]">
                  Core Capability
                </span>
                <h3 className="mt-4 text-[22px] font-bold leading-snug text-[#F7F5EE]">
                  {lead.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.65] text-[#B4C4BC]">{lead.detail}</p>
              </div>
              {featuredNote && (
                <p className="mt-6 border-t border-[#1C4A3D] pt-4 text-[13px] text-[#8FE0BF]">
                  {featuredNote}
                </p>
              )}
            </div>
          )}

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {rest.map((item) => (
              <div
                key={item.title}
                className="rounded-3xl border border-[#E7E2D4] bg-white p-6 transition-colors hover:border-[#0F6B52]/40"
              >
                <h3 className="text-[18px] font-bold text-[#0A2620]">{item.title}</h3>
                <p className="mt-2 text-[14.5px] leading-[1.6] text-[#4F5D57]">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
