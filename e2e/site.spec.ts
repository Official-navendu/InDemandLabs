import { expect, test } from "@playwright/test"

const pages = [
  "/",
  "/services",
  "/services/web-apps-saas",
  "/services/ai-automation",
  "/services/websites",
  "/services/mobile-apps",
  "/services/ui-ux-design",
  "/services/cloud-devops",
  "/industries",
  "/industries/healthcare",
  "/industries/legal-services",
  "/work",
  "/about",
  "/blog",
  "/blog/saas-mvp-cost",
  "/blog/category/engineering",
  "/careers",
  "/careers/ai-engineer",
  "/contact",
  "/privacy",
  "/terms",
]

test.describe("pages", () => {
  for (const path of pages) {
    test(`${path} loads with one h1 and a canonical`, async ({ page }) => {
      const res = await page.goto(path)
      expect(res?.status()).toBe(200)
      await expect(page.locator("h1")).toHaveCount(1)
      await expect(page.locator('link[rel="canonical"]')).toHaveCount(1)
    })
  }

  for (const path of [
    "/nope",
    "/services/nope",
    "/industries/nope",
    "/blog/nope",
    "/work/nope",
    "/careers/nope",
  ]) {
    test(`${path} returns a real 404`, async ({ page }) => {
      const res = await page.goto(path)
      expect(res?.status()).toBe(404)
      await expect(page.getByText(/This page isn.t in demand/)).toBeVisible()
    })
  }

  for (const path of ["/engagement", "/pricing"]) {
    test(`${path} (removed pricing page) redirects to contact`, async ({ page }) => {
      const res = await page.goto(path)
      expect(res?.status()).toBe(200)
      await expect(page).toHaveURL(/\/contact$/)
    })
  }

  test("sample content is hidden on production builds", async ({ page }) => {
    test.skip(process.env.NEXT_PUBLIC_SHOW_SAMPLE_CONTENT === "true", "samples forced on")
    await page.goto("/")
    await expect(page.getByText("Sample", { exact: true })).toHaveCount(0)
    await expect(page.locator("#clients-title")).toHaveCount(0)
  })
})

test.describe("keyboard & accessibility", () => {
  test("skip link moves focus to main content", async ({ page }) => {
    await page.goto("/")
    await page.keyboard.press("Tab")
    const skip = page.getByRole("link", { name: "Skip to content" })
    await expect(skip).toBeFocused()
    await page.keyboard.press("Enter")
    await expect(page).toHaveURL(/#main$/)
  })

  test("services mega-menu opens and closes from the keyboard", async ({ page }) => {
    await page.goto("/")
    const trigger = page.getByRole("button", { name: "Services" })
    await trigger.focus()
    await page.keyboard.press("Enter")
    await expect(page.getByRole("link", { name: /Web Apps & SaaS/ }).first()).toBeVisible()
    await page.keyboard.press("Escape")
    await expect(trigger).toBeFocused()
    await expect(trigger).toHaveAttribute("aria-expanded", "false")
  })

  test("industries mega-menu opens, links to an industry and closes from the keyboard", async ({
    page,
  }) => {
    await page.goto("/")
    const trigger = page.getByRole("button", { name: "Industries" })
    await trigger.focus()
    await page.keyboard.press("Enter")
    const legal = page.getByRole("link", { name: /Legal Services/ }).first()
    await expect(legal).toBeVisible()
    await expect(legal).toHaveAttribute("href", "/industries/legal-services")
    await page.keyboard.press("Escape")
    await expect(trigger).toBeFocused()
    await expect(trigger).toHaveAttribute("aria-expanded", "false")
  })

  test("every focusable element in the header and hero shows a visible focus style", async ({
    page,
  }) => {
    await page.goto("/")
    for (let i = 0; i < 14; i++) {
      await page.keyboard.press("Tab")
      const visible = await page.evaluate(() => {
        const el = document.activeElement as HTMLElement | null
        if (!el || el === document.body) return true
        const s = getComputedStyle(el)
        return s.outlineStyle !== "none" || s.boxShadow !== "none"
      })
      expect(visible, `focus ring on tab stop ${i + 1}`).toBe(true)
    }
  })

  test("mobile drawer opens, traps focus and closes with Escape @mobile", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 })
    await page.goto("/")
    const open = page.getByRole("button", { name: "Open menu" })
    await open.click()
    const dialog = page.getByRole("dialog")
    await expect(dialog).toBeVisible()
    await expect(page.getByRole("button", { name: "Close menu" })).toBeFocused()
    await page.keyboard.press("Escape")
    await expect(dialog).toBeHidden()
    await expect(open).toBeFocused()
  })

  test("reduced motion keeps the hero sprint card still", async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: "reduce" })
    const page = await context.newPage()
    await page.goto("/")
    const first = page.locator('section[aria-labelledby="hero-title"] ul li').first()
    const before = await first.textContent()
    await page.waitForTimeout(3500)
    expect(await first.textContent()).toBe(before)
    await context.close()
  })
})

test.describe("interactions", () => {
  test("project planner updates the timeline", async ({ page }) => {
    await page.goto("/")
    const planner = page.locator("#planner")
    await planner.getByText("Marketing website", { exact: true }).click()
    await expect(planner.getByText("Marketing website", { exact: true }).nth(1)).toBeVisible()
    await expect(planner.locator("p.font-display").filter({ hasText: "weeks" })).toContainText("6")
  })

  test("contact form validates without leaking data into the URL", async ({ page }) => {
    await page.goto("/contact")
    const submit = page.getByRole("button", { name: /Send enquiry/ })
    await expect(submit).toBeEnabled({ timeout: 15_000 })
    await submit.click()
    await expect(page.getByText("Please enter your name")).toBeVisible()
    await expect(page.getByText("Please agree so we can reply to you")).toBeVisible()
    await expect(page.getByLabel("Your name")).toBeFocused()
    expect(new URL(page.url()).search).toBe("")
  })

  test("contact form is prefilled from the planner link", async ({ page }) => {
    await page.goto("/contact?project=saas-mvp&scope=lean")
    await expect(page.getByText("From the planner:")).toBeVisible()
    await expect(page.getByLabel("What do you need?")).toHaveValue("web-apps-saas")
  })
})
