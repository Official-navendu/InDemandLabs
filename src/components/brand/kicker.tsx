import { cn } from "@/lib/utils"

/** Pill-shaped section label with a gradient dot — variant B's eyebrow. */
export function Kicker({
  children,
  className,
  tone = "light",
}: {
  children: React.ReactNode
  className?: string
  tone?: "light" | "dark"
}) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[0.8125rem] font-semibold tracking-wide",
        // Surface tokens flip inside .theme-ink, so the light tone adapts automatically
        tone === "light"
          ? "border-[var(--border-strong)] bg-surface/70 text-accent-text"
          : "border-white/15 bg-white/[0.06] text-accent-text",
        className,
      )}
    >
      <span aria-hidden className="bg-brand-gradient size-1.5 rounded-full" />
      {children}
    </p>
  )
}
