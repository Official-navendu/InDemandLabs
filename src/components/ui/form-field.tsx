import type { ComponentProps } from "react"

import { cn } from "@/lib/utils"

export const controlClass =
  "w-full rounded-[0.625rem] border border-border-strong bg-surface px-4 text-base text-foreground transition-colors placeholder:text-muted-foreground/70 hover:border-foreground/40 focus-visible:border-[var(--signal)] focus-visible:outline-2 focus-visible:outline-offset-1 aria-[invalid=true]:border-[#b42318] disabled:opacity-60"

type FieldProps = {
  id: string
  label: string
  error?: string
  hint?: string
  optional?: boolean
  className?: string
  children: React.ReactNode
}

/** Label + control + hint/error wiring. Pass `describedBy(id, error, hint)` to the control. */
export function Field({ id, label, error, hint, optional, className, children }: FieldProps) {
  return (
    <div className={cn("space-y-2", className)}>
      <label htmlFor={id} className="flex items-baseline justify-between text-sm font-medium">
        {label}
        {optional && (
          <span className="font-mono text-xs font-normal text-muted-foreground">Optional</span>
        )}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="text-sm text-muted-foreground">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="text-sm text-[#b42318]" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

export const describedBy = (id: string, error?: string, hint?: string) =>
  [error ? `${id}-error` : null, hint && !error ? `${id}-hint` : null].filter(Boolean).join(" ") ||
  undefined

export function Input({ className, ...props }: ComponentProps<"input">) {
  return <input className={cn(controlClass, "h-12", className)} {...props} />
}

export function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return (
    <textarea
      className={cn(controlClass, "min-h-40 resize-y py-3 leading-relaxed", className)}
      {...props}
    />
  )
}

export function Select({ className, children, ...props }: ComponentProps<"select">) {
  return (
    <div className="relative">
      <select className={cn(controlClass, "h-12 appearance-none pr-10", className)} {...props}>
        {children}
      </select>
      <svg
        aria-hidden
        viewBox="0 0 16 16"
        className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-muted-foreground"
      >
        <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    </div>
  )
}
