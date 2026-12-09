import { expect, test } from "@playwright/test"

const SERVICES = [
  {
    label: "AI & Intelligent Automation",
    features: [
      "AI Workflow Automation",
      "Business Process Automation",
      "Intelligent Document Processing",
      "AI-Powered Decision Making",
    ],
  },
  {
    label: "Website Development",
    features: [
      "Business Websites",
      "SaaS & Web Applications",
      "eCommerce Development",
      "Website Performance & Optimization",
    ],
  },
  {
    label: "App Development",
    features: [
      "Custom Mobile Applications",
      "Cross-Platform Development",
      "Enterprise Applications",
      "API & Backend Integration",
    ],
  },
  {
    label: "Digital Marketing",
    features: [
      "Search Engine Optimization",
      "Performance Marketing",
      "Conversion Rate Optimization",
      "Marketing Automation",
    ],
  },
]

test.describe("What We Build — Scroll-Pinned Sequential Experience", () => {
  test("desktop: pins tabs, steps sequentially through all 4 services x 4 features, releases, supports reverse scroll & manual click", async ({
    page,
  }) => {
    const errors: string[] = []
    page.on("pageerror", (err) => errors.push(err.message))
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text())
    })

    await page.goto("/", { waitUntil: "networkidle" })

    const track = page.locator("[data-what-we-build-track]")
    await expect(track).toBeVisible()

    // Verify all 4 tabs exist in exact order
    const tabs = track.getByRole("tab")
    await expect(tabs).toHaveCount(4)
    for (let i = 0; i < SERVICES.length; i++) {
      await expect(tabs.nth(i)).toContainText(SERVICES[i].label)
    }

    // Measure track geometry
    const metrics = await track.evaluate((el) => {
      const htmlEl = el as HTMLElement
      const sticky = htmlEl.firstElementChild as HTMLElement
      const rect = htmlEl.getBoundingClientRect()
      return {
        trackTopDoc: window.scrollY + rect.top,
        trackHeight: htmlEl.offsetHeight,
        stickyHeight: sticky.offsetHeight,
      }
    })

    const headerOffset = 85
    const maxScroll = metrics.trackHeight - metrics.stickyHeight
    const pinStartY = metrics.trackTopDoc - headerOffset

    // Walk through all 16 sequential steps (0..15) via scroll
    const panel = track.getByRole("tabpanel")
    for (let step = 0; step < 16; step++) {
      const ratio = (step + 0.35) / 16
      const targetY = Math.round(pinStartY + ratio * maxScroll)
      await page.evaluate((y) => window.scrollTo({ top: y, behavior: "instant" }), targetY)
      await page.waitForTimeout(50)

      const serviceIdx = Math.floor(step / 4)
      const featureIdx = step % 4
      const expectedService = SERVICES[serviceIdx]
      const expectedFeature = expectedService.features[featureIdx]

      // Active tab matches sequential service
      await expect(tabs.nth(serviceIdx)).toHaveAttribute("aria-selected", "true")
      // All 4 tabs remain pinned below header
      const tablistBox = await track.getByRole("tablist").boundingBox()
      expect(tablistBox).not.toBeNull()
      expect(tablistBox!.y).toBeGreaterThanOrEqual(75)
      expect(tablistBox!.y).toBeLessThanOrEqual(115)

      // Active feature title in showcase matches sequential feature
      await expect(panel.locator("h4")).toHaveText(expectedFeature)
    }

    // Scroll past the pinned track to verify release and normal scrolling
    await page.evaluate(
      (y) => window.scrollTo({ top: y, behavior: "instant" }),
      Math.round(pinStartY + maxScroll + 250),
    )
    await page.waitForTimeout(80)
    const tablistAfterRelease = await track.getByRole("tablist").boundingBox()
    expect(tablistAfterRelease!.y).toBeLessThan(70)

    // Reverse scroll back to Website Development (service 1, feature 1 => step 4)
    const reverseTargetY = Math.round(pinStartY + (4.35 / 16) * maxScroll)
    await page.evaluate((y) => window.scrollTo({ top: y, behavior: "instant" }), reverseTargetY)
    await page.waitForTimeout(100)
    await expect(tabs.nth(1)).toHaveAttribute("aria-selected", "true")
    await expect(panel.locator("h4")).toHaveText(SERVICES[1].features[0])

    // Manual tab click switches immediately without scrolling the page
    const scrollBeforeClick = await page.evaluate(() => window.scrollY)
    const tab2Box = await tabs.nth(2).boundingBox()
    expect(tab2Box).not.toBeNull()
    await page.mouse.click(tab2Box!.x + tab2Box!.width / 2, tab2Box!.y + tab2Box!.height / 2)
    await page.waitForTimeout(120)
    const scrollAfterClick = await page.evaluate(() => window.scrollY)
    expect(Math.abs(scrollAfterClick - scrollBeforeClick)).toBe(0)
    await expect(tabs.nth(2)).toHaveAttribute("aria-selected", "true")
    await expect(panel.locator("h4")).toHaveText(SERVICES[2].features[0])

    expect(errors).toEqual([])
  })

  test("mobile: renders accessible accordion without desktop pinned track @mobile", async ({
    page,
    isMobile,
  }) => {
    test.skip(!isMobile, "Mobile-only test")
    await page.goto("/", { waitUntil: "networkidle" })
    const track = page.locator("[data-what-we-build-track]")
    await expect(track).toBeHidden()

    const digitalMarketingBtn = page.getByRole("button", { name: "Digital Marketing" })
    await digitalMarketingBtn.scrollIntoViewIfNeeded()
    await digitalMarketingBtn.click()
    await expect(digitalMarketingBtn).toHaveAttribute("aria-expanded", "true")
  })
})
