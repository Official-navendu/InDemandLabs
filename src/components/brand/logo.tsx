import Image from "next/image"

import { cn } from "@/lib/utils"

/**
 * Official InDemand Labs mark: an "i" — gold dot over a stem —
 * beside an open chevron made of a folded ribbon: an emerald top arm folding over a
 * deep-emerald lower arm that ends in a straight vertical cut.
 * The stem uses currentColor (#0A2620 on light, #FFFFFF on dark).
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
          <stop offset="0" stopColor="#F0C75E" />
          <stop offset="1" stopColor="#C9972B" />
        </linearGradient>
        <linearGradient id="idl-top" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#12866A" />
          <stop offset="1" stopColor="#0F6B52" />
        </linearGradient>
        <linearGradient id="idl-bot" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0A2620" />
          <stop offset=".45" stopColor="#0B4A3A" />
          <stop offset="1" stopColor="#0F6B52" />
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
  variant = "default",
  priority = false,
}: {
  className?: string
  variant?: "default" | "white"
  priority?: boolean
}) {
  const isWhite = variant === "white"
  return (
    <Image
      src={isWhite ? "/logo-footer.svg" : "/logo-header.svg"}
      alt="InDemand Labs"
      width={isWhite ? 1332 : 1962}
      height={isWhite ? 272 : 401}
      priority={priority}
      // Vector file: serve it as-is so the browser rasterises it at the drawn size
      // (never re-encoded or resampled by the image optimiser)
      unoptimized
      className={cn("h-8 w-auto shrink-0 object-contain sm:h-9", className)}
    />
  )
}
