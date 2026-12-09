/**
 * Trust signals: client logos, testimonials and headline stats.
 *
 * ⚠️ Items marked `sample: true` are PLACEHOLDERS. They render locally and on preview
 * deployments with a visible "Sample" tag, and are automatically HIDDEN on the
 * production site (see `showSampleContent` in src/lib/samples.ts). Replace them with
 * real, client-approved content and set `sample: false`.
 */

export type ClientLogo = {
  name: string
  style: "serif" | "sans" | "mono" | "wide"
  sample?: boolean
}

/** Fictional brand names, rendered typographically (no real company logos). */
export const clientLogos: ClientLogo[] = [
  { name: "Meridian Freight", style: "wide", sample: true },
  { name: "Halcyon Health", style: "serif", sample: true },
  { name: "kestrel.", style: "sans", sample: true },
  { name: "ORBIT/PAY", style: "mono", sample: true },
  { name: "Fieldstone Realty", style: "serif", sample: true },
  { name: "Lumen Learning Co", style: "sans", sample: true },
  { name: "SAMPLE APPAREL", style: "wide", sample: true },
  { name: "Tidewater Hotels", style: "serif", sample: true },
]

export type Testimonial = {
  quote: string
  name: string
  role: string
  company: string
  /** Optional link to the related case study slug */
  caseStudy?: string
  sample?: boolean
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "They shipped a working load board in the second week and we were quoting from it by week six. It felt like having a senior in-house team, without the hiring.",
    name: "Sample Name",
    role: "Founder & CEO",
    company: "Sample Logistics Co.",
    caseStudy: "freight-ops-saas",
    sample: true,
  },
  {
    quote:
      "The research up front changed what we built. Rescheduling, not reminders, was the real problem — and no-shows nearly halved.",
    name: "Sample Name",
    role: "Head of Operations",
    company: "Sample Health Network",
    caseStudy: "clinic-patient-app",
    sample: true,
  },
  {
    quote:
      "Fixed quote, weekly demos, zero surprises. Our store went from five seconds to under one on mobile.",
    name: "Sample Name",
    role: "Co-founder",
    company: "Sample Apparel Brand",
    caseStudy: "d2c-headless-store",
    sample: true,
  },
]

/**
 * Headline commitments shown in the stats band. These are promises, not claims about
 * past results — TODO: confirm each one is something you'll reliably deliver.
 */
export const commitments = [
  { value: "< 24h", label: "Reply to every enquiry, by a senior person" },
  { value: "72h", label: "From discovery call to a fixed quote" },
  { value: "10 days", label: "To your first working demo" },
  { value: "100%", label: "Code, design and IP ownership — yours" },
]
