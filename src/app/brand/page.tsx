import type { Metadata } from "next"
import { ArrowUpRight, Check } from "lucide-react"
import Link from "next/link"

import { Logo, LogoMark } from "@/components/brand/logo"
import { Button, buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Brand system",
  robots: { index: false, follow: false },
}

/* ── WCAG contrast helpers (computed at build time, so ratios are honest) ── */
function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
function contrast(a: string, b: string) {
  const [l1, l2] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (l1 + 0.05) / (l2 + 0.05)
}

const PAPER = "#FAF8F2"
const INK = "#0A2620"

const swatches = [
  { name: "Ivory (Background)", hex: PAPER, role: "Main page background", text: INK },
  { name: "Beige (Section)", hex: "#F3EFE4", role: "Alternate sections", text: INK },
  { name: "Emerald Black", hex: INK, role: "Headings & dark sections", text: "#F7F5EE" },
  { name: "Dark Surface", hex: "#0F3329", role: "Surfaces on dark emerald", text: "#F7F5EE" },
  { name: "Muted Body", hex: "#4F5D57", role: "Body text on light", text: PAPER },
  { name: "Primary Emerald", hex: "#0F6B52", role: "Primary actions & icons", text: "#FFFFFF" },
  { name: "Deep Emerald", hex: "#0B4A3A", role: "Primary hover & gradient base", text: "#FFFFFF" },
  { name: "Gold Accent", hex: "#D4A537", role: "Brand accent & highlights", text: INK },
  { name: "Soft Emerald Tint", hex: "#E6F1EA", role: "Icon tiles & subtle badges", text: INK },
]

const pairs: [string, string, string, string][] = [
  ["Emerald Black", INK, "Ivory", PAPER],
  ["Muted Body", "#4F5D57", "Ivory", PAPER],
  ["Dark Emerald", "#0B5440", "Ivory", PAPER],
  ["White", "#FFFFFF", "Primary Emerald", "#0F6B52"],
  ["Ivory Text", "#F7F5EE", "Emerald Black", INK],
  ["Muted Dark", "#B4C4BC", "Emerald Black", INK],
  ["Gold Accent Text", "#F0C75E", "Emerald Black", INK],
]

function Section({
  n,
  title,
  children,
  className,
}: {
  n: string
  title: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <section className={cn("border-t py-16 md:py-24", className)}>
      <div className="container-page grid gap-10 md:grid-cols-12">
        <div className="md:col-span-3">
          <p className="eyebrow">
            <span className="text-accent-text">{n}</span> — {title}
          </p>
        </div>
        <div className="md:col-span-9">{children}</div>
      </div>
    </section>
  )
}

export default function BrandPage() {
  return (
    <div>
      <div className="container-page flex h-12 items-center">
        <span className="eyebrow">Brand system · v0.1 · internal (noindex)</span>
      </div>

      {/* ── Sample hero composition ─────────────────────────────── */}
      <section className="relative overflow-hidden border-t">
        <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)] opacity-60" />
        <div className="container-page relative grid gap-12 py-20 md:py-28 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-6">Web apps · SaaS · AI — built in India, shipped worldwide</p>
            <h1 className="text-[2.75rem] leading-[1.02] sm:text-6xl lg:text-[5.25rem]">
              Product engineering for teams that need to{" "}
              <em className="font-normal text-accent-text [font-variation-settings:'SOFT'_100]">
                ship
              </em>
              .
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              We design, build and run web apps, SaaS platforms and AI automation for startups, SMBs
              and enterprises — with senior engineers, fixed timelines and code you own.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/contact#planner" className={buttonVariants({ size: "lg" })}>
                Plan your project <ArrowUpRight />
              </Link>
              <Link href="/work" className={buttonVariants({ variant: "outline", size: "lg" })}>
                See our work
              </Link>
            </div>
          </div>

          {/* Signature element: real UI fragment instead of stock photography */}
          <div className="lg:col-span-5">
            <div className="theme-ink rounded-lg p-1 shadow-[0_30px_60px_-30px_rgba(10,38,32,0.5)]">
              <div className="flex items-center justify-between border-b border-border px-4 py-3">
                <span className="font-mono text-xs text-muted-foreground">idl / build-plan.ts</span>
                <span className="size-2 rounded-full bg-signal" aria-hidden />
              </div>
              <div className="space-y-4 p-5 font-mono text-[0.8rem] leading-relaxed">
                <p className="text-muted-foreground">
                  project: <span className="text-foreground">&quot;B2B SaaS MVP&quot;</span>
                </p>
                {[
                  ["Discovery", "wk 1–2", 0, 17],
                  ["Design", "wk 2–4", 9, 25],
                  ["Build", "wk 4–11", 25, 67],
                  ["Launch", "wk 12", 92, 8],
                ].map(([label, wk, start, w], i) => (
                  <div
                    key={label as string}
                    className="grid grid-cols-[6rem_1fr_4rem] items-center gap-3"
                  >
                    <span>{label}</span>
                    <span className="relative h-2 rounded-full bg-sunken">
                      <span
                        className={cn(
                          "absolute inset-y-0 rounded-full",
                          i === 2 ? "bg-signal" : "bg-foreground/70",
                        )}
                        style={{ left: `${start}%`, width: `${w}%` }}
                      />
                    </span>
                    <span className="text-right text-muted-foreground">{wk}</span>
                  </div>
                ))}
                <p className="border-t border-border pt-4 text-muted-foreground">
                  → est. <span className="text-accent-text">12 weeks</span> · fixed price · weekly
                  demos
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 01 Logo ─────────────────────────────────────────────── */}
      <Section n="01" title="Logo">
        <p className="mb-8 max-w-2xl text-muted-foreground">
          A lowercase <strong className="text-foreground">i</strong> and a{" "}
          <strong className="text-foreground">D</strong> built on a 40-unit grid. The dot of the i
          is a signal-orange square — the &ldquo;demand signal&rdquo;. It&apos;s the only orange in
          the mark and it reads at 16px.
        </p>
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="flex aspect-[4/3] items-center justify-center rounded-lg border bg-surface p-6">
            <Logo className="h-12 w-auto" />
          </div>
          <div className="theme-ink flex aspect-[4/3] items-center justify-center rounded-lg p-6">
            <Logo variant="white" className="h-12 w-auto" />
          </div>
          <div className="flex aspect-[4/3] items-center justify-center rounded-lg border border-[#D3E6DB] bg-[#E6F1EA] p-6">
            <Logo className="h-12 w-auto" />
          </div>
        </div>
        <div className="mt-6 flex flex-wrap items-end gap-8 rounded-lg border p-6">
          {[64, 40, 32, 24, 16].map((s) => (
            <div key={s} className="flex flex-col items-center gap-2">
              <span style={{ width: s, height: s }} className="inline-block">
                <LogoMark title={null} className="size-full" />
              </span>
              <span className="eyebrow">{s}px</span>
            </div>
          ))}
        </div>
      </Section>

      {/* ── 02 Colour ───────────────────────────────────────────── */}
      <Section n="02" title="Colour">
        <p className="mb-8 max-w-2xl text-muted-foreground">
          Warm paper and deep ink do 95% of the work. Signal orange is rationed: one primary action
          per view, the mark, and occasional emphasis. No gradients.
        </p>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {swatches.map((s) => (
            <div key={s.name} className="overflow-hidden rounded-lg border">
              <div className="flex h-28 items-end p-3" style={{ background: s.hex, color: s.text }}>
                <span className="font-mono text-xs">{s.hex}</span>
              </div>
              <div className="bg-surface p-3">
                <p className="text-sm font-medium">{s.name}</p>
                <p className="text-xs text-muted-foreground">{s.role}</p>
              </div>
            </div>
          ))}
        </div>

        <h3 className="mt-12 mb-4 font-sans text-sm font-semibold tracking-normal">
          Contrast checks (WCAG 2.1)
        </h3>
        <div className="overflow-x-auto rounded-lg border">
          <table className="w-full text-left text-sm">
            <thead className="bg-sunken font-mono text-xs uppercase">
              <tr>
                <th className="px-4 py-3 font-medium">Pair</th>
                <th className="px-4 py-3 font-medium">Ratio</th>
                <th className="px-4 py-3 font-medium">Allowed use</th>
              </tr>
            </thead>
            <tbody>
              {pairs.map(([fn, fg, bn, bg]) => {
                const r = contrast(fg, bg)
                const use =
                  r >= 4.5 ? "All text" : r >= 3 ? "Large text / UI only" : "Decorative only"
                return (
                  <tr key={fn + bn} className="border-t">
                    <td className="px-4 py-3">
                      <span
                        className="mr-3 inline-flex h-7 w-10 items-center justify-center rounded border font-display text-sm"
                        style={{ background: bg, color: fg }}
                      >
                        Aa
                      </span>
                      {fn} on {bn}
                    </td>
                    <td className="px-4 py-3 font-mono">{r.toFixed(2)}:1</td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center gap-1.5">
                        {r >= 4.5 && <Check className="size-4 text-green-700" aria-hidden />}
                        {use}
                      </span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </Section>

      {/* ── 03 Typography ───────────────────────────────────────── */}
      <Section n="03" title="Typography">
        <div className="space-y-10">
          <div>
            <p className="eyebrow mb-3">Brand Font — Plus Jakarta Sans</p>
            <p className="font-display text-5xl leading-[1.05] font-extrabold tracking-[-0.025em] md:text-7xl">
              Built to be <em>in demand.</em>
            </p>
            <p className="mt-4 font-display text-3xl font-bold tracking-[-0.02em]">
              Subheading at 30px — Plus Jakarta Sans Bold 700.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <p className="eyebrow mb-3">Body — Plus Jakarta Sans Regular 400</p>
              <p className="text-lg leading-relaxed">
                Clear, geometric and highly legible at every size. Used for body copy, navigation
                (600), buttons (600), taglines (500) and UI.
              </p>
            </div>
            <div>
              <p className="eyebrow mb-3">Data &amp; labels — Plus Jakarta Sans Medium 500</p>
              <p className="text-sm leading-relaxed font-medium">
                01 — Discovery · wk 1–2
                <br />
                ₹4,00,000 – ₹12,00,000 · $5k–$15k
                <br />
                next@16 · postgres · openai
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* ── 04 Components ───────────────────────────────────────── */}
      <Section n="04" title="Interface">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-lg border bg-surface p-6">
            <p className="eyebrow mb-4">On paper</p>
            <div className="flex flex-wrap gap-3">
              <Button>Start a project</Button>
              <Button variant="secondary">Book a call</Button>
              <Button variant="outline">Our process</Button>
              <Button variant="link" className="px-0">
                Read case study
              </Button>
            </div>
          </div>
          <div className="theme-ink rounded-lg p-6">
            <p className="eyebrow mb-4">On ink</p>
            <div className="flex flex-wrap gap-3">
              <Button>Start a project</Button>
              <Button variant="secondary">Book a call</Button>
              <Button variant="outline">Our process</Button>
              <Button variant="link" className="px-0">
                Read case study
              </Button>
            </div>
          </div>
        </div>

        {/* Numbered list pattern — replaces generic icon-card grids */}
        <ol className="mt-10 border-t">
          {[
            [
              "Web Apps & SaaS",
              "Multi-tenant platforms, dashboards, internal tools.",
              "Next.js · Node · Postgres",
            ],
            [
              "AI & Automation",
              "LLM features, agents, document and workflow automation.",
              "OpenAI · Claude · LangGraph",
            ],
            [
              "Mobile Apps",
              "Cross-platform iOS and Android apps.",
              "React Native · Expo · Flutter",
            ],
          ].map(([t, d, s], i) => (
            <li
              key={t}
              className="group grid gap-2 border-b py-6 md:grid-cols-12 md:items-baseline md:gap-6"
            >
              <span className="font-mono text-sm text-muted-foreground md:col-span-1">
                0{i + 1}
              </span>
              <span className="font-display text-2xl md:col-span-4 md:text-3xl">{t}</span>
              <span className="text-muted-foreground md:col-span-4">{d}</span>
              <span className="flex items-center justify-between font-mono text-xs md:col-span-3">
                {s}
                <ArrowUpRight className="size-5 text-accent-text transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </li>
          ))}
        </ol>

        <div className="mt-10 flex flex-wrap gap-2">
          {["Fintech", "Healthcare", "D2C", "Logistics"].map((t) => (
            <span
              key={t}
              className="rounded-full bg-signal-soft px-3 py-1 font-mono text-xs text-ink"
            >
              {t}
            </span>
          ))}
          <span className="rounded-full border px-3 py-1 font-mono text-xs">SAMPLE CONTENT</span>
        </div>
      </Section>

      {/* ── 05 Principles ───────────────────────────────────────── */}
      <Section n="05" title="Principles" className="theme-ink">
        <ul className="grid gap-8 md:grid-cols-2">
          {[
            ["Show the work, not stock photos", "Product UI, code and timelines are the imagery."],
            ["Ration the orange", "If everything is highlighted, nothing is."],
            [
              "Editorial rhythm",
              "Numbered sections, rules and asymmetric grids — never a wall of identical cards.",
            ],
            [
              "Motion with a job",
              "Reveal, guide or give feedback. Off when the user prefers reduced motion.",
            ],
          ].map(([t, d]) => (
            <li key={t} className="border-t pt-5">
              <p className="font-display text-2xl">{t}</p>
              <p className="mt-2 text-muted-foreground">{d}</p>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  )
}
