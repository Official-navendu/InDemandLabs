import { blogCategories } from "@/data/blog"
import { cn } from "@/lib/utils"

/**
 * Generated cover art for a blog post: a geometric pattern unique to each category,
 * varied per post by a hash of its slug. No image files needed.
 */
function hash(s: string) {
  let h = 0
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0
  return h
}

const SIGNAL = "var(--g2)"
const PAPER = "#F6F3EE"

function Pattern({ category, seed }: { category: string; seed: number }) {
  const r = (n: number) => ((seed >> n) & 7) / 7 // 0..1, stable per post
  switch (category) {
    case "engineering": {
      // grid of squares, a few filled
      const cells = Array.from({ length: 48 }, (_, i) => i)
      return (
        <g>
          {cells.map((i) => {
            const x = (i % 8) * 50 + 10
            const y = Math.floor(i / 8) * 50 + 10
            const on = (seed >> (i % 24)) & 1 && i % 5 === seed % 5
            const hot = i === seed % 48
            return (
              <rect
                key={i}
                x={x}
                y={y}
                width="34"
                height="34"
                rx="3"
                style={{ fill: hot ? SIGNAL : on ? PAPER : "none" }}
                stroke={PAPER}
                strokeOpacity={hot || on ? 0 : 0.18}
              />
            )
          })}
        </g>
      )
    }
    case "ai": {
      // network: nodes and links
      const nodes = Array.from({ length: 9 }, (_, i) => ({
        x: 40 + ((i * 97 + seed) % 320),
        y: 30 + ((i * 61 + (seed >>> 3)) % 230),
      }))
      return (
        <g>
          {nodes.map((a, i) =>
            nodes
              .slice(i + 1, i + 3)
              .map((b, j) => (
                <line
                  key={`${i}-${j}`}
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  stroke={PAPER}
                  strokeOpacity="0.25"
                />
              )),
          )}
          {nodes.map((n, i) => (
            <circle
              key={i}
              cx={n.x}
              cy={n.y}
              r={i === 0 ? 14 : 6}
              style={{ fill: i === 0 ? SIGNAL : PAPER }}
            />
          ))}
        </g>
      )
    }
    case "product-design": {
      // overlapping shapes
      return (
        <g>
          <circle
            cx={150 + r(2) * 60}
            cy="140"
            r="90"
            fill="none"
            stroke={PAPER}
            strokeOpacity="0.35"
            strokeWidth="2"
          />
          <rect
            x={200 + r(5) * 40}
            y="70"
            width="140"
            height="140"
            rx="8"
            style={{ fill: SIGNAL }}
            fillOpacity="0.9"
          />
          <circle cx={270 + r(8) * 30} cy="140" r="40" fill={PAPER} />
        </g>
      )
    }
    default: {
      // guides: rising bars
      return (
        <g>
          {Array.from({ length: 8 }, (_, i) => {
            const h = 40 + i * 24 + r(i) * 20
            return (
              <rect
                key={i}
                x={30 + i * 44}
                y={280 - h}
                width="30"
                height={h}
                rx="3"
                style={{ fill: i === 7 ? SIGNAL : PAPER }}
                fillOpacity={i === 7 ? 1 : 0.2 + i * 0.08}
              />
            )
          })}
        </g>
      )
    }
  }
}

export function PostCover({
  slug,
  category,
  className,
  showLabel = true,
}: {
  slug: string
  category: string
  className?: string
  showLabel?: boolean
}) {
  const label = blogCategories.find((c) => c.slug === category)?.name ?? "Blog"
  return (
    <div
      aria-hidden
      className={cn("theme-ink relative isolate overflow-hidden rounded-lg", className)}
    >
      <svg
        viewBox="0 0 400 300"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 size-full"
      >
        <Pattern category={category} seed={hash(slug)} />
      </svg>
      {showLabel && (
        <span className="absolute bottom-3 left-3 rounded-full bg-[#0E1525]/80 px-2.5 py-1 font-mono text-[0.7rem] text-[#F6F3EE] uppercase">
          {label}
        </span>
      )}
    </div>
  )
}

/** Monogram avatar for authors (until a photo is added). */
export function AuthorAvatar({ name, className }: { name: string; className?: string }) {
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase()
  return (
    <span
      aria-hidden
      className={cn(
        "inline-grid size-11 shrink-0 place-items-center rounded-full bg-ink font-display text-base text-[#F6F3EE]",
        className,
      )}
    >
      {initials}
    </span>
  )
}
