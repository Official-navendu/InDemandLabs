import { expect, test } from "@playwright/test"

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
      await expect(page.getByRole("navigation", { name: "Breadcrumb" })).toContainText(route.name)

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

  test("homepage header dropdown, What We Build CTAs, and footer link to all 4 service pages", async ({
    page,
  }) => {
    await page.goto("/", { waitUntil: "load" })

    // Header Services mega-menu opens on hover and links to all 4 service pages
    await page.getByRole("button", { name: "Services" }).hover()
    const menu = page.locator("header").getByRole("menu")
    await expect(menu).toBeVisible()
    for (const route of ROUTES) {
      const headerLink = menu.getByRole("menuitem", { name: new RegExp(route.name, "i") }).first()
      await expect(headerLink).toHaveAttribute("href", route.path)
    }
    await page.mouse.move(10, 500)
    await expect(menu).toBeHidden()

    // What We Build Explore Solutions CTA updates per tab
    const track = page.locator("[data-what-we-build-track]")
    await track.evaluate((el) => {
      const y = window.scrollY + el.getBoundingClientRect().top - 85
      window.scrollTo({ top: y, behavior: "instant" })
    })
    await page.waitForTimeout(80)
    const tabs = track.getByRole("tab")
    const panel = track.getByRole("tabpanel")
    for (let i = 0; i < ROUTES.length; i++) {
      const box = await tabs.nth(i).boundingBox()
      expect(box).not.toBeNull()
      await page.mouse.click(box!.x + box!.width / 2, box!.y + box!.height / 2)
      await expect(panel.getByRole("link", { name: /Explore Solutions/i })).toHaveAttribute(
        "href",
        ROUTES[i].path,
      )
    }

    // Footer Services column
    const footer = page.locator("footer")
    for (const route of ROUTES) {
      await expect(footer.getByRole("link", { name: route.name })).toHaveAttribute("href", route.path)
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
