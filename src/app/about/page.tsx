import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Check,
  Compass,
  Eye,
  Globe2,
  Handshake,
  Lightbulb,
  ShieldCheck,
  Sparkles,
  Target,
} from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"

import { AboutHeroVisual } from "@/components/about/about-hero-visual"
import { LogoMark } from "@/components/brand/logo"
import { serviceIcons } from "@/components/brand/service-icons"
import { industryIcons } from "@/components/industries/industry-visual"
import { CtaPanel } from "@/components/sections/cta-panel"
import { FaqList } from "@/components/sections/faq"
import { AccentText, PageHero } from "@/components/sections/page-hero"
import { SectionHeader } from "@/components/sections/section-header"
import { JsonLd } from "@/components/seo/json-ld"
import { buttonVariants } from "@/components/ui/button"
import {
  aboutFaqs,
  aboutHeroData,
  aboutIntroData,
  commitmentPoints,
  coreBeliefsData,
  globalMarkets,
  missionVisionData,
  ourStoryData,
  techApproachPoints,
  techEcosystemGroups,
  whatWeDoServices,
  whoWeAreData,
  whyChoosePoints,
  workProcessSteps,
} from "@/data/about-page"
import { industries } from "@/data/industries"
import { faqSchema, pageMetadata } from "@/lib/seo"
import { cn } from "@/lib/utils"

export const metadata: Metadata = pageMetadata({
  title: "About Us — AI-First Software Studio",
  description:
    "InDemandLabs builds intelligent automation, custom web and mobile software, and digital growth systems for startups, growing businesses, and enterprises worldwide.",
  path: "/about",
})

const beliefIcons = {
  innovation: Lightbulb,
  transparency: Eye,
  quality: Award,
  collaboration: Handshake,
} as const

export default function AboutPage() {
  return (
    <>
      {/* 1. About Hero */}
      <PageHero
        crumbs={[{ name: "About", path: "/about" }]}
        eyebrow={aboutHeroData.eyebrow}
        title={<AccentText text={aboutHeroData.headline} accent={aboutHeroData.accent} />}
        intro={aboutHeroData.description}
        aside={<AboutHeroVisual />}
      >
        <Link href="/book-consultation" className={buttonVariants({ size: "lg" })}>
          Book a Consultation <ArrowUpRight aria-hidden />
        </Link>
        <Link href="/services" className={buttonVariants({ variant: "outline", size: "lg" })}>
          Explore Our Services
        </Link>
      </PageHero>

      {/* 2. About InDemandLabs */}
      <section
        aria-labelledby="about-intro-title"
        className="border-y border-[#E7E2D4] bg-[#F3EFE4] py-16 md:py-22"
      >
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <p className="eyebrow">{aboutIntroData.eyebrow}</p>
            <h2
              id="about-intro-title"
              className="mt-3 text-[1.875rem] leading-[1.1] font-bold text-[#0A2620] md:text-[2.25rem] lg:text-[2.625rem]"
            >
              {aboutIntroData.title}
            </h2>
            <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#D3E6DB] bg-[#E6F1EA] px-3.5 py-1 font-mono text-xs font-semibold text-[#0B4A3A]">
              <Sparkles aria-hidden className="size-3.5 text-[#0F6B52]" />
              {aboutIntroData.tagline}
            </p>
          </div>
          <div className="space-y-4 text-base leading-relaxed text-[#4F5D57] lg:col-span-7">
            {aboutIntroData.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Who We Are */}
      <section aria-labelledby="who-we-are-title" className="bg-[#FAF8F2] py-16 md:py-24">
        <div className="container-page">
          <SectionHeader
            id="who-we-are-title"
            eyebrow={whoWeAreData.eyebrow}
            title={whoWeAreData.title}
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {whoWeAreData.pillars.map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-[#E7E2D4] bg-white p-6"
              >
                <h3 className="text-base font-bold text-[#0A2620]">{item.title}</h3>
                <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-[#4F5D57]">
                  {item.detail}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Our Story */}
      <section aria-labelledby="our-story-title" className="bg-[#F3EFE4] py-16 md:py-24">
        <div className="container-page grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">{ourStoryData.eyebrow}</p>
            <h2
              id="our-story-title"
              className="mt-3 text-[1.875rem] leading-[1.1] font-bold text-[#0A2620] md:text-[2.25rem] lg:text-[2.625rem]"
            >
              {ourStoryData.title}
            </h2>
            <LogoMark title={null} className="mt-8 hidden size-20 lg:block" />
          </div>
          <div className="space-y-5 text-base leading-relaxed text-[#4F5D57] lg:col-span-7 lg:col-start-6">
            {ourStoryData.paragraphs.map((p, idx) => (
              <p
                key={p}
                className={
                  idx === 0 ? "text-lg leading-relaxed font-medium text-[#0A2620]" : undefined
                }
              >
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Our Mission & Vision */}
      <section aria-labelledby="mission-vision-title" className="bg-[#FAF8F2] py-16 md:py-24">
        <div className="container-page">
          <h2 id="mission-vision-title" className="sr-only">
            Our Mission and Vision
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            <article className="rounded-2xl border border-[#1C4A3D] bg-[#0A2620] p-7 text-[#F7F5EE] md:p-9">
              <span className="grid size-10 place-items-center rounded-xl border border-[#2A5E4E] bg-[#164336] text-[#F0C75E]">
                <Target aria-hidden className="size-5" />
              </span>
              <p className="mt-5 font-mono text-xs font-semibold tracking-wider text-[#F0C75E] uppercase">
                {missionVisionData.mission.eyebrow}
              </p>
              <p className="mt-3 text-xl leading-snug font-bold text-[#F7F5EE] md:text-2xl">
                {missionVisionData.mission.text}
              </p>
            </article>

            <article className="rounded-2xl border border-[#E7E2D4] bg-white p-7 md:p-9">
              <span className="grid size-10 place-items-center rounded-xl border border-[#D3E6DB] bg-[#E6F1EA] text-[#0F6B52]">
                <Compass aria-hidden className="size-5" />
              </span>
              <p className="mt-5 font-mono text-xs font-semibold tracking-wider text-[#0F6B52] uppercase">
                {missionVisionData.vision.eyebrow}
              </p>
              <p className="mt-3 text-xl leading-snug font-bold text-[#0A2620] md:text-2xl">
                {missionVisionData.vision.text}
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* 6. What We Believe In */}
      <section aria-labelledby="beliefs-title" className="bg-[#F3EFE4] py-16 md:py-24">
        <div className="container-page">
          <SectionHeader
            id="beliefs-title"
            eyebrow="What We Believe In"
            title="Four principles that guide every engagement."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {coreBeliefsData.map((val) => {
              const Icon = beliefIcons[val.key]
              return (
                <article key={val.key} className="rounded-2xl border border-[#E7E2D4] bg-white p-6">
                  <span className="grid size-10 place-items-center rounded-xl border border-[#D3E6DB] bg-[#E6F1EA] text-[#0F6B52]">
                    <Icon aria-hidden className="size-4.5" />
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-[#0A2620]">{val.title}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-[#4F5D57]">
                    {val.description}
                  </p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* 7. What We Do */}
      <section aria-labelledby="what-we-do-title" className="bg-[#FAF8F2] py-16 md:py-24">
        <div className="container-page">
          <SectionHeader
            id="what-we-do-title"
            eyebrow="What We Do"
            title="Four integrated service divisions built around real outcomes."
            intro="Led by our flagship AI & Intelligent Automation practice, backed by web, application, and growth engineering."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {whatWeDoServices.map((svc) => {
              const Icon = serviceIcons[svc.slug]
              return (
                <article
                  key={svc.slug}
                  className={cn(
                    "group relative flex flex-col justify-between rounded-2xl border p-6 transition-all duration-200 hover:-translate-y-0.5 md:p-8",
                    svc.flagship
                      ? "border-[#1C4A3D] bg-[#0A2620] text-[#F7F5EE] shadow-[0_24px_50px_-30px_rgb(7_28_23/0.75)]"
                      : "border-[#E7E2D4] bg-white text-[#0A2620] hover:border-[#0F6B52]/45",
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={cn(
                          "grid size-10 place-items-center rounded-xl border",
                          svc.flagship
                            ? "border-[#2A5E4E] bg-[#164336] text-[#F0C75E]"
                            : "border-[#D3E6DB] bg-[#E6F1EA] text-[#0F6B52]",
                        )}
                      >
                        <Icon aria-hidden className="size-5" />
                      </span>
                      {svc.flagship && (
                        <span className="rounded-full border border-[#2A5E4E] bg-[#164336] px-3 py-0.5 font-mono text-[0.6875rem] font-semibold text-[#F0C75E]">
                          Flagship Service
                        </span>
                      )}
                    </div>
                    <h3
                      className={cn(
                        "mt-5 text-xl font-bold",
                        svc.flagship ? "text-[#F7F5EE]" : "text-[#0A2620]",
                      )}
                    >
                      {svc.title}
                    </h3>
                    <p
                      className={cn(
                        "mt-2.5 text-[0.9375rem] leading-relaxed",
                        svc.flagship ? "text-[#B4C4BC]" : "text-[#4F5D57]",
                      )}
                    >
                      {svc.description}
                    </p>
                  </div>

                  <Link
                    href={svc.href}
                    className={cn(
                      "mt-6 inline-flex items-center gap-1.5 text-sm font-semibold group-hover:underline after:absolute after:inset-0",
                      svc.flagship ? "text-[#F0C75E]" : "text-[#0F6B52]",
                    )}
                  >
                    Explore Service <ArrowRight aria-hidden className="size-4" />
                  </Link>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* 8. Our Approach to Technology */}
      <section aria-labelledby="tech-approach-title" className="bg-[#F3EFE4] py-16 md:py-24">
        <div className="container-page">
          <SectionHeader
            id="tech-approach-title"
            eyebrow="Our Approach to Technology"
            title="AI-first, business-focused, and built for longevity."
          />
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {techApproachPoints.map((pt) => (
              <div key={pt.title} className="rounded-2xl border border-[#E7E2D4] bg-white p-6">
                <div className="flex items-center gap-2.5">
                  <Check aria-hidden className="size-4 shrink-0 text-[#0F6B52]" strokeWidth={2.5} />
                  <h3 className="text-base font-bold text-[#0A2620]">{pt.title}</h3>
                </div>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-[#4F5D57]">{pt.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Why Businesses Choose Us */}
      <section aria-labelledby="why-choose-title" className="bg-[#FAF8F2] py-16 md:py-24">
        <div className="container-page">
          <SectionHeader
            id="why-choose-title"
            eyebrow="Why Businesses Choose Us"
            title="Practical engineering backed by clear communication."
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {whyChoosePoints.map((item, i) => (
              <div key={item.title} className="rounded-2xl border border-[#E7E2D4] bg-white p-6">
                <span className="font-mono text-xs font-semibold text-[#0F6B52]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 text-base font-bold text-[#0A2620]">{item.title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-[#4F5D57]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Our Work Process */}
      <section aria-labelledby="work-process-title" className="bg-[#F3EFE4] py-16 md:py-24">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader
              id="work-process-title"
              eyebrow="Our Work Process"
              title="Seven structured stages from discovery to ongoing optimization."
            />
            <Link
              href="/work"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#0F6B52] hover:underline"
            >
              Explore Portfolio &amp; Case Studies <ArrowRight aria-hidden className="size-4" />
            </Link>
          </div>
          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-7">
            {workProcessSteps.map((step, i) => (
              <li
                key={step.name}
                className="flex flex-col rounded-2xl border border-[#E7E2D4] bg-white p-5"
              >
                <span className="inline-flex size-8 items-center justify-center rounded-full bg-[#0F6B52] font-mono text-xs font-bold text-white">
                  {i + 1}
                </span>
                <h3 className="mt-4 text-sm font-bold text-[#0A2620]">{step.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4F5D57]">{step.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 11. Industries We Empower */}
      <section aria-labelledby="about-industries-title" className="bg-[#FAF8F2] py-16 md:py-24">
        <div className="container-page">
          <SectionHeader
            id="about-industries-title"
            eyebrow="Industries We Empower"
            title="Domain-ready solutions across eight key sectors."
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {industries.map((ind) => {
              const Icon = industryIcons[ind.slug]
              return (
                <article
                  key={ind.slug}
                  className="group relative flex flex-col justify-between rounded-2xl border border-[#E7E2D4] bg-white p-5 transition-colors hover:border-[#0F6B52]/45"
                >
                  <div>
                    <span className="grid size-9 place-items-center rounded-xl border border-[#D3E6DB] bg-[#E6F1EA] text-[#0F6B52]">
                      <Icon aria-hidden className="size-4" />
                    </span>
                    <h3 className="mt-4 text-base font-bold text-[#0A2620]">{ind.name}</h3>
                    <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-[#4F5D57]">
                      {ind.blurb}
                    </p>
                  </div>
                  <Link
                    href={`/industries/${ind.slug}`}
                    className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0F6B52] group-hover:underline after:absolute after:inset-0"
                  >
                    Explore Industry <ArrowRight aria-hidden className="size-3.5" />
                  </Link>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* 12. Our Technology Ecosystem */}
      <section aria-labelledby="ecosystem-title" className="bg-[#F3EFE4] py-16 md:py-24">
        <div className="container-page">
          <SectionHeader
            id="ecosystem-title"
            eyebrow="Our Technology Ecosystem"
            title="Modern tools across AI, web, mobile, cloud, and growth."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {techEcosystemGroups.map((grp) => (
              <div key={grp.category} className="rounded-2xl border border-[#E7E2D4] bg-white p-6">
                <h3 className="text-base font-bold text-[#0A2620]">{grp.category}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {grp.items.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full border border-[#E7E2D4] bg-[#FAF8F2] px-3 py-1 font-mono text-xs text-[#0A2620]"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 13. Our Global Presence */}
      <section aria-labelledby="global-presence-title" className="bg-[#FAF8F2] py-16 md:py-24">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader
              id="global-presence-title"
              eyebrow="Our Global Presence"
              title="Serving clients across international markets."
              intro="We collaborate remotely from India with teams across the United States, United Kingdom, Canada, and India."
            />
            <Link
              href="/global-presence"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#0F6B52] hover:underline"
            >
              Explore Global Presence <ArrowRight aria-hidden className="size-4" />
            </Link>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {globalMarkets.map((m) => (
              <article key={m.country} className="rounded-2xl border border-[#E7E2D4] bg-white p-5">
                <span className="inline-flex items-center gap-2 text-sm font-bold text-[#0A2620]">
                  <Globe2 aria-hidden className="size-4 text-[#0F6B52]" />
                  {m.country}
                </span>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-[#4F5D57]">{m.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 14. Our Commitment */}
      <section aria-labelledby="commitment-title" className="bg-[#F3EFE4] py-16 md:py-24">
        <div className="container-page">
          <div className="rounded-2xl border border-[#1C4A3D] bg-[#0A2620] p-6 text-[#F7F5EE] md:p-10">
            <div className="flex items-center gap-2 text-[#F0C75E]">
              <ShieldCheck aria-hidden className="size-5" />
              <p className="font-mono text-xs font-semibold tracking-wider uppercase">
                Our Commitment
              </p>
            </div>
            <h2
              id="commitment-title"
              className="mt-2 text-[1.875rem] leading-[1.1] font-bold text-[#F7F5EE] md:text-[2.25rem] lg:text-[2.625rem]"
            >
              Dependable execution before, during, and after launch.
            </h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {commitmentPoints.map((c) => (
                <div key={c.title} className="rounded-xl border border-[#1C4A3D] bg-[#0F3329] p-4">
                  <h3 className="text-sm font-bold text-[#F7F5EE]">{c.title}</h3>
                  <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-[#B4C4BC]">
                    {c.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 15. Frequently Asked Questions */}
      <section aria-labelledby="about-faq-title" className="bg-[#FAF8F2] py-16 md:py-24">
        <div className="container-page grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow mb-4">FAQ</p>
            <h2
              id="about-faq-title"
              className="text-[1.875rem] leading-[1.1] font-bold text-[#0A2620] md:text-[2.25rem] lg:text-[2.625rem]"
            >
              Questions about InDemandLabs
            </h2>
            <p className="mt-4 text-[0.9375rem] text-[#4F5D57]">
              Looking for engineering guides and perspectives?{" "}
              <Link href="/blog" className="font-semibold text-[#0F6B52] hover:underline">
                Read our Insights &amp; Blogs →
              </Link>
            </p>
          </div>
          <FaqList items={[...aboutFaqs]} className="lg:col-span-8" />
        </div>
      </section>

      {/* 16. Final CTA */}
      <CtaPanel
        title={
          <>
            Let&apos;s Build Something <em className="font-normal">Intelligent</em> Together
          </>
        }
        text="Have an idea, business challenge or digital transformation goal? Let's explore how the right technology can help you move forward."
        primary={{ label: "Book a Consultation", href: "/book-consultation" }}
        secondary={{ label: "Discuss Your Project", href: "/contact?intent=project" }}
      />

      <JsonLd data={faqSchema([...aboutFaqs])} />
    </>
  )
}
