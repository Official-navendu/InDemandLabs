import { cn } from "@/lib/utils"

/**
 * Illustrative product UI built in HTML/CSS — crisp at any size, zero image weight.
 * Decorative only (aria-hidden). Replace with real screenshots via next/image when
 * you have client-approved work to show.
 */
export type MockupVariant = "dashboard" | "mobile" | "storefront"

const P = {
  paper: "bg-[#FAF8F2]",
  line: "bg-[#E7E2D4]",
  ink: "bg-[#0A2620]",
  soft: "bg-[#F3EFE4]",
}

function WindowChrome({ url }: { url: string }) {
  return (
    <div className="flex items-center gap-1.5 border-b border-[#E7E2D4] bg-[#F3EFE4] px-3 py-2">
      <span className="size-2 rounded-full bg-[#D6CFBB]" />
      <span className="size-2 rounded-full bg-[#D6CFBB]" />
      <span className="size-2 rounded-full bg-[#D6CFBB]" />
      <span className="ml-3 rounded bg-[#E6DFCC] px-2 py-0.5 font-mono text-[9px] text-[#4F5D57]">
        {url}
      </span>
    </div>
  )
}

const bars = [38, 52, 44, 61, 57, 70, 64, 78, 72, 86, 81, 94]

function Dashboard({ url = "app.sample-logistics.com/loads" }: { url?: string }) {
  return (
    <div className={cn("w-full overflow-hidden rounded-t-lg shadow-2xl", P.paper)}>
      <WindowChrome url={url} />
      <div className="flex text-[#0A2620]">
        <aside className="hidden w-28 shrink-0 space-y-2 border-r border-[#E7E2D4] p-3 sm:block">
          <div className="mb-4 flex items-center gap-1.5">
            <span className="size-3 rounded-sm bg-[#0F6B52] text-white" />
            <span className="text-[10px] font-semibold">Dispatch</span>
          </div>
          {["Overview", "Loads", "Carriers", "Quotes", "Invoices"].map((l, i) => (
            <div
              key={l}
              className={cn(
                "rounded px-1.5 py-1 text-[9px]",
                i === 1 ? "bg-[#0A2620] text-[#FAF8F2]" : "text-[#4F5D57]",
              )}
            >
              {l}
            </div>
          ))}
        </aside>
        <div className="min-w-0 flex-1 space-y-3 p-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold">Load board</span>
            <span className="rounded bg-[#0F6B52] px-2 py-0.5 text-[9px] font-medium text-white">
              + New quote
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[
              ["Open loads", "128"],
              ["Avg. margin", "18.4%"],
              ["Quote time", "6 min"],
            ].map(([k, v]) => (
              <div key={k} className="rounded border border-[#E7E2D4] bg-white/80 p-2">
                <div className="text-[8px] text-[#4F5D57]">{k}</div>
                <div className="font-display text-sm leading-tight">{v}</div>
              </div>
            ))}
          </div>
          <div className="rounded border border-[#E7E2D4] bg-white/80 p-2">
            <div className="mb-2 text-[8px] text-[#4F5D57]">Loads per week</div>
            <div className="flex h-16 items-end gap-1">
              {bars.map((h, i) => (
                <span
                  key={i}
                  className={cn(
                    "flex-1 rounded-sm",
                    i === bars.length - 1 ? "bg-[#0F6B52]" : "bg-[#0A2620]/75",
                  )}
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>
          <div className="space-y-1">
            {[
              ["CHI → DAL", "In transit", "bg-[#E6F1EA] text-[#0B5440]"],
              ["ATL → MIA", "Quoted", "bg-[#FAF8F2] border border-[#D9B45A]/60 text-[#7A5D17]"],
              ["SEA → DEN", "Booked", "bg-[#D3E6DB] text-[#0A2620]"],
            ].map(([r, s, c]) => (
              <div
                key={r}
                className="flex items-center justify-between rounded border border-[#E7E2D4] bg-white/80 px-2 py-1.5"
              >
                <span className="font-mono text-[9px]">{r}</span>
                <span className={cn("rounded-full px-1.5 py-px text-[8px]", c)}>{s}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function Mobile() {
  return (
    <div className="flex w-full items-end justify-center gap-5">
      {[0, 1].map((n) => (
        <div
          key={n}
          className={cn(
            "w-40 shrink-0 overflow-hidden rounded-t-[1.75rem] border-[5px] border-b-0 border-[#0F3329] shadow-2xl",
            P.paper,
            n === 1 && "hidden translate-y-6 sm:block",
          )}
        >
          <div className="flex justify-center pt-1.5">
            <span className="h-3 w-12 rounded-full bg-[#0F3329]" />
          </div>
          <div className="space-y-2.5 p-3 text-[#0A2620]">
            {n === 0 ? (
              <>
                <div className="text-[8px] text-[#4F5D57]">Good morning, Priya</div>
                <div className="font-display text-sm leading-tight">Your next visit</div>
                <div className="rounded-lg bg-[#0A2620] p-2.5 text-[#F7F5EE]">
                  <div className="text-[8px] text-[#B4C4BC]">Dr. Mehta · Cardiology</div>
                  <div className="mt-1 text-[11px] font-semibold">Tue, 14 Jan · 10:30</div>
                  <div className="mt-2 flex gap-1">
                    <span className="rounded bg-[#0F6B52] px-1.5 py-0.5 text-[8px] text-white">
                      Reschedule
                    </span>
                    <span className="rounded bg-white/10 px-1.5 py-0.5 text-[8px]">Directions</span>
                  </div>
                </div>
                {["Lab results ready", "Prescription refill", "Teleconsult notes"].map((t) => (
                  <div
                    key={t}
                    className="flex items-center gap-2 rounded-md border border-[#E7E2D4] bg-white/80 p-1.5"
                  >
                    <span className="size-4 rounded bg-[#E6F1EA]" />
                    <span className="text-[9px]">{t}</span>
                  </div>
                ))}
              </>
            ) : (
              <>
                <div className="font-display text-sm leading-tight">Book a slot</div>
                <div className="grid grid-cols-5 gap-1 text-center text-[8px]">
                  {["M", "T", "W", "T", "F"].map((d, i) => (
                    <span
                      key={i}
                      className={cn(
                        "rounded py-1",
                        i === 1 ? "bg-[#0A2620] text-[#F7F5EE]" : "bg-[#F3EFE4]",
                      )}
                    >
                      {d}
                    </span>
                  ))}
                </div>
                <div className="grid grid-cols-3 gap-1 text-center text-[8px]">
                  {["9:00", "9:30", "10:30", "11:00", "2:00", "3:30"].map((t, i) => (
                    <span
                      key={t}
                      className={cn(
                        "rounded border py-1",
                        i === 2 ? "border-[#0F6B52] bg-[#E6F1EA]" : "border-[#E7E2D4]",
                      )}
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="rounded-md bg-[#0F6B52] py-1.5 text-center text-[9px] font-medium text-white">
                  Confirm booking
                </div>
              </>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}

const products = [
  ["Linen overshirt", "₹2,490", "bg-[#E6DFCC]"],
  ["Everyday tee", "₹890", "bg-[#D3E6DB]"],
  ["Relaxed chinos", "₹2,190", "bg-[#E2EFE7]"],
  ["Cotton hoodie", "₹2,790", "bg-[#C2DCCD]"],
  ["Canvas tote", "₹690", "bg-[#F3EFE4]"],
  ["Knit polo", "₹1,590", "bg-[#CFE3D7]"],
]

function Storefront() {
  return (
    <div className={cn("w-full overflow-hidden rounded-t-lg shadow-2xl", P.paper)}>
      <WindowChrome url="store.sample-apparel.com" />
      <div className="space-y-3 p-3 text-[#0A2620]">
        <div className="flex items-center justify-between">
          <span className="font-display text-xs font-semibold tracking-wide">SAMPLE APPAREL</span>
          <div className="flex gap-2 text-[8px] text-[#4F5D57]">
            <span>New</span>
            <span>Men</span>
            <span>Women</span>
            <span className="rounded-full bg-[#0A2620] px-1.5 text-[#F7F5EE]">Bag 2</span>
          </div>
        </div>
        <div className="flex items-end justify-between rounded-md bg-[#E6F1EA] p-3">
          <div>
            <div className="text-[8px] tracking-widest text-[#0B5440] uppercase">Winter drop</div>
            <div className="font-display text-base leading-tight">Layers that travel.</div>
          </div>
          <span className="rounded bg-[#0A2620] px-2 py-1 text-[8px] text-[#F7F5EE]">Shop now</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {products.map(([name, price, bg]) => (
            <div key={name}>
              <div className={cn("aspect-[4/5] rounded", bg)} />
              <div className="mt-1 text-[8px]">{name}</div>
              <div className="font-mono text-[8px] text-[#4F5D57]">{price}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function ProductMockup({
  variant,
  className,
  url,
}: {
  variant: MockupVariant
  className?: string
  /** Address shown in the dashboard's browser bar */
  url?: string
}) {
  return (
    <div aria-hidden className={cn("pointer-events-none select-none", className)}>
      {variant === "dashboard" && <Dashboard url={url} />}
      {variant === "mobile" && <Mobile />}
      {variant === "storefront" && <Storefront />}
    </div>
  )
}
