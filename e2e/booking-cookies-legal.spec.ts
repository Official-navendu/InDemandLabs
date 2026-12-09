import { expect, test } from "@playwright/test"

test.describe("Book Consultation, Cookie Consent & Legal Pages QA", () => {
  test("desktop: /book-consultation + Header CTA + Calendly placeholder + /privacy, /terms, /cookie-policy", async ({
    page,
  }) => {
    const errors: string[] = []
    page.on("pageerror", (err) => errors.push(err.message))
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text())
    })

    // Header CTA opens /book-consultation
    await page.goto("/", { waitUntil: "load" })
    await page.locator("header").getByRole("link", { name: "Book a Consultation" }).click()
    await page.waitForURL("**/book-consultation")
    await expect(
      page.getByRole("heading", { level: 1, name: /Book Your Free Consultation/i }),
    ).toBeVisible()

    // Direct reload works + Calendly placeholder renders
    const reloadRes = await page.reload({ waitUntil: "load" })
    expect(reloadRes?.status()).toBe(200)
    await expect(page.locator("[data-calendly-placeholder]")).toBeVisible()
    await expect(page.getByText("Business Discovery")).toBeVisible()
    await expect(page.getByText("Solution Planning")).toBeVisible()
    await expect(page.getByText("Clear Next Steps")).toBeVisible()

    // Legal pages load 200 OK
    for (const legal of [
      { path: "/privacy", h1: "Privacy Policy" },
      { path: "/terms", h1: "Terms & Conditions" },
      { path: "/cookie-policy", h1: "Cookie Policy" },
    ]) {
      const res = await page.goto(legal.path, { waitUntil: "load" })
      expect(res?.status()).toBe(200)
      await expect(page.getByRole("heading", { level: 1, name: legal.h1 })).toBeVisible()
    }

    // Manage Cookie Preferences button on /cookie-policy opens modal
    await page.getByRole("button", { name: "Manage Cookie Preferences" }).first().click()
    await expect(page.getByRole("dialog", { name: "Cookie Preferences" })).toBeVisible()

    expect(errors).toEqual([])
  })

  test("cookie consent lifecycle: first-visit popup, Accept All, Reject All, Customize persistence, Footer Cookie Settings", async ({
    page,
  }) => {
    await page.goto("/", { waitUntil: "load" })

    // 1. Popup appears for new visitor
    const banner = page.getByRole("complementary", { name: "Cookie consent" })
    await expect(banner).toBeVisible()
    await expect(banner).toContainText("Your Privacy Matters")

    // 2. Customize opens preference modal, toggles Analytics on, saves & persists across reload
    await banner.getByRole("button", { name: "Customize" }).click()
    const dialog = page.getByRole("dialog", { name: "Cookie Preferences" })
    await expect(dialog).toBeVisible()

    // Necessary is disabled & checked
    const necessarySwitch = dialog.getByRole("switch", { name: /Strictly Necessary/i })
    await expect(necessarySwitch).toBeDisabled()
    await expect(necessarySwitch).toHaveAttribute("aria-checked", "true")

    // Toggle Analytics on, save
    await dialog.getByRole("switch", { name: "Analytics Cookies" }).click()
    await dialog.getByRole("button", { name: "Save My Preferences" }).click()
    await expect(dialog).toBeHidden()
    await expect(banner).toBeHidden()

    const savedCustom = await page.evaluate(() =>
      JSON.parse(window.localStorage.getItem("idl-cookie-consent-v2") || "null"),
    )
    expect(savedCustom).toMatchObject({
      version: 1,
      necessary: true,
      analytics: true,
      marketing: false,
      functional: false,
    })

    // Persists after reload (popup stays hidden)
    await page.reload({ waitUntil: "load" })
    await expect(banner).toBeHidden()

    // 3. Footer Cookie Settings reopens preferences modal
    await page.locator("footer").getByRole("button", { name: "Cookie Settings" }).click()
    await expect(dialog).toBeVisible()

    // Reject Optional Cookies disables all optional categories
    await dialog.getByRole("button", { name: "Reject Optional Cookies" }).click()
    await page.waitForLoadState("load")
    const savedRejected = await page.evaluate(() =>
      JSON.parse(window.localStorage.getItem("idl-cookie-consent-v2") || "null"),
    )
    expect(savedRejected).toMatchObject({
      version: 1,
      necessary: true,
      analytics: false,
      marketing: false,
      functional: false,
    })

    // 4. Reopen via Footer Cookie Settings and Accept All
    await page.locator("footer").getByRole("button", { name: "Cookie Settings" }).click()
    await dialog.getByRole("button", { name: "Accept All" }).click()
    const savedAll = await page.evaluate(() =>
      JSON.parse(window.localStorage.getItem("idl-cookie-consent-v2") || "null"),
    )
    expect(savedAll).toMatchObject({
      version: 1,
      necessary: true,
      analytics: true,
      marketing: true,
      functional: true,
    })
  })

  test("mobile: /book-consultation, /privacy, /terms, /cookie-policy render cleanly with 0 horizontal overflow @mobile", async ({
    page,
    isMobile,
  }) => {
    test.skip(!isMobile, "Mobile-only test")
    for (const p of ["/book-consultation", "/privacy", "/terms", "/cookie-policy"]) {
      await page.goto(p, { waitUntil: "load" })
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth + 1,
      )
      expect(overflow).toBe(false)
    }
  })
})
