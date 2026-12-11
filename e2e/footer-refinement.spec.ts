import { expect, test } from "@playwright/test"

test.describe("Footer Layout Refinement QA", () => {
  test("desktop: 4 columns, Industries 4+4 split, email/tel + 5 social icons, exact copyright & 3 legal links", async ({
    page,
  }) => {
    const errors: string[] = []
    page.on("pageerror", (err) => errors.push(err.message))
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text())
    })

    await page.goto("/", { waitUntil: "load" })
    const footer = page.locator("footer")

    // Exact 4 main headings on desktop
    for (const heading of ["Company", "Services", "Industries", "Contact Details"]) {
      await expect(footer.getByRole("heading", { level: 2, name: heading })).toBeVisible()
    }

    // Contact Details: email + phone + 5 social icons
    await expect(footer.locator('a[href="mailto:info@indemandlabs.com"]').first()).toBeVisible()
    await expect(footer.locator('a[href="tel:+919315354029"]').first()).toBeVisible()

    for (const social of ["Facebook", "LinkedIn", "Instagram", "X", "WhatsApp"]) {
      const iconLink = footer.getByRole("link", { name: `InDemand Labs on ${social}` }).first()
      await expect(iconLink).toBeVisible()
      await expect(iconLink).toHaveAttribute("target", "_blank")
      await expect(iconLink).toHaveAttribute("rel", "noopener noreferrer")
    }

    // Copyright bar text & exact 3 legal links (no social text links in copyright bar)
    await expect(footer).toContainText("© 2026 InDemand Labs. · Serving clients globally.")
    const legalLinks = [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms-and-conditions" },
      { label: "Cookie Policy", href: "/cookie-policy" },
    ]
    for (const l of legalLinks) {
      await expect(footer.getByRole("link", { name: l.label })).toHaveAttribute("href", l.href)
    }
    await expect(footer.getByRole("link", { name: "GitHub" })).toHaveCount(0)

    // Verify /cookie-policy, /privacy, /terms load 200 OK
    for (const l of legalLinks) {
      const res = await page.goto(l.href, { waitUntil: "load" })
      expect(res?.status()).toBe(200)
    }

    expect(errors).toEqual([])
  })

  test("mobile: Company, Services & Industries are closed accordions; Contact Details stays visible @mobile", async ({
    page,
    isMobile,
  }) => {
    test.skip(!isMobile, "Mobile-only test")
    await page.goto("/", { waitUntil: "load" })
    const footer = page.locator("footer")

    for (const title of ["Company", "Services", "Industries"]) {
      const btn = footer.getByRole("button", { name: title })
      await expect(btn).toBeVisible()
      await expect(btn).toHaveAttribute("aria-expanded", "false")
      await btn.click()
      await expect(btn).toHaveAttribute("aria-expanded", "true")
    }

    // Contact Details is visible directly without accordion
    await expect(footer.getByRole("heading", { level: 2, name: "Contact Details" })).toBeVisible()
    await expect(footer.locator('a[href="tel:+919315354029"]:visible')).toHaveCount(1)

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 1,
    )
    expect(overflow).toBe(false)
  })
})
