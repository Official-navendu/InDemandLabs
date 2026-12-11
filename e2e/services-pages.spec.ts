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

const ROUTES = [
  {
    slug: "ai-automation",
    path: "/services/ai-automation",
    name: "AI & Intelligent Automation",
    h1Text: "Transform Your Business with AI-Powered Intelligence",
  },
  {
    slug: "websites",
    path: "/services/websites",
    name: "Website Development",
    h1Text: "Digital Experiences Designed to Move Businesses Forward",
  },
  {
    slug: "mobile-apps",
    path: "/services/mobile-apps",
    name: "App Development",
    h1Text: "Building Mobile Experiences That Connect People and Business",
  },
  {
    slug: "digital-marketing",
    path: "/services/digital-marketing",
    name: "Digital Marketing & Growth",
    h1Text: "Build Visibility. Attract the Right Audience. Drive Sustainable Growth.",
  },
] as const

test.describe("Four Flagship Service Pages & Internal Linking QA", () => {
  test("all 4 service routes load directly, survive reload, have SEO metadata, CTAs, and 3 non-self related links", async ({
    page,
  }) => {
    test.setTimeout(60_000)
    const errors: string[] = []
    page.on("pageerror", (err) => errors.push(err.message))
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text())
    })

    for (const route of ROUTES) {
      const res = await page.goto(route.path, { waitUntil: "load" })
      expect(res?.status()).toBe(200)

      // Reload directly to confirm direct URL access works after refresh
      const reloadRes = await page.reload({ waitUntil: "load" })
      expect(reloadRes?.status()).toBe(200)

      // H1 & Breadcrumb
      const h1 = page.locator("h1")
      await expect(h1).toContainText(route.h1Text)
      expect(await breadcrumbNames(page)).toContain(route.name)

      // SEO canonical & description
      const canonical = await page.locator('link[rel="canonical"]').getAttribute("href")
      expect(canonical).toContain(route.path)
      const metaDesc = await page.locator('meta[name="description"]').getAttribute("content")
      expect(metaDesc?.length ?? 0).toBeGreaterThan(40)

      // Consultation & Project CTAs inside page main
      const main = page.locator("main")
      await expect(
        main.getByRole("link", { name: /Book a Consultation/i }).first(),
      ).toHaveAttribute("href", `/contact?service=${route.slug}`)
      await expect(
        main.getByRole("link", { name: /Discuss Your Project/i }).first(),
      ).toHaveAttribute("href", `/contact?service=${route.slug}&intent=project`)

      // Related services: links to the other 3, never itself
      const relatedSection = page.getByRole("region", { name: /Related Services/i })
      const relatedLinks = relatedSection.locator("a")
      await expect(relatedLinks).toHaveCount(3)
      const relatedHrefs = await relatedLinks.evaluateAll((els) =>
        els.map((el) => el.getAttribute("href")),
      )
      expect(relatedHrefs).not.toContain(route.path)
      for (const other of ROUTES.filter((r) => r.slug !== route.slug)) {
        expect(relatedHrefs).toContain(other.path)
      }
      // Interactive Solution Tabs work on click
      const tablist = main.getByRole("tablist").first()
      const tabs = tablist.getByRole("tab")
      if ((await tabs.count()) > 1) {
        await tabs.nth(1).click()
        await expect(tabs.nth(1)).toHaveAttribute("aria-selected", "true")
      }
    }

    expect(errors).toEqual([])
  })

  test("homepage header dropdown, What We Build cards, and footer link to all 4 service pages", async ({
    page,
  }) => {
    await page.goto("/", { waitUntil: "load" })

    // Header Services mega-menu opens on hover and links to all 4 service pages
    // Let the page settle before hovering, as a real visitor would (very early hovers can miss the pointer-leave)
    await page.waitForLoadState("networkidle")
    await page.getByRole("button", { name: "Services" }).hover()
    const menu = page.locator("header").locator(".mega-menu")
    await expect(menu).toBeVisible()
    for (const route of ROUTES) {
      const headerLink = menu.getByRole("link", { name: new RegExp(route.name, "i") }).first()
      await expect(headerLink).toHaveAttribute("href", route.path)
    }
    // Glide away like a real pointer (an instant jump never leaves the trigger)
    await page.mouse.move(10, 500, { steps: 10 })
    await expect(menu).toBeHidden()

    // "What we build" service cards on the homepage link to each service page
    const bento = page.getByRole("region", { name: /AI at the core/i })
    for (const route of ROUTES) {
      await expect(bento.getByRole("link", { name: route.name, exact: true })).toHaveAttribute(
        "href",
        route.path,
      )
    }

    // Footer Services column
    const footer = page.locator("footer")
    for (const route of ROUTES) {
      await expect(footer.getByRole("link", { name: route.name })).toHaveAttribute(
        "href",
        route.path,
      )
    }
  })

  test("mobile: service pages render cleanly with no horizontal overflow @mobile", async ({
    page,
    isMobile,
  }) => {
    test.skip(!isMobile, "Mobile-only test")
    for (const route of ROUTES) {
      await page.goto(route.path, { waitUntil: "load" })
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth + 1,
      )
      expect(overflow).toBe(false)
    }
  })
})
