import { ArrowUpRight } from "lucide-react"
import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"

import { LogoMark } from "@/components/brand/logo"
import { CtaPanel } from "@/components/sections/cta-panel"
import { PageHero } from "@/components/sections/page-hero"
import { SectionHeader } from "@/components/sections/section-header"
import { buttonVariants } from "@/components/ui/button"
import {
  founderNote,
  howWeWork,
  milestones,
  story,
  team,
  values,
  whyIndia,
  type Person,
} from "@/data/about"
import { showSampleContent, visible } from "@/lib/samples"
import { cn } from "@/lib/utils"
import { pageMetadata } from "@/lib/seo"

export const metadata: Metadata = pageMetadata({
  title: "About Us",
  description:
    "InDemand Labs is a senior product engineering studio from India. Learn our story, our values and how we work with startups, SMBs and enterprises worldwide.",
  path: "/about",
})

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase()

/** Photo if provided, otherwise a branded monogram. */
function Portrait({ person, className }: { person: Person; className?: string }) {
  return (
    <div className={cn("relative overflow-hidden rounded-lg bg-ink", className)}>
      {person.photo ? (
        <Image
          src={person.photo}
          alt={`${person.name}, ${person.role}`}
          fill
          sizes="(min-width: 1024px) 25vw, 50vw"
          className="object-cover grayscale-[20%]"
        />
      ) : (
        <div aria-hidden className="theme-ink absolute inset-0 grid place-items-center">
          <div className="bg-grid absolute inset-0 opacity-20" />
          <span className="relative font-display text-3xl font-extrabold text-foreground/90 lg:text-4xl">
            {initials(person.sample ? person.role.replace(/&/g, "") : person.name)}
          </span>
          <span className="absolute top-0 right-0 size-8 bg-signal [clip-path:polygon(100%_0,0_0,100%_100%)]" />
        </div>
      )}
    </div>
  )
}

function SampleTag({ show, label = "Sample" }: { show: boolean; label?: string }) {
  if (!show) return null
  return (
    <span className="rounded-full border px-2 py-0.5 font-mono text-[0.7rem] text-muted-foreground uppercase">
      {label}
    </span>
  )
}

export default function AboutPage() {
  const founder = visible([founderNote.person])[0]
  const people = visible(team)
  const timeline = visible(milestones)

  return (
    <>
      <PageHero
        crumbs={[{ name: "About", path: "/about" }]}
        eyebrow="About InDemand Labs"
        title={
          <>
            A studio built on one idea: great software, delivered{" "}
            <em className="font-normal">honestly</em>.
          </>
        }
      />

      {/* Story */}
      <section aria-labelledby="story-title" className="py-20 md:py-28">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow mb-5">Our story</p>
            <h2 id="story-title" className="text-[1.75rem] leading-[1.2] sm:text-3xl lg:text-[2.5rem]">
              Why we exist.
            </h2>
            <LogoMark title={null} className="mt-10 hidden size-24 lg:block" />
          </div>
          <div className="space-y-6 text-lg leading-relaxed lg:col-span-7 lg:col-start-6">
            {story.map((p, i) => (
              <p
                key={i}
                className={
                  i === 0
                    ? "font-display text-2xl leading-snug md:text-3xl"
                    : "text-muted-foreground"
                }
              >
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Founder note */}
      {founder && (
        <section aria-label="A note from our founder" className="bg-sunken py-20 md:py-28">
          <div className="container-page grid items-center gap-12 lg:grid-cols-12">
            <figure className="lg:col-span-8">
              <p className="eyebrow mb-6">A note from the founder</p>
              <blockquote className="font-display text-xl leading-[1.35] tracking-[-0.015em] md:text-[1.75rem]">
                &ldquo;{founderNote.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-8 flex flex-wrap items-center gap-3">
                <span className="font-medium">{founder.name}</span>
                <span className="text-muted-foreground">{founder.role}</span>
                <SampleTag show={showSampleContent && !!founder.sample} />
              </figcaption>
            </figure>
            <Portrait
              person={founder}
              className="aspect-[4/5] max-w-sm lg:col-span-4 lg:ml-auto lg:w-full"
            />
          </div>
        </section>
      )}

      {/* Values */}
      <section aria-labelledby="values-title" className="theme-ink py-20 md:py-28">
        <div className="container-page">
          <SectionHeader id="values-title" eyebrow="Values" title="What we hold ourselves to." />
          <ul className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v) => (
              <li key={v.title} className="reveal">
                <span aria-hidden className="mb-5 block size-2.5 bg-signal" />
                <h3 className="text-xl font-bold md:text-2xl">{v.title}</h3>
                <p className="mt-3 text-muted-foreground">{v.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Milestones */}
      {timeline.length > 0 && (
        <section aria-labelledby="timeline-title" className="py-20 md:py-28">
          <div className="container-page">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <SectionHeader id="timeline-title" eyebrow="Milestones" title="How we got here." />
              <SampleTag show={showSampleContent && timeline.some((m) => m.sample)} />
            </div>
            <ol className="relative mt-16 grid gap-10 md:grid-cols-4 md:gap-8">
              <span
                aria-hidden
                className="absolute top-0 bottom-0 left-[5px] w-px bg-[var(--border-strong)] md:top-[5px] md:right-0 md:bottom-auto md:left-0 md:h-px md:w-auto"
              />
              {timeline.map((m, i) => (
                <li key={m.title} className="reveal relative pl-8 md:pl-0">
                  <span
                    aria-hidden
                    className={cn(
                      "absolute top-1 left-0 size-[11px] rounded-full border-2 md:static md:mb-7 md:block",
                      i === timeline.length - 1
                        ? "border-signal bg-background"
                        : "border-foreground bg-foreground",
                    )}
                  />
                  <p className="font-mono text-xs text-muted-foreground uppercase">{m.year}</p>
                  <h3 className="mt-2 text-2xl font-medium">{m.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{m.detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* Team */}
      {people.length > 0 && (
        <section aria-labelledby="team-title" className="border-t py-20 md:py-28">
          <div className="container-page">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <SectionHeader
                id="team-title"
                eyebrow="The team"
                title="Senior people, on your project."
                intro="The people you meet on the first call are the people who design and build your product."
              />
              <SampleTag
                show={showSampleContent && people.some((p) => p.sample)}
                label="Sample team — add photos before launch"
              />
            </div>
            <ul className="mt-14 grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 lg:grid-cols-6">
              {people.map((p, i) => (
                <li key={`${p.name}-${i}`} className="group reveal">
                  <Portrait
                    person={p}
                    className="aspect-[4/5] transition-transform duration-500 ease-out-expo group-hover:-translate-y-1"
                  />
                  <p className="mt-4 text-lg font-medium">{p.name}</p>
                  <p className="text-sm text-muted-foreground">{p.role}</p>
                  {p.focus && <p className="mt-1 font-mono text-xs text-accent-text">{p.focus}</p>}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* How we work */}
      <section aria-labelledby="how-title" className="bg-sunken py-20 md:py-28">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow mb-5">How we work</p>
            <h2 id="how-title" className="text-[1.75rem] leading-[1.2] sm:text-3xl lg:text-[2.5rem]">
              The practical details.
            </h2>
            <Link
              href="/engagement"
              className="mt-6 inline-block text-sm underline decoration-[var(--signal)] decoration-2 underline-offset-4"
            >
              Engagement models →
            </Link>
          </div>
          <dl className="border-t lg:col-span-8">
            {howWeWork.map((h) => (
              <div
                key={h.label}
                className="grid gap-1 border-b py-5 sm:grid-cols-[11rem_1fr] sm:gap-6"
              >
                <dt className="font-mono text-xs leading-6 text-muted-foreground uppercase">
                  {h.label}
                </dt>
                <dd>{h.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Why India */}
      <section aria-labelledby="india-title" className="py-20 md:py-28">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow mb-5">Built in India</p>
            <h2 id="india-title" className="text-[1.75rem] leading-[1.2] sm:text-3xl lg:text-[2.5rem]">
              World-class engineering, from India, for everyone.
            </h2>
            <Link
              href="/careers"
              className={buttonVariants({ variant: "outline", className: "mt-8" })}
            >
              Join the team <ArrowUpRight aria-hidden />
            </Link>
          </div>
          <ul className="space-y-8 lg:col-span-6 lg:col-start-7">
            {whyIndia.map((w) => (
              <li key={w.title} className="border-t pt-6">
                <h3 className="text-2xl font-medium">{w.title}</h3>
                <p className="mt-2 text-muted-foreground">{w.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaPanel
        title={
          <>
            Let&apos;s build something <em className="font-normal">in demand</em>.
          </>
        }
      />
    </>
  )
}
