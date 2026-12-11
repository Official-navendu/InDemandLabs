import Image from "next/image"

/** Components available inside MDX content files. */

export function Callout({ title, children }: { title?: string; children: React.ReactNode }) {
  return (
    <aside className="not-prose my-8 rounded-r-md border-l-4 border-signal bg-signal-soft/50 px-5 py-4">
      {title && (
        <p className="mb-1 font-mono text-xs tracking-[0.08em] text-ink uppercase">{title}</p>
      )}
      <div className="text-[0.95rem] leading-relaxed text-ink/90 [&_a]:underline [&_a]:underline-offset-4 [&_p]:m-0">
        {children}
      </div>
    </aside>
  )
}

export function Stats({ items }: { items: { value: string; label: string }[] }) {
  return (
    <dl className="not-prose my-10 grid grid-cols-2 gap-px overflow-hidden rounded-lg border bg-[var(--border)] sm:grid-cols-3">
      {items.map((s) => (
        <div key={s.label} className="bg-surface p-5">
          <dt className="font-mono text-xs text-muted-foreground uppercase">{s.label}</dt>
          <dd className="mt-1 font-display text-3xl">{s.value}</dd>
        </div>
      ))}
    </dl>
  )
}

/**
 * A captioned, lazily loaded image inside an article. Only point `src` at files that
 * exist in /public; `alt` describes the image for screen readers.
 */
export function Figure({
  src,
  alt,
  caption,
  width = 1600,
  height = 1000,
}: {
  src: string
  alt: string
  caption?: string
  width?: number
  height?: number
}) {
  return (
    <figure className="not-prose my-10">
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes="(min-width: 1024px) 44rem, 92vw"
        className="aspect-[16/9] w-full rounded-xl border border-[#E7E2D4] object-cover"
      />
      {caption && (
        <figcaption className="mt-3 text-[0.9375rem] leading-relaxed text-muted-foreground">
          {caption}
        </figcaption>
      )}
    </figure>
  )
}
