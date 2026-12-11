import { ArrowUpRight, CalendarClock, Mail, MessageCircle } from "lucide-react"
import type { Metadata } from "next"
import { Suspense } from "react"

import { ContactForm } from "@/components/contact/contact-form"
import { PlannerWindow } from "@/components/home/planner-window"
import { PageHero } from "@/components/sections/page-hero"
import { siteConfig } from "@/config/site"
import { pageMetadata } from "@/lib/seo"

export const metadata: Metadata = pageMetadata({
  title: "Contact — Start a Project",
  description:
    "Tell us about your web app, SaaS, AI, website or mobile project. We reply within one business day. Email, WhatsApp or book a call with InDemand Labs.",
  path: "/contact",
})

const whatsappText = encodeURIComponent("Hi InDemand Labs, I'd like to discuss a project.")

const nextSteps = [
  {
    title: "We reply within a day",
    detail: "A senior team member reads every enquiry personally.",
  },
  {
    title: "30-minute discovery call",
    detail: "We dig into goals, users and constraints. No hard sell.",
  },
  { title: "Proposal in 3–5 days", detail: "Scope, timeline and a fixed quote or team plan." },
]

export default function ContactPage() {
  const { contact, address } = siteConfig
  return (
    <>
      <PageHero
        crumbs={[{ name: "Contact", path: "/contact" }]}
        eyebrow="Start a project"
        title={
          <>
            Tell us what you&apos;re <em className="font-normal">building</em>.
          </>
        }
        intro="Share a few details and we'll come back within one business day with questions, a rough timeline and the best next step."
      />

      <section className="container-page grid gap-12 pt-0 pb-14 md:pb-20 lg:grid-cols-12">
        <div id="contact-form" className="scroll-mt-28 lg:col-span-8">
          {/* Phones/tablets: the direct options otherwise only appear after the whole form */}
          <div className="mb-6 lg:hidden">
            <p className="eyebrow mb-3">Prefer to talk directly?</p>
            <div className="grid grid-cols-3 gap-2">
              <a
                href={`${contact.whatsappUrl}?text=${whatsappText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-1.5 rounded-xl border border-[#D3E6DB] bg-[#E6F1EA] px-2 py-3 text-sm font-medium text-[#0B5440]"
              >
                <MessageCircle aria-hidden className="size-5" />
                WhatsApp
              </a>
              <a
                href={contact.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-1.5 rounded-xl border bg-surface px-2 py-3 text-sm font-medium"
              >
                <CalendarClock aria-hidden className="size-5 text-accent-text" />
                Book a call
              </a>
              <a
                href={`mailto:${contact.email}`}
                className="flex flex-col items-center gap-1.5 rounded-xl border bg-surface px-2 py-3 text-sm font-medium"
              >
                <Mail aria-hidden className="size-5 text-accent-text" />
                Email
              </a>
            </div>
          </div>

          {/* useSearchParams (prefill) needs a Suspense boundary to keep the page static */}
          <Suspense fallback={<div className="min-h-[56rem] rounded-lg border bg-surface" />}>
            <ContactForm />
          </Suspense>
        </div>

        <aside className="space-y-10 lg:col-span-4">
          <div>
            <h2 className="eyebrow mb-4">Prefer to talk directly?</h2>
            <ul className="space-y-3">
              <li>
                <a
                  href={`${contact.whatsappUrl}?text=${whatsappText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3.5 rounded-xl border border-[#D3E6DB] bg-[#E6F1EA] px-4 py-3.5 text-[#0B5440] transition-colors hover:border-[#0F6B52]/40 hover:bg-[#D3E6DB]"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-white/70">
                    <MessageCircle aria-hidden className="size-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2 font-medium">
                      Chat on WhatsApp
                      <span className="rounded-full bg-[#0F6B52] px-2 py-0.5 text-[0.6875rem] font-semibold text-white">
                        Fastest reply
                      </span>
                    </span>
                    <span className="text-sm opacity-80">{contact.whatsappDisplay}</span>
                  </span>
                  <ArrowUpRight
                    aria-hidden
                    className="size-4 shrink-0 opacity-50 transition-[opacity,transform] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                  />
                </a>
              </li>
              <li>
                <a
                  href={contact.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3.5 rounded-xl border bg-surface px-4 py-3.5 transition-colors hover:border-[var(--signal)]/40 hover:bg-sunken"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-signal-soft">
                    <CalendarClock aria-hidden className="size-5 text-accent-text" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-medium">Book a 30-min call</span>
                    <span className="text-sm text-muted-foreground">
                      Pick a time that suits you
                    </span>
                  </span>
                  <ArrowUpRight
                    aria-hidden
                    className="size-4 shrink-0 text-muted-foreground opacity-50 transition-[opacity,transform] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                  />
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="group flex items-center gap-3.5 rounded-xl border bg-surface px-4 py-3.5 transition-colors hover:border-[var(--signal)]/40 hover:bg-sunken"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-signal-soft">
                    <Mail aria-hidden className="size-5 text-accent-text" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-medium">Email us</span>
                    <span className="text-sm text-muted-foreground">{contact.email}</span>
                  </span>
                  <ArrowUpRight
                    aria-hidden
                    className="size-4 shrink-0 text-muted-foreground opacity-50 transition-[opacity,transform] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                  />
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="eyebrow mb-4">What happens next</h2>
            <ol className="border-t">
              {nextSteps.map((s, i) => (
                <li key={s.title} className="flex gap-4 border-b py-4">
                  <span className="font-mono text-sm text-accent-text">0{i + 1}</span>
                  <span>
                    <span className="block font-medium">{s.title}</span>
                    <span className="text-[0.9375rem] text-muted-foreground">{s.detail}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <div className="text-[0.9375rem] text-muted-foreground">
            <p className="font-medium text-foreground">{address.display}</p>
            <p className="mt-1">Mon–Fri, 10:00–19:00 IST · Overlap hours for US, UK, EU & AU</p>
          </div>
        </aside>
      </section>

      {/* Project planner: sits directly below the contact form */}
      <PlannerWindow className="border-t border-[#E7E2D4] pt-14 pb-20 md:pt-20 md:pb-28" />
    </>
  )
}
