import { cva, type VariantProps } from "class-variance-authority"
import type { ComponentProps } from "react"

import { cn } from "@/lib/utils"

const buttonBase = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 font-semibold whitespace-nowrap transition-[background-color,color,border-color,transform] duration-200 ease-out-expo select-none active:translate-y-px disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        // Brand gradient pill with white text (≥5:1 across the gradient)
        primary:
          "bg-brand-gradient text-white shadow-[0_12px_30px_-10px_rgb(var(--glow)/0.65)] hover:shadow-[0_16px_36px_-10px_rgb(var(--glow)/0.8)] hover:brightness-110",
        // Solid ink on paper, inverts inside .theme-ink sections
        secondary: "bg-foreground text-background hover:bg-foreground/85",
        outline:
          "border border-border-strong bg-surface/60 text-foreground backdrop-blur hover:border-[var(--signal)] hover:text-accent-text",
        ghost: "text-foreground hover:bg-foreground/6",
        link: "text-foreground underline decoration-signal decoration-2 underline-offset-4 hover:decoration-foreground",
      },
      size: {
        sm: "h-9 rounded-full px-4 text-sm",
        md: "h-11 rounded-full px-6 text-[0.95rem]",
        lg: "h-13 rounded-full px-8 text-base",
        icon: "size-10 rounded-full",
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
