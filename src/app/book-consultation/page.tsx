import { ArrowRight, Check, Compass, Layers, Target } from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"

import { CalendlyEmbed } from "@/components/booking/calendly-embed"
import { CtaPanel } from "@/components/sections/cta-panel"
import { FaqList } from "@/components/sections/faq"
import { PageHero } from "@/components/sections/page-hero"
import { SectionHeader } from "@/components/sections/section-header"
import { JsonLd } from "@/components/seo/json-ld"
import { buttonVariants } from "@/components/ui/button"
import { faqSchema, pageMetadata } from "@/lib/seo"

export const metadata: Metadata = pageMetadata({
  title: "Book Your Free Consultation",
  description:
    "Schedule a free consultation with InDemand Labs to discuss your business challenges, AI automation opportunities, custom software, and clear next steps.",
  path: "/book-consultation",
})

const heroBenefits = [
  "Understand Your Requirements",
  "Explore the Right Solutions",
  "Discuss the Next Steps",
] as const

const consultationBenefits = [
  {
    icon: Compass,
    title: "Business Discovery",
    description: "Understand your business goals, challenges and operational requirements.",
  },
  {
    icon: Layers,
    title: "Solution Planning",
    description: "Explore suitable AI, software development and digital growth opportunities.",
  },
  {
    icon: Target,
    title: "Clear Next Steps",
    description: "Discuss the possible approach, project scope and next steps.",
  },
] as const

const nextSteps = [
  {
    title: "You submit your booking request.",
    detail: "Choose a convenient time slot or share a brief overview of what you want to achieve.",
  },
  {
    title: "We connect and understand your requirements.",
    detail: "We listen to your current workflows, operational bottlenecks, and business goals.",
  },
  {
    title: "We discuss potential solutions.",
    detail:
      "Explore practical AI automation, web, mobile, or digital growth options suited to your stage.",
  },
  {
    title: "We outline the next steps.",
    detail: "Leave with clarity on suggested architecture, phased scope, and how to move forward.",
  },
] as const

const consultationFaqs = [
  {
    q: "Is the consultation free?",
    a: "Yes. Your initial discovery consultation is completely free with no obligation.",
  },
  {
    q: "How long does the consultation take?",
    a: "Consultations typically run 30 minutes, giving enough time to understand your context and discuss practical next steps.",
  },
  {
    q: "Can I discuss an existing project?",
    a: "Yes. Whether you are starting from scratch, modernizing an existing website or app, or optimizing an ongoing system, we can review it together.",
  },
  {
    q: "Can I discuss AI automation opportunities?",
    a: "Yes. We frequently map out custom AI agents, WhatsApp/email workflows, document processing, and CRM integrations during discovery calls.",
  },
  {
    q: "Do you work with international clients?",
    a: "Yes. We partner remotely with organizations across the United States, United Kingdom, Canada, and India.",
  },
  {
    q: "What happens after the consultation?",
    a: "If there is a good fit, we follow up with a structured summary of recommended scope, technical approach, and proposed next steps.",
  },
]

export default function BookConsultationPage() {
  return (
    <>
      {/* Hero */}
      <PageHero
        crumbs={[{ name: "Book a Consultation", path: "/book-consultation" }]}
        eyebrow="LET'S TALK ABOUT YOUR IDEAS"
        title={
          <>
            Book Your <em className="font-normal">Free Consultation</em>
          </>
        }
        intro="Have a business challenge, an idea or a digital transformation goal? Let's discuss how AI, automation and modern technology can help your business move forward."
      >
        <div className="flex w-full flex-col items-center gap-6">
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-medium text-[#0A2620]">
            {heroBenefits.map((b) => (
              <li key={b} className="inline-flex items-center gap-2">
                <Check aria-hidden className="size-4 text-[#0F6B52]" strokeWidth={2.5} />
                {b}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap justify-center gap-3">
            <a href="#schedule" className={buttonVariants({ size: "lg" })}>
              Schedule Your Consultation <ArrowRight aria-hidden />
            </a>
            <Link
              href="/contact?intent=project"
              className={buttonVariants({ variant: "outline", size: "lg" })}
            >
              Send Project Details
            </Link>
          </div>
        </div>
      </PageHero>

      {/* Consultation Benefits */}
      <section
        aria-labelledby="benefits-title"
        className="border-y border-[#E7E2D4] bg-[#F3EFE4] py-16 md:py-22"
      >
        <div className="container-page">
          <SectionHeader
            id="benefits-title"
            eyebrow="Consultation Benefits"
            title="Focused, practical conversations — zero sales pressure."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {consultationBenefits.map((item) => {
              const Icon = item.icon
              return (
                <article
                  key={item.title}
                  className="rounded-2xl border border-[#E7E2D4] bg-white p-6"
                >
                  <span className="grid size-10 place-items-center rounded-xl border border-[#D3E6DB] bg-[#E6F1EA] text-[#0F6B52]">
                    <Icon aria-hidden className="size-5" />
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-[#0A2620]">{item.title}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-[#4F5D57]">
                    {item.description}
                  </p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* Calendly Integration Section */}
      <section
        id="schedule"
        aria-labelledby="schedule-title"
        className="scroll-mt-24 bg-[#FAF8F2] py-16 md:py-24"
      >
        <div className="container-page">
          <SectionHeader
            id="schedule-title"
            eyebrow="Schedule"
            title="Choose a Time That Works for You"
            intro="Select a suitable date and time to connect with our team."
          />
          <div className="mt-10">
            <CalendlyEmbed />
          </div>
        </div>
      </section>

      {/* What Happens Next */}
      <section
        aria-labelledby="next-steps-title"
        className="border-t border-[#E7E2D4] bg-[#F3EFE4] py-16 md:py-24"
      >
        <div className="container-page">
          <SectionHeader
            id="next-steps-title"
            eyebrow="What Happens Next"
            title="A clear four-step path from booking to action."
          />
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {nextSteps.map((step, i) => (
              <li
                key={step.title}
                className="flex flex-col rounded-2xl border border-[#E7E2D4] bg-white p-6"
              >
                <span className="inline-flex size-8 items-center justify-center rounded-full bg-[#0F6B52] font-mono text-xs font-bold text-white">
                  {i + 1}
                </span>
                <h3 className="mt-4 text-base font-bold text-[#0A2620]">{step.title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-[#4F5D57]">
                  {step.detail}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="consultation-faq-title" className="bg-[#FAF8F2] py-16 md:py-24">
        <div className="container-page grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow mb-4">FAQ</p>
            <h2
              id="consultation-faq-title"
              className="text-[1.875rem] leading-[1.1] font-bold text-[#0A2620] md:text-[2.25rem] lg:text-[2.625rem]"
            >
              Consultation questions
            </h2>
          </div>
          <FaqList items={consultationFaqs} className="lg:col-span-8" />
        </div>
      </section>

      {/* Final CTA */}
      <CtaPanel
        title={
          <>
            Let&apos;s Turn Your Ideas Into <em className="font-normal">Action</em>
          </>
        }
        text="Ready to explore AI automation, custom software, or digital growth? Reserve your free discovery session."
        primary={{ label: "Book Your Free Consultation", href: "#schedule" }}
        secondary={{ label: "Discuss Your Project", href: "/contact?intent=project" }}
      />

      <JsonLd data={faqSchema(consultationFaqs)} />
    </>
  )
}
