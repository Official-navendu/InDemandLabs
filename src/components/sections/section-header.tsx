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
      <h2 id={id} className="text-[1.875rem] leading-[1.1] md:text-[2.25rem] lg:text-[2.625rem]">
        {title}
      </h2>
      {intro && (
        <p
          className={cn(
            "mt-5 text-lg leading-relaxed text-muted-foreground",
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
