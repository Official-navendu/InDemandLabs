import {
  Building2,
  GraduationCap,
  HeartPulse,
  Landmark,
  Plane,
  Scale,
  ShoppingBag,
  Truck,
} from "lucide-react"

import { ProductMockup } from "@/components/work/product-mockup"
import type { IndustrySlug } from "@/data/industries"
import { cn } from "@/lib/utils"

export const industryIcons: Record<IndustrySlug, typeof HeartPulse> = {
  healthcare: HeartPulse,
  education: GraduationCap,
  "real-estate": Building2,
  fintech: Landmark,
  hospitality: Plane,
  logistics: Truck,
  "retail-d2c": ShoppingBag,
  "legal-services": Scale,
}

function PreviewCard({
  chromeLabel,
  badge,
  title,
  rows,
  footer,
}: {
  chromeLabel: string
  badge: string
  title: string
  rows: readonly [string, string][]
  footer: string
}) {
  return (
    <div className="relative mx-auto w-full max-w-md overflow-hidden rounded-xl border border-[#E7E2D4] bg-[#FAF8F2] text-[#0A2620] shadow-2xl">
      <div className="flex items-center justify-between border-b border-[#E7E2D4] bg-[#F3EFE4] px-3.5 py-2">
        <div className="flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-[#D6CFBB]" />
          <span className="size-2 rounded-full bg-[#D6CFBB]" />
          <span className="size-2 rounded-full bg-[#D6CFBB]" />
          <span className="ml-2 font-mono text-[0.625rem] text-[#4F5D57]">{chromeLabel}</span>
        </div>
        <span className="rounded-full bg-[#E6F1EA] px-2 py-0.5 font-mono text-[0.5625rem] font-semibold text-[#0F6B52]">
          {badge}
        </span>
      </div>
      <div className="space-y-3 p-4">
        <p className="text-sm font-bold text-[#0A2620]">{title}</p>
        <div className="space-y-2">
          {rows.map(([k, v]) => (
            <div
              key={k}
              className="flex items-center justify-between rounded-lg border border-[#E7E2D4] bg-white px-3 py-2 text-xs"
            >
              <span className="text-[#4F5D57]">{k}</span>
              <span className="font-mono font-semibold text-[#0F6B52]">{v}</span>
            </div>
          ))}
        </div>
        <div className="rounded-lg bg-[#0A2620] px-3 py-2 font-mono text-[0.625rem] text-[#8FE0BF]">
          {footer}
        </div>
      </div>
    </div>
  )
}

/** Industry-specific hero visual illustration (decorative). */
export function IndustryVisual({ slug, className }: { slug: IndustrySlug; className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "theme-ink pointer-events-none relative isolate overflow-hidden rounded-2xl border border-[#1C4A3D] px-6 pt-8 pb-10 select-none sm:px-10 sm:pt-10 sm:pb-12",
        slug === "healthcare" && "pb-0 sm:pb-0",
        className,
      )}
    >
      <div className="bg-grid absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black,transparent_85%)] opacity-25" />
      <div className="absolute -right-24 -bottom-24 -z-10 size-72 rounded-full bg-[#0F6B52]/25 blur-3xl" />
      <div>
        {slug === "healthcare" && <ProductMockup variant="mobile" className="mx-auto max-w-md" />}
        {slug === "retail-d2c" && (
          <ProductMockup
            variant="storefront"
            url="store.yourbrand.com"
            className="mx-auto max-w-md overflow-hidden rounded-lg"
          />
        )}
        {slug === "logistics" && (
          <ProductMockup
            variant="dashboard"
            url="dispatch.fleetops.app"
            className="mx-auto max-w-md overflow-hidden rounded-lg"
          />
        )}
        {slug === "education" && (
          <PreviewCard
            chromeLabel="campus.portal · lms"
            badge="Concept Preview"
            title="Admissions & Learning Hub"
            rows={[
              ["Enquiry Triage", "Automated"],
              ["Course Modules", "LMS + Video"],
              ["Student Support", "AI Assistant"],
            ]}
            footer="enquiry → application → enrolled"
          />
        )}
        {slug === "real-estate" && (
          <PreviewCard
            chromeLabel="properties.crm"
            badge="Concept Preview"
            title="Property Discovery & Lead Routing"
            rows={[
              ["Buyer Qualification", "AI Agent"],
              ["Site Visit Slot", "Synced Calendar"],
              ["Listing Search", "Map + Filters"],
            ]}
            footer="enquiry → qualified → site visit booked"
          />
        )}
        {slug === "fintech" && (
          <PreviewCard
            chromeLabel="ops.fintech-portal"
            badge="Concept Preview"
            title="Onboarding & Loan Workflow"
            rows={[
              ["Document Intake", "Structured Parse"],
              ["KYC Integration", "Provider API"],
              ["Audit Trail", "Role-Scoped"],
            ]}
            footer="application → verification → decision"
          />
        )}
        {slug === "hospitality" && (
          <PreviewCard
            chromeLabel="stay.booking-engine"
            badge="Concept Preview"
            title="Direct Booking & AI Concierge"
            rows={[
              ["Room Availability", "Real-Time Sync"],
              ["Pre-Arrival Flow", "WhatsApp + Email"],
              ["Guest Requests", "24/7 Concierge"],
            ]}
            footer="search → direct booking → check-in"
          />
        )}
        {slug === "legal-services" && (
          <PreviewCard
            chromeLabel="counsel.matter-hub"
            badge="Concept Preview"
            title="Matter Intake & Document Vault"
            rows={[
              ["Client Intake", "Structured Triage"],
              ["Matter Documents", "Indexed & Scoped"],
              ["Client Portal", "Status & Uploads"],
            ]}
            footer="enquiry → conflict check → matter active"
          />
        )}
      </div>
    </div>
  )
}
