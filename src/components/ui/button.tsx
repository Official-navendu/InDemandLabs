import { cva, type VariantProps } from "class-variance-authority"
import type { ComponentProps } from "react"

import { cn } from "@/lib/utils"

const buttonBase = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 font-semibold whitespace-nowrap transition-[background-color,color,border-color,transform] duration-200 ease-out-expo select-none active:translate-y-px disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        // Primary Emerald button with white text and Deep Emerald hover
        primary:
          "bg-[var(--signal)] text-white shadow-[0_12px_28px_-10px_rgb(15_107_82/0.45)] hover:bg-[var(--signal-deep)] hover:shadow-[0_16px_32px_-10px_rgb(11_74_58/0.55)]",
        // Solid ink on paper, inverts inside .theme-ink sections
        secondary: "bg-foreground text-background hover:bg-foreground/90",
        outline:
          "border border-[var(--signal)] bg-surface text-accent-text hover:bg-signal-soft",
        ghost: "text-foreground hover:bg-foreground/6",
        link: "text-foreground underline decoration-signal decoration-2 underline-offset-4 hover:decoration-foreground",
      },
      size: {
        sm: "h-9 rounded-lg px-4 text-sm",
        md: "h-10 rounded-xl px-5 text-[0.9375rem]",
        lg: "h-12 rounded-xl px-7 text-base",
        icon: "size-10 rounded-xl",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
)

export type ButtonVariantProps = VariantProps<typeof buttonBase>

/** Class builder for links styled as buttons. Runs through tailwind-merge so overrides win. */
export function buttonVariants(props: ButtonVariantProps & { className?: string } = {}) {
  const { className, ...variants } = props
  return cn(buttonBase(variants), className)
}

export function Button({
  className,
  variant,
  size,
  type = "button",
  ...props
}: ComponentProps<"button"> & ButtonVariantProps) {
  return <button type={type} className={buttonVariants({ variant, size, className })} {...props} />
}
