import { services } from "./services"

/** Options for the contact form. Edit labels here; values are stored in emails. */

export const serviceOptions = [
  ...services.map((s) => ({ value: s.slug as string, label: s.name as string })),
  { value: "not-sure", label: "Not sure yet" },
]

export const budgetOptions = {
  USD: [
    { value: "usd-lt-5k", label: "Under $5k" },
    { value: "usd-5-15k", label: "$5k – $15k" },
    { value: "usd-15-30k", label: "$15k – $30k" },
    { value: "usd-30-60k", label: "$30k – $60k" },
    { value: "usd-60k-plus", label: "$60k+" },
    { value: "not-sure", label: "Not sure yet" },
  ],
  INR: [
    { value: "inr-lt-4l", label: "Under ₹4 lakh" },
    { value: "inr-4-12l", label: "₹4L – ₹12L" },
    { value: "inr-12-25l", label: "₹12L – ₹25L" },
    { value: "inr-25-50l", label: "₹25L – ₹50L" },
    { value: "inr-50l-plus", label: "₹50L+" },
    { value: "not-sure", label: "Not sure yet" },
  ],
} as const

export const timelineOptions = [
  { value: "asap", label: "As soon as possible" },
  { value: "1-3-months", label: "In 1–3 months" },
  { value: "3-6-months", label: "In 3–6 months" },
  { value: "exploring", label: "Just exploring" },
]

export const labelFor = (list: readonly { value: string; label: string }[], value?: string) =>
  list.find((o) => o.value === value)?.label ?? value ?? "—"
