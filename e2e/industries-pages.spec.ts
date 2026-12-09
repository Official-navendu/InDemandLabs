import { expect, test } from "@playwright/test"

const INDUSTRY_ROUTES = [
  {
    slug: "healthcare",
    path: "/industries/healthcare",
    name: "Healthcare",
    h1Text: "Transforming Healthcare Through Intelligent Technology",
  },
  {
    slug: "education",
    path: "/industries/education",
    name: "Education",
    h1Text: "Building Smarter Digital Learning Experiences",
  },
  {
    slug: "real-estate",
    path: "/industries/real-estate",
    name: "Real Estate",
    h1Text: "Smarter Real Estate Operations Through Technology",
  },
  {
    slug: "fintech",
    path: "/industries/fintech",
    name: "Fintech",
    h1Text: "Powering Financial Innovation with Intelligent Technology",
  },
  {
    slug: "hospitality",
    path: "/industries/hospitality",
    name: "Travel & Hospitality",
    h1Text: "Creating Smarter Travel & Hospitality Experiences",
  },
  {
    slug: "logistics",
    path: "/industries/logistics",
    name: "Logistics",
    h1Text: "Intelligent Technology for Connected Logistics Operations",
  },
  {
    slug: "retail-d2c",
    path: "/industries/retail-d2c",
    name: "Retail & D2C E-commerce",
    h1Text: "Building Connected Commerce Experiences for Modern Retail",
  },
  {
    slug: "legal-services",
    path: "/industries/legal-services",
    name: "Legal Services",
    h1Text: "Modernizing Legal Operations Through Intelligent Technology",
  },
] as const

const SERVICE_PATHS = [
  "/services/ai-automation",
  "/services/websites",
  "/services/mobile-apps",
  "/services/digital-marketing",
]

test.describe("Eight Flagship Industry Pages & Website-Wide Linking QA", () => {
  test("all 8 industry routes load directly, survive reload, have SEO metadata, CTAs, 4 related services & related industries", async ({
    page,
  }) => {
    test.setTimeout(90_000)
    const errors: string[] = []
    page.on("pageerror", (err) => errors.push(err.message))
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text())
    })

    const seenTitles = new Set<string>()

    for (const route of INDUSTRY_ROUTES) {
      const res = await page.goto(route.path, { waitUntil: "load" })
      expect(res?.status()).toBe(200)

      const reloadRes = await page.reload({ waitUntil: "load" })
      expect(reloadRes?.status()).toBe(200)

      // Unique title, canonical & description
      const title = await page.title()
      expect(seenTitles.has(title)).toBe(false)
      seenTitles.add(title)

      const canonical = await page.locator('link[rel="canonical"]').getAttribute("href")
      expect(canonical).toContain(route.path)

      const metaDesc = await page.locator('meta[name="description"]').getAttribute("content")
      expect(metaDesc?.length ?? 0).toBeGreaterThan(40)

      // H1 & Breadcrumb
      await expect(page.locator("h1")).toContainText(route.h1Text)
      const breadcrumb = page.getByRole("navigation", { name: "Breadcrumb" })
      await expect(breadcrumb).toContainText("Home")
      await expect(breadcrumb).toContainText("Industries")
      await expect(breadcrumb).toContainText(route.name)

      // Consultation & Project CTAs inside page main
      const main = page.locator("main")
      await expect(
        main.getByRole("link", { name: /Book a Consultation/i }).first(),
      ).toHaveAttribute("href", `/contact?industry=${route.slug}`)
      await expect(
        main.getByRole("link", { name: /Discuss Your Project/i }).first(),
      ).toHaveAttribute("href", `/contact?industry=${route.slug}&intent=project`)

      // Related Services: links to all 4 service pages
      const relatedServicesSection = page.getByRole("region", { name: /Related Services/i })
      const serviceLinks = relatedServicesSection.locator("a")
      await expect(serviceLinks).toHaveCount(4)
      const serviceHrefs = await serviceLinks.evaluateAll((els) =>
        els.map((el) => el.getAttribute("href")),
      )
      for (const sp of SERVICE_PATHS) {
        expect(serviceHrefs).toContain(sp)
      }

      // Related Industries: never links to itself
      const relatedIndSection = page.getByRole("region", { name: /Related Industries/i })
      const indHrefs = await relatedIndSection.locator("a").evaluateAll((els) =>
        els.map((el) => el.getAttribute("href")),
      )
      expect(indHrefs.length).toBeGreaterThanOrEqual(2)
      expect(indHrefs).not.toContain(route.path)

      // Interactive Business Function tabs work on click
      const tablist = main.getByRole("tablist").first()
      const tabs = tablist.getByRole("tab")
      if ((await tabs.count()) > 1) {
        await tabs.nth(1).click()
        await expect(tabs.nth(1)).toHaveAttribute("aria-selected", "true")
      }
    }

    expect(errors).toEqual([])
  })

  test("homepage header mega-menu, homepage IndustriesGrid cards, and footer link to all 8 industries", async ({
    page,
  }) => {
    await page.goto("/", { waitUntil: "load" })

    // Header Industries mega-menu
    await page.getByRole("button", { name: "Industries" }).hover()
    const menu = page.locator("header").getByRole("menu")
    await expect(menu).toBeVisible()
    for (const route of INDUSTRY_ROUTES) {
      const pattern = new RegExp(route.name.replace("E-commerce", "e-?commerce"), "i")
      const link = menu.getByRole("menuitem", { name: pattern }).first()
      await expect(link).toHaveAttribute("href", route.path)
    }
    await page.mouse.move(10, 500)

    // Homepage IndustriesGrid cards
    const homeIndustries = page.getByRole("region", { name: /Domain-ready engineering/i })
    for (const route of INDUSTRY_ROUTES) {
      await expect(
        homeIndustries.getByRole("link", {
          name: new RegExp(`Explore ${route.name} industry solutions`, "i"),
        }),
      ).toHaveAttribute("href", route.path)
    }

    // Footer Industries column
    const footer = page.locator("footer")
    for (const route of INDUSTRY_ROUTES) {
      await expect(footer.getByRole("link", { name: route.name })).toHaveAttribute("href", route.path)
    }
  })

  test("mobile: all 8 industry pages render with zero horizontal overflow @mobile", async ({
    page,
    isMobile,
  }) => {
    test.setTimeout(60_000)
    test.skip(!isMobile, "Mobile-only test")
    for (const route of INDUSTRY_ROUTES) {
      await page.goto(route.path, { waitUntil: "load" })
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth + 1,
      )
      expect(overflow).toBe(false)
    }
  })
})
