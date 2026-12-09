import { Kicker } from "@/components/brand/kicker"
import { cn } from "@/lib/utils"

type Props = {
  /** Kept for API compatibility with variant A; variant B doesn't number sections */
  index?: string
  eyebrow: string
  title: React.ReactNode
  intro?: React.ReactNode
  id?: string
  className?: string
  /** Extra content (e.g. a link), shown under the intro */
  aside?: React.ReactNode
  align?: "center" | "left"
  tone?: "light" | "dark"
}

/** Centred section header: pill kicker, bold title, short intro. */
export function SectionHeader({
  eyebrow,
  title,
  intro,
  id,
  className,
  aside,
  align = "center",
  tone = "light",
}: Props) {
  const center = align === "center"
  return (
    <div className={cn("max-w-3xl", center && "mx-auto text-center", className)}>
      <Kicker tone={tone} className="mb-5">
        {eyebrow}
      </Kicker>
      <h2 id={id} className="text-[1.75rem] leading-[1.2] sm:text-[2rem] lg:text-[2.5rem]">
        {title}
      </h2>
      {intro && (
        <p
          className={cn(
            "mt-4 text-[0.95rem] leading-[1.65] text-muted-foreground md:text-[1.0625rem]",
            center && "mx-auto max-w-2xl",
          )}
        >
          {intro}
        </p>
      )}
      {aside && <div className="mt-6">{aside}</div>}
    </div>
  )
}
