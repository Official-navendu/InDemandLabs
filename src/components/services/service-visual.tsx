import { ProductMockup } from "@/components/work/product-mockup"
import type { ServiceSlug } from "@/data/services"
import { cn } from "@/lib/utils"

/**
 * One illustrative visual per service, shown in the service page hero.
 * Pure HTML/CSS (no images), decorative only (aria-hidden).
 */

const card = "rounded-lg border border-[#E7E2D4] bg-[#FAF8F2] text-[#0A2620] shadow-2xl"

function Chrome({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-1.5 border-b border-[#E7E2D4] bg-[#F3EFE4] px-3 py-2">
      <span className="size-2 rounded-full bg-[#D6CFBB]" />
      <span className="size-2 rounded-full bg-[#D6CFBB]" />
      <span className="size-2 rounded-full bg-[#D6CFBB]" />
      <span className="ml-3 font-mono text-[9px] text-[#4F5D57]">{label}</span>
    </div>
  )
}

/** AI & Automation: an assistant answering from documents, with an agent's tool steps. */
function AiVisual() {
  return (
    <div className="relative mx-auto w-full max-w-md">
      <div className={cn(card, "overflow-hidden")}>
        <Chrome label="support-copilot" />
        <div className="space-y-3 p-4 text-[11px] leading-relaxed">
          <div className="ml-auto max-w-[80%] rounded-lg rounded-br-sm bg-[#0A2620] px-3 py-2 text-[#F7F5EE]">
            Can enterprise customers export audit logs?
          </div>
          <div className="max-w-[88%] rounded-lg rounded-bl-sm border border-[#E7E2D4] bg-white px-3 py-2">
            Yes — admins on the Enterprise plan can export audit logs as CSV from{" "}
            <span className="font-medium">Settings → Security</span>, retained for 365 days.
            <div className="mt-2 flex flex-wrap gap-1">
              {["security-guide.pdf · p4", "pricing-faq.md"].map((s) => (
                <span
                  key={s}
                  className="rounded bg-[#E6F1EA] px-1.5 py-0.5 font-mono text-[8px] text-[#0B5440]"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-between rounded-md bg-[#F3EFE4] px-2.5 py-1.5 font-mono text-[9px] text-[#4F5D57]">
            <span>confidence 0.94 · grounded</span>
            <span className="text-[#0B5440]">✓ eval passed</span>
          </div>
        </div>
      </div>
      <div className="theme-ink absolute -bottom-8 -left-6 w-[62%] rounded-lg !bg-[#0F3329] p-3 font-mono text-[10px] shadow-2xl ring-1 ring-[#1C4A3D] sm:-left-10">
        <p className="mb-2 text-muted-foreground">agent · ticket #4821</p>
        {[
          ["✓", "read ticket"],
          ["✓", "search knowledge base"],
          ["✓", "draft reply"],
          ["●", "awaiting human review"],
        ].map(([m, t]) => (
          <p key={t} className={m === "●" ? "text-[#F0C75E]" : ""}>
            <span className="mr-2 inline-block w-3">{m}</span>
            {t}
          </p>
        ))}
      </div>
    </div>
  )
}

/** Websites: a marketing site with a Lighthouse score card. */
function WebsiteVisual() {
  return (
    <div className="relative mx-auto w-full max-w-md">
      <div className={cn(card, "overflow-hidden")}>
        <Chrome label="yourbrand.com" />
        <div className="space-y-3 p-4">
          <div className="flex items-center justify-between text-[9px] text-[#4F5D57]">
            <span className="font-display text-xs font-semibold text-[#0A2620]">yourbrand</span>
            <span className="flex gap-2">
              <span>Product</span>
              <span>Pricing</span>
              <span>Customers</span>
              <span className="rounded bg-[#0A2620] px-1.5 text-[#F7F5EE]">Sign up</span>
            </span>
          </div>
          <div className="py-3">
            <div className="font-display text-xl leading-tight">
              The fastest way to run your ops.
            </div>
            <div className="mt-2 h-1.5 w-3/4 rounded bg-[#E7E2D4]" />
            <div className="mt-1.5 h-1.5 w-1/2 rounded bg-[#E7E2D4]" />
            <div className="mt-3 inline-block rounded bg-[#0F6B52] px-2.5 py-1 text-[9px] font-medium text-white">
              Start free trial
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {["#E6DFCC", "#D3E6DB", "#E2EFE7"].map((c) => (
              <div key={c} className="h-14 rounded" style={{ background: c }} />
            ))}
          </div>
        </div>
      </div>
      <div className="theme-ink absolute -right-4 -bottom-8 rounded-lg !bg-[#0F3329] p-3 shadow-2xl ring-1 ring-[#1C4A3D] sm:-right-8">
        <p className="mb-2 font-mono text-[9px] text-muted-foreground">lighthouse · mobile</p>
        <div className="flex gap-2.5">
          {["Perf", "A11y", "Best", "SEO"].map((k) => (
            <div key={k} className="flex flex-col items-center gap-1">
              <span className="grid size-9 place-items-center rounded-full border-[3px] border-[#0F6B52] font-mono text-[10px] text-[#8FE0BF]">
                100
              </span>
              <span className="font-mono text-[8px] text-muted-foreground">{k}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/** UI/UX: a design canvas with frames, tokens and a collaborator cursor. */
function DesignVisual() {
  return (
    <div className="relative mx-auto w-full max-w-md">
      <div className={cn(card, "overflow-hidden")}>
        <Chrome label="Product redesign — v3" />
        <div className="flex">
          <aside className="w-24 shrink-0 space-y-1.5 border-r border-[#E7E2D4] p-2.5 text-[8px] text-[#4F5D57]">
            <p className="mb-1 font-medium text-[#0A2620]">Layers</p>
            {["Onboarding", "Dashboard", "Settings", "Components"].map((l, i) => (
              <p key={l} className={i === 1 ? "rounded bg-[#E6F1EA] px-1 text-[#0B5440]" : "px-1"}>
                ▸ {l}
              </p>
            ))}
          </aside>
          <div className="relative flex-1 bg-[#F3EFE4] p-3">
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded border border-[#E7E2D4] bg-white p-2">
                <div className="h-1.5 w-1/2 rounded bg-[#0A2620]" />
                <div className="mt-2 h-8 rounded bg-[#E6F1EA]" />
                <div className="mt-1.5 h-1 w-3/4 rounded bg-[#E7E2D4]" />
              </div>
              <div className="rounded border-2 border-[#0F6B52] bg-white p-2">
                <div className="h-1.5 w-2/3 rounded bg-[#0A2620]" />
                <div className="mt-2 flex h-8 items-end gap-0.5">
                  {[40, 65, 50, 80, 70].map((h, i) => (
                    <span
                      key={i}
                      className="flex-1 rounded-sm bg-[#0F6B52]/80"
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
              </div>
            </div>
            <div className="mt-3 flex gap-1.5">
              {["#0A2620", "#0F6B52", "#D4A537", "#FAF8F2", "#E6F1EA"].map((c) => (
                <span
                  key={c}
                  className="size-5 rounded border border-[#E7E2D4]"
                  style={{ background: c }}
                />
              ))}
            </div>
            {/* collaborator cursor */}
            <div className="absolute top-14 right-8 flex items-start gap-1">
              <svg viewBox="0 0 12 12" className="size-3.5 text-[#0F6B52]">
                <path d="M0 0 12 5 6 6 4 12Z" fill="currentColor" />
              </svg>
              <span className="rounded bg-[#0F6B52] px-1.5 py-0.5 text-[8px] font-medium text-white">
                Ananya
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="theme-ink absolute -bottom-8 -left-6 rounded-lg !bg-[#0F3329] p-3 font-mono text-[9px] shadow-2xl ring-1 ring-[#1C4A3D] sm:-left-10">
        <p className="mb-1.5 text-muted-foreground">tokens.json</p>
        <p>
          color.<span className="text-[#F0C75E]">primary</span>: #0F6B52
        </p>
        <p>color.accent: #D4A537</p>
        <p>radius.md: 8px</p>
      </div>
    </div>
  )
}

/** Cloud & DevOps: a deploy pipeline and an uptime graph. */
function CloudVisual() {
  const uptime = [99.9, 100, 100, 99.8, 100, 100, 100, 99.95, 100, 100, 100, 100, 99.9, 100]
  return (
    <div className="relative mx-auto w-full max-w-md">
      <div className="theme-ink overflow-hidden rounded-lg !bg-[#0F3329] shadow-2xl ring-1 ring-[#1C4A3D]">
        <div className="flex items-center justify-between border-b border-[#1C4A3D] px-4 py-2.5 font-mono text-[10px] text-muted-foreground">
          <span>deploy · main@4f2c9a1</span>
          <span className="text-[#8FE0BF]">● production</span>
        </div>
        <div className="space-y-2 p-4 font-mono text-[11px]">
          {[
            ["lint & typecheck", "18s"],
            ["unit + e2e tests", "1m 42s"],
            ["build & scan image", "2m 05s"],
            ["terraform apply", "38s"],
            ["canary 10% → 100%", "4m 10s"],
          ].map(([step, t]) => (
            <div key={step} className="flex items-center justify-between">
              <span>
                <span className="mr-2 text-[#8FE0BF]">✓</span>
                {step}
              </span>
              <span className="text-muted-foreground">{t}</span>
            </div>
          ))}
        </div>
      </div>
      <div className={cn(card, "absolute -right-4 -bottom-10 w-[64%] p-3 sm:-right-8")}>
        <div className="flex items-baseline justify-between">
          <span className="text-[9px] text-[#4F5D57]">Uptime · 14 days</span>
          <span className="font-display text-base">99.98%</span>
        </div>
        <div className="mt-2 flex h-8 items-end gap-0.5">
          {uptime.map((u, i) => (
            <span
              key={i}
              className={cn("flex-1 rounded-sm", u === 100 ? "bg-[#0F6B52]" : "bg-[#D4A537]")}
              style={{ height: `${60 + (u - 99.8) * 200}%` }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

function DigitalMarketingVisual() {
  return (
    <div className="relative mx-auto w-full max-w-md">
      <div className={cn(card, "overflow-hidden")}>
        <Chrome label="growth-attribution · ga4" />
        <div className="space-y-3 p-4">
          <div className="grid grid-cols-3 gap-2">
            {[
              ["Organic", "SEO + GEO"],
              ["Paid", "Search + Meta"],
              ["CRO", "Funnel Opt"],
            ].map(([k, v]) => (
              <div key={k} className="rounded-md border border-[#E7E2D4] bg-white px-2.5 py-2">
                <span className="block font-mono text-[9px] text-[#4F5D57]">{k}</span>
                <span className="mt-0.5 block text-[11px] font-semibold text-[#0F6B52]">{v}</span>
              </div>
            ))}
          </div>
          <div className="flex h-20 items-end gap-1.5 rounded-md border border-[#E7E2D4] bg-white p-2.5">
            {[32, 44, 48, 60, 68, 79, 92].map((h, i) => (
              <span
                key={i}
                style={{ height: `${h}%` }}
                className={cn(
                  "flex-1 rounded-t",
                  i === 6 ? "bg-[#0F6B52]" : i >= 4 ? "bg-[#8FE0BF]" : "bg-[#E6F1EA]",
                )}
              />
            ))}
          </div>
          <div className="flex items-center justify-between rounded-md bg-[#F3EFE4] px-2.5 py-1.5 font-mono text-[9px] text-[#4F5D57]">
            <span>intent → landing → crm</span>
            <span className="text-[#0B5440]">tracked end-to-end</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export function ServiceVisual({ slug, className }: { slug: ServiceSlug; className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "theme-ink pointer-events-none relative isolate overflow-hidden rounded-lg px-6 pt-10 pb-16 select-none sm:px-12 sm:pt-12 sm:pb-20",
        // Phones bleed off the bottom edge, like a product shot
        slug === "mobile-apps" && "pb-0 sm:pb-0",
        className,
      )}
    >
      <div className="bg-grid absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black,transparent_85%)] opacity-25" />
      <div className="absolute -right-24 -bottom-24 -z-10 size-80 rounded-full bg-[#0F6B52]/20 blur-3xl" />
      <div className="lg:[zoom:1.08] xl:[zoom:1.18]">
        {slug === "web-apps-saas" && (
          <ProductMockup
            variant="dashboard"
            url="app.yourproduct.com"
            className="mx-auto max-w-md overflow-hidden rounded-lg"
          />
        )}
        {slug === "ai-automation" && <AiVisual />}
        {slug === "websites" && <WebsiteVisual />}
        {slug === "mobile-apps" && <ProductMockup variant="mobile" className="mx-auto max-w-md" />}
        {slug === "ui-ux-design" && <DesignVisual />}
        {slug === "digital-marketing" && <DigitalMarketingVisual />}
        {slug === "cloud-devops" && <CloudVisual />}
      </div>
    </div>
  )
}
