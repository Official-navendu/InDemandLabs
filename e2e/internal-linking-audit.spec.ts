import { expect, test, type Page } from "@playwright/test"

/** Names in the page's BreadcrumbList structured data (the trail is no longer shown visibly). */
async function breadcrumbNames(page: Page): Promise<string[]> {
  const blocks = await page.locator('script[type="application/ld+json"]').allTextContents()
  for (const text of blocks) {
    const data = JSON.parse(text)
    if (data["@type"] === "BreadcrumbList") {
      return data.itemListElement.map((item: { name: string }) => item.name)
    }
  }
  return []
}

const HEADER_SERVICES = [
  { label: "AI & Intelligent Automation", href: "/services/ai-automation" },
  { label: "Website Development", href: "/services/websites" },
  { label: "App Development", href: "/services/mobile-apps" },
  { label: "Digital Marketing & Growth", href: "/services/digital-marketing" },
]

const HEADER_INDUSTRIES = [
  { label: "Healthcare", href: "/industries/healthcare" },
  { label: "Education", href: "/industries/education" },
  { label: "Real Estate", href: "/industries/real-estate" },
  { label: "Fintech", href: "/industries/fintech" },
  { label: "Travel & Hospitality", href: "/industries/hospitality" },
  { label: "Logistics", href: "/industries/logistics" },
  { label: "Retail & D2C eCommerce", href: "/industries/retail-d2c" },
  { label: "Legal Services", href: "/industries/legal-services" },
]

const HEADER_COMPANY = [
  { label: "About Us", href: "/about" },
  { label: "Portfolio & Case Studies", href: "/work" },
  { label: "Global Presence", href: "/global-presence" },
  { label: "Insights & Blogs", href: "/blog" },
]

const REGIONS = [
  { name: "United States", href: "/contact?region=usa" },
  { name: "United Kingdom", href: "/contact?region=uk" },
  { name: "Canada", href: "/contact?region=canada" },
  { name: "India", href: "/contact?region=india" },
]

test.describe("Website-Wide Internal Linking & Navigation Audit", () => {
  test("header dropdowns, nested regions, footer columns, and consultation CTAs are connected", async ({
    page,
  }) => {
    const errors: string[] = []
    page.on("pageerror", (err) => errors.push(err.message))
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text())
    })

    await page.goto("/", { waitUntil: "load" })

    // Header Contact Us & Book a Consultation
    const header = page.locator("header")
    await expect(header.getByRole("link", { name: "Contact Us" })).toHaveAttribute(
      "href",
      "/contact",
    )
    await expect(header.getByRole("link", { name: "Book a Consultation" })).toHaveAttribute(
      "href",
      "/book-consultation",
    )

    // Services dropdown
    // Let the page settle before hovering, as a real visitor would (very early hovers can miss the pointer-leave)
    await page.waitForLoadState("networkidle")
    await header.getByRole("button", { name: "Services" }).hover()
    let menu = header.locator(".mega-menu")
    await expect(menu).toBeVisible()
    for (const item of HEADER_SERVICES) {
      await expect(
        menu.getByRole("link", { name: new RegExp(item.label, "i") }).first(),
      ).toHaveAttribute("href", item.href)
    }

    // Industries dropdown
    await header.getByRole("button", { name: "Industries" }).hover()
    menu = header.locator(".mega-menu")
    await expect(menu).toBeVisible()
    for (const item of HEADER_INDUSTRIES) {
      await expect(
        menu.getByRole("link", { name: new RegExp(item.label, "i") }).first(),
      ).toHaveAttribute("href", item.href)
    }

    // Company dropdown + nested region links
    await header.getByRole("button", { name: "Company" }).hover()
    menu = header.locator(".mega-menu")
    await expect(menu).toBeVisible()
    for (const item of HEADER_COMPANY) {
      await expect(
        menu.getByRole("link", { name: new RegExp(item.label, "i") }).first(),
      ).toHaveAttribute("href", item.href)
    }
    for (const reg of REGIONS) {
      await expect(menu.locator(`a[href="${reg.href}"]`)).toHaveCount(1)
    }
    await page.mouse.move(10, 500, { steps: 10 })

    // Footer links
    const footer = page.locator("footer")
    for (const item of HEADER_SERVICES) {
      await expect(footer.getByRole("link", { name: item.label })).toHaveAttribute(
        "href",
        item.href,
      )
    }
    for (const item of HEADER_INDUSTRIES) {
      await expect(
        footer.getByRole("link", {
          name: new RegExp(item.label.replace("eCommerce", "E-commerce"), "i"),
        }),
      ).toHaveAttribute("href", item.href)
    }
    for (const c of [
      { label: "About Us", href: "/about" },
      { label: "Our Work", href: "/work" },
      { label: "Global Presence", href: "/global-presence" },
      { label: "Insights & Blogs", href: "/blog" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms-and-conditions" },
      { label: "Cookie Policy", href: "/cookie-policy" },
    ]) {
      await expect(footer.getByRole("link", { name: c.label })).toHaveAttribute("href", c.href)
    }

    expect(errors).toEqual([])
  })

  test("global-presence preserves ?region= query params; /work, /blog, and /blog/[slug] cross-link cleanly with zero # hrefs", async ({
    page,
  }) => {
    const errors: string[] = []
    page.on("pageerror", (err) => errors.push(err.message))
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text())
    })

    // Global Presence region links preserve query params on navigation
    await page.goto("/global-presence", { waitUntil: "load" })
    for (const reg of REGIONS) {
      await expect(page.locator(`a[href="${reg.href}"]`).first()).toBeVisible()
    }
    await page.locator('a[href="/contact?region=usa"]').first().click()
    await page.waitForURL("**/contact?region=usa")
    expect(page.url()).toContain("region=usa")

    // Core hub pages load 200, have breadcrumbs, cross-links, and 0 href="#"
    for (const path of ["/work", "/blog", "/blog/saas-mvp-cost", "/about", "/global-presence"]) {
      const res = await page.goto(path, { waitUntil: "load" })
      expect(res?.status()).toBe(200)

      expect((await breadcrumbNames(page))[0]).toBe("Home")
      const hashLinks = await page.locator('a[href="#"]').count()
      expect(hashLinks).toBe(0)

      // Services & Industries cross-links present
      await expect(page.locator('a[href="/services/ai-automation"]').first()).toBeAttached()
      await expect(page.locator('a[href="/industries/healthcare"]').first()).toBeAttached()
    }

    expect(errors).toEqual([])
  })
})
