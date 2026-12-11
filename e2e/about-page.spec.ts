import { expect, test } from "@playwright/test"

const SERVICE_PATHS = [
  "/services/ai-automation",
  "/services/websites",
  "/services/mobile-apps",
  "/services/digital-marketing",
]

const INDUSTRY_PATHS = [
  "/industries/healthcare",
  "/industries/education",
  "/industries/real-estate",
  "/industries/fintech",
  "/industries/hospitality",
  "/industries/logistics",
  "/industries/retail-d2c",
  "/industries/legal-services",
]

test.describe("About Us Page & Global Presence QA", () => {
  test("desktop: /about loads directly and via navigation, all links/CTAs/FAQs work with 0 console errors", async ({
    page,
  }) => {
    const errors: string[] = []
    page.on("pageerror", (err) => errors.push(err.message))
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text())
    })

    // Navigate from homepage via Company -> About Us
    await page.goto("/", { waitUntil: "load" })
    // Let the page settle before hovering, as a real visitor would (very early hovers can miss the pointer-leave)
    await page.waitForLoadState("networkidle")
    await page.getByRole("button", { name: "Company" }).hover()
    const menu = page.locator("header").locator(".mega-menu")
    await expect(menu).toBeVisible()
    await menu.getByRole("link", { name: /About Us/i }).click()
    await page.waitForURL("**/about")

    // Also test direct reload
    const reloadRes = await page.reload({ waitUntil: "load" })
    expect(reloadRes?.status()).toBe(200)

    // Hero & SEO
    await expect(page.locator("h1")).toContainText(
      "Building Intelligent Solutions for a Smarter Future",
    )
    const canonical = await page.locator('link[rel="canonical"]').getAttribute("href")
    expect(canonical).toContain("/about")
    const metaDesc = await page.locator('meta[name="description"]').getAttribute("content")
    expect(metaDesc?.length ?? 0).toBeGreaterThan(40)

    // Hero & Final CTAs
    await expect(
      page
        .locator("main")
        .getByRole("link", { name: /Book a Consultation/i })
        .first(),
    ).toHaveAttribute("href", "/book-consultation")
    await expect(page.getByRole("link", { name: /Explore Our Services/i })).toHaveAttribute(
      "href",
      "/services",
    )
    await expect(page.getByRole("link", { name: /Discuss Your Project/i })).toHaveAttribute(
      "href",
      "/contact?intent=project",
    )

    // What We Do: 4 service links
    const whatWeDo = page.getByRole("region", {
      name: /Four integrated service divisions built around real outcomes/i,
    })
    const serviceHrefs = await whatWeDo
      .locator("a")
      .evaluateAll((els) => els.map((el) => el.getAttribute("href")))
    for (const sp of SERVICE_PATHS) {
      expect(serviceHrefs).toContain(sp)
    }

    // Industries We Empower: 8 industry links
    const indSection = page.getByRole("region", {
      name: /Domain-ready solutions across eight key sectors/i,
    })
    const indHrefs = await indSection
      .locator("a")
      .evaluateAll((els) => els.map((el) => el.getAttribute("href")))
    for (const ip of INDUSTRY_PATHS) {
      expect(indHrefs).toContain(ip)
    }

    // FAQ accordion interaction (<details>/<summary>)
    const firstFaq = page.locator("details", { hasText: "What is InDemandLabs?" })
    await firstFaq.locator("summary").click()
    await expect(firstFaq).toHaveAttribute("open", "")

    // Global Presence link resolves cleanly
    await page.getByRole("link", { name: /Explore Global Presence/i }).click()
    await page.waitForURL("**/global-presence")
    await expect(page.getByRole("heading", { level: 1, name: /four core markets/i })).toBeVisible()

    expect(errors).toEqual([])
  })

  test("mobile: /about and /global-presence render with zero horizontal overflow @mobile", async ({
    page,
    isMobile,
  }) => {
    test.skip(!isMobile, "Mobile-only test")
    for (const p of ["/about", "/global-presence"]) {
      await page.goto(p, { waitUntil: "load" })
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth + 1,
      )
      expect(overflow).toBe(false)
    }
  })
})
