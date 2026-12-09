import { describe, expect, it } from "vitest"

import { contactSchema } from "@/lib/validations/contact"

const valid = {
  name: "Priya Sharma",
  email: "priya@example.com",
  service: "web-apps-saas",
  currency: "INR" as const,
  budget: "inr-12-25l",
  timeline: "1-3-months",
  message: "We need a multi-tenant SaaS MVP for clinics.",
  consent: true as const,
}

describe("contact form schema", () => {
  it("accepts a valid enquiry", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true)
  })

  it("rejects a budget from the other currency", () => {
    const r = contactSchema.safeParse({ ...valid, currency: "USD" })
    expect(r.success).toBe(false)
    expect(r.error?.issues[0]?.path).toEqual(["budget"])
  })

  it("requires consent, a real email and a meaningful message", () => {
    expect(contactSchema.safeParse({ ...valid, consent: false }).success).toBe(false)
    expect(contactSchema.safeParse({ ...valid, email: "not-an-email" }).success).toBe(false)
    expect(contactSchema.safeParse({ ...valid, message: "hi" }).success).toBe(false)
  })

  it("rejects unknown services and malformed phone numbers", () => {
    expect(contactSchema.safeParse({ ...valid, service: "crypto-mining" }).success).toBe(false)
    expect(contactSchema.safeParse({ ...valid, phone: "<script>" }).success).toBe(false)
  })

  it("lets the honeypot through (the server action decides)", () => {
    expect(contactSchema.safeParse({ ...valid, fax: "http://spam" }).success).toBe(true)
  })
})
