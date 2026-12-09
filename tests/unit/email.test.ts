import { describe, expect, it } from "vitest"

import { renderAutoReply, renderLeadEmail, safeFirstName } from "@/lib/email"

describe("lead email", () => {
  const { html, text } = renderLeadEmail({
    name: `Eve <img src=x onerror=alert(1)>`,
    email: "eve@example.com",
    company: "",
    phone: "",
    service: "websites",
    currency: "USD",
    budget: "usd-5-15k",
    timeline: "asap",
    message: `Hello <script>alert("x")</script> & bye`,
    consent: true,
    plannerProject: "saas-mvp",
    plannerScope: "lean",
  })

  it("escapes visitor input in the HTML version", () => {
    expect(html).not.toContain("<script>")
    expect(html).not.toContain("<img")
    expect(html).toContain("&lt;script&gt;")
    expect(html).toContain("&amp; bye")
  })

  it("includes readable labels and planner context", () => {
    expect(text).toContain("Service: Websites")
    expect(text).toContain("Budget: $5k – $15k")
    expect(text).toContain("From planner: SaaS product / MVP · Lean")
  })
})

describe("auto-reply email", () => {
  it("greets by first name only when it looks like a name", () => {
    expect(safeFirstName("Priya Sharma")).toBe("Priya")
    expect(safeFirstName("José")).toBe("José")
    expect(safeFirstName("Buy cheap pills at spam.example")).toBe("Buy")
    expect(safeFirstName("http://spam.example")).toBeNull()
    expect(safeFirstName("<b>Eve</b>")).toBeNull()
  })

  it("never repeats the visitor's message or raw name", () => {
    const { html, text } = renderAutoReply({
      name: `<img src=x onerror=alert(1)> visit spam.example`,
      service: "websites",
    })
    expect(html).not.toContain("<img")
    expect(text).not.toContain("spam.example")
    expect(text).toContain("Hi there,")
    expect(text).toContain("enquiry about Websites")
  })
})
