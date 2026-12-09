import { ArrowLeft } from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"

import { buttonVariants } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
}

const suggestions = [
  { label: "Services", href: "/services", note: "What we build" },
  { label: "Work", href: "/work", note: "Case studies" },
  { label: "Industries", href: "/industries", note: "Who we build for" },
  { label: "Contact", href: "/contact", note: "Start a project" },
]

export default function NotFound() {
  return (
    <section className="relative overflow-hidden">
      <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)] opacity-50" />
      <div className="container-page relative grid gap-12 py-20 md:py-32 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <p className="eyebrow mb-6">Error 404 · Route not found</p>
          <h1 className="text-[5.5rem] leading-[0.9] font-medium sm:text-[8rem] lg:text-[11rem]">
            4<span className="text-accent-text">0</span>4
          </h1>
          <p className="mt-6 max-w-lg font-display text-2xl leading-snug md:text-3xl">
            This page isn&apos;t in demand — or it never shipped.
          </p>
          <p className="mt-4 max-w-md text-muted-foreground">
            The link may be broken or the page may have moved. Try one of these instead.
          </p>
          <Link href="/" className={buttonVariants({ size: "lg", className: "mt-8" })}>
            <ArrowLeft aria-hidden /> Back to home
          </Link>
        </div>
        <nav aria-label="Suggested pages" className="lg:col-span-5">
          <ul className="border-t">
            {suggestions.map((s) => (
              <li key={s.href}>
                <Link
                  href={s.href}
                  className="group flex items-baseline justify-between border-b py-4"
                >
                  <span className="font-display text-2xl">{s.label}</span>
                  <span className="font-mono text-xs text-muted-foreground transition-colors group-hover:text-foreground">
                    {s.note} →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  )
}
