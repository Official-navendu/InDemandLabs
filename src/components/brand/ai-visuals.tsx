import { BarChart3, Bot, Code2, Layers, Settings } from "lucide-react"
import Link from "next/link"

import { cn } from "@/lib/utils"

/** Flowing gradient wave lines (decorative). */
export function Waves({
  className,
  tone = "brand",
}: {
  className?: string
  tone?: "brand" | "light"
}) {
  const lines = Array.from({ length: 14 }, (_, i) => i)
  const id = `wave-stroke-${tone}`
  return (
    <svg
      aria-hidden
      viewBox="0 0 800 400"
      preserveAspectRatio="none"
      className={cn("pointer-events-none absolute", className)}
    >
      <defs>
        {tone === "brand" ? (
          <linearGradient id={id} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" style={{ stopColor: "var(--g1)" }} stopOpacity="0" />
            <stop offset="40%" style={{ stopColor: "var(--g2)" }} stopOpacity="0.55" />
            <stop offset="100%" style={{ stopColor: "var(--g3)" }} stopOpacity="0.15" />
          </linearGradient>
        ) : (
          <linearGradient id={id} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="45%" stopColor="#ffffff" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.05" />
          </linearGradient>
        )}
      </defs>
      {lines.map((i) => (
        <path
          key={i}
          d={`M0 ${300 - i * 6} C 200 ${180 - i * 9}, 420 ${380 - i * 4}, 800 ${120 + i * 7}`}
          fill="none"
          stroke={`url(#${id})`}
          strokeWidth="1"
          className="wave-line"
          style={{ "--i": i } as React.CSSProperties}
        />
      ))}
    </svg>
  )
}

/** A glossy 3D-style icon tile, like the poster's service icons. */
export function IconTile({
  icon: Icon,
  className,
  size = "md",
}: {
  icon: typeof Bot
  className?: string
  size?: "sm" | "md" | "lg"
}) {
  const box =
    size === "lg"
      ? "size-20 rounded-3xl"
      : size === "sm"
        ? "size-12 rounded-xl"
        : "size-16 rounded-2xl"
  const ico = size === "lg" ? "size-9" : size === "sm" ? "size-5" : "size-7"
  return (
    <span
      aria-hidden
      className={cn(
        "relative inline-grid shrink-0 place-items-center bg-gradient-to-b from-white to-[var(--signal-soft)] shadow-[0_14px_28px_-12px_rgb(var(--glow-2)/0.45),inset_0_1px_0_white,inset_0_-3px_8px_rgb(var(--glow)/0.12)] ring-1 ring-[var(--tint-2)]",
        box,
        className,
      )}
    >
      <Icon className={cn("text-[var(--signal-strong)]", ico)} strokeWidth={2.2} />
    </span>
  )
}

/** The hero centrepiece: a glowing "AI" chip on a glass platform with floating tiles. */
export function AiChip({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("relative mx-auto aspect-square w-full max-w-[34rem]", className)}
    >
      {/* ambient glow */}
      <div className="absolute inset-[12%] rounded-full bg-[radial-gradient(circle,rgb(var(--glow)/0.45),transparent_65%)] blur-2xl" />

      {/* platform */}
      <div className="absolute inset-x-[12%] bottom-[8%] h-[18%] rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgb(255_255_255/0.95),rgb(var(--glow-l3)/0.6)_55%,transparent_72%)] shadow-[0_30px_60px_-20px_rgb(var(--glow-2)/0.5)]" />
      <div className="absolute inset-x-[22%] bottom-[14%] h-[6%] rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgb(var(--glow-p)/0.55),transparent_70%)] blur-md" />

      {/* chip, tilted in 3D */}
      <div className="absolute inset-[18%] [perspective:1200px]">
        <div className="float-slow h-full w-full [transform-style:preserve-3d]">
          <div className="relative h-full w-full [transform:rotateX(14deg)_rotateY(-20deg)_rotateZ(-4deg)] [transform-style:preserve-3d]">
            {/* outer glass frame */}
            <div className="absolute inset-0 rounded-[2.4rem] border border-white/70 bg-gradient-to-br from-white/70 to-[#d9d6ff]/50 shadow-[0_50px_90px_-30px_rgb(var(--shade)/0.6),inset_0_1px_0_white] backdrop-blur" />
            {/* inner chip */}
            <div className="absolute inset-[11%] overflow-hidden rounded-[1.9rem] bg-[linear-gradient(145deg,var(--core-1),var(--ink)_55%,var(--core-2))] shadow-[0_0_0_2px_rgb(var(--glow-l)/0.7),0_0_40px_6px_rgb(var(--glow)/0.55),inset_0_0_30px_rgb(var(--glow)/0.5)]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgb(120_150_255/0.45),transparent_55%)]" />
              <div className="absolute inset-0 [background-image:radial-gradient(rgb(255_255_255/0.25)_1px,transparent_1px)] [background-size:14px_14px] opacity-40" />
              <span className="absolute inset-0 grid place-items-center">
                <span className="font-display text-[5.5rem] leading-none font-extrabold tracking-[-0.06em] text-white italic [text-shadow:0_0_24px_rgb(var(--glow-l)/0.9),0_0_60px_rgb(var(--glow)/0.7)] sm:text-[7rem]">
                  AI
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* floating tiles */}
      <div className="glass float-slower absolute top-[4%] right-[8%] grid size-[22%] place-items-center rounded-3xl">
        <Bot className="size-1/2 text-[var(--deep)]" strokeWidth={2} />
      </div>
      <div className="glass float-slow absolute top-[40%] left-[0%] grid size-[17%] place-items-center rounded-2xl">
        <Settings className="size-1/2 text-[var(--deep)]" strokeWidth={2.2} />
      </div>
      <div className="glass float-slower absolute right-[0%] bottom-[30%] grid size-[20%] place-items-center rounded-3xl">
        <BarChart3 className="size-1/2 text-[var(--g1)]" strokeWidth={2.4} />
      </div>
    </div>
  )
}

const pillars = [
  { icon: Bot, label: "AI Agents", href: "/services/ai-automation" },
  { icon: Layers, label: "AI Automation", href: "/services/ai-automation" },
  { icon: Code2, label: "Digital Solutions", href: "/services" },
]

/** The poster's three pillars, as linked icon tiles. */
export function Pillars({ className }: { className?: string }) {
  return (
    <ul className={cn("flex flex-wrap items-start gap-x-8 gap-y-6", className)}>
      {pillars.map((p, i) => (
        <li key={p.label} className={cn("flex items-center", i > 0 && "sm:border-l sm:pl-8")}>
          <Link href={p.href} className="group flex flex-col items-center gap-3 text-center">
            <IconTile
              icon={p.icon}
              className="transition-transform duration-300 ease-out-expo group-hover:-translate-y-1"
            />
            <span className="text-[0.95rem] font-bold tracking-tight">{p.label}</span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
