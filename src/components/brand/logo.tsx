import { cn } from "@/lib/utils"

/**
 * Variant B mark (from the brand poster): an "i" — blue dot over a navy stem —
 * beside an open chevron made of a folded ribbon: a blue top arm folding over a
 * violet→purple lower arm that ends in a straight vertical cut.
 * The stem uses currentColor so the mark works on light and dark surfaces.
 */
export function LogoMark({
  className,
  title = "InDemand Labs",
}: {
  className?: string
  title?: string | null
}) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={cn("size-9 shrink-0", className)}
      role={title ? "img" : undefined}
      aria-label={title ?? undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      <defs>
        <linearGradient id="idl-dot" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" style={{ stopColor: "var(--logo-dot-1, #38BDF8)" }} />
          <stop offset="1" style={{ stopColor: "var(--logo-dot-2, #2563EB)" }} />
        </linearGradient>
        <linearGradient id="idl-top" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" style={{ stopColor: "var(--logo-top-1, #2F6BFF)" }} />
          <stop offset="1" style={{ stopColor: "var(--logo-top-2, #2F49F0)" }} />
        </linearGradient>
        <linearGradient id="idl-bot" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: "var(--logo-bot-1, #3127B8)" }} />
          <stop offset=".35" style={{ stopColor: "var(--logo-bot-2, #5B3BEA)" }} />
          <stop offset="1" style={{ stopColor: "var(--logo-bot-3, #9333EA)" }} />
        </linearGradient>
      </defs>
      <circle cx="9.5" cy="7.3" r="4.2" fill="url(#idl-dot)" />
      <rect x="4.8" y="13.5" width="9" height="22.5" rx="4.5" fill="currentColor" />
      <path d="M30.59 17L15.5 27.4V37.7L35.42 24A4.25 4.25 0 0 0 30.59 17Z" fill="url(#idl-bot)" />
      <path
        d="M21.63 6.16L35.63 17.16A4.25 4.25 0 0 1 30.37 23.84L16.37 12.84A4.25 4.25 0 0 1 21.63 6.16Z"
        fill="url(#idl-top)"
      />
    </svg>
  )
}

export function Logo({
  className,
  markClassName,
  showTagline = false,
}: {
  className?: string
  markClassName?: string
  showTagline?: boolean
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 sm:gap-3", className)}>
      <LogoMark title={null} className={cn("size-10 sm:size-11", markClassName)} />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.45rem] font-extrabold tracking-[-0.045em] whitespace-nowrap sm:text-[1.6rem]">
          InDemand <span className="text-gradient">Labs</span>
        </span>
        {showTagline && (
          <span className="mt-1.5 text-[0.62rem] font-medium tracking-[0.14em] text-muted-foreground sm:text-[0.68rem]">
            Building Intelligence. Creating Impact.
          </span>
        )}
      </span>
    </span>
  )
}
