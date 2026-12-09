import { Kicker } from "@/components/brand/kicker"
import { cn } from "@/lib/utils"

type Props = {
  /** Optional section number; not shown in the current design */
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
      <h2 id={id} className="text-[2.35rem] leading-[1.06] md:text-5xl lg:text-[3.4rem]">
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
