import { expect, test } from "@playwright/test"

const legalPages = [
  { path: "/terms-and-conditions", title: "Terms & Conditions", expectedSections: 27 },
  { path: "/privacy-policy", title: "Privacy Policy", expectedSections: 22 },
  { path: "/cookie-policy", title: "Cookie Policy", expectedSections: 11 },
  { path: "/responsible-ai-policy", title: "Responsible AI Policy", expectedSections: 10 },
] as const

test.describe("InDemandLabs Legal Pages & Redirects QA", () => {
  test("all 4 canonical legal pages load, have full section counts, matching TOC IDs, and zero console errors", async ({
    page,
  }) => {
    const errors: string[] = []
    page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`))
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(`console.error: ${msg.text()}`)
    })

    for (const lp of legalPages) {
      const res = await page.goto(lp.path, { waitUntil: "domcontentloaded" })
      expect(res?.status()).toBe(200)
      await expect(page.locator("h1")).toHaveText(lp.title)

      const articles = page.locator("article[id]")
      await expect(articles).toHaveCount(lp.expectedSections)

      // Verify desktop TOC anchor IDs match actual article IDs
      const tocHrefs = await page
        .locator('aside nav a[href^="#"]')
        .evaluateAll((els) => els.map((el) => el.getAttribute("href")?.slice(1) ?? ""))
      expect(tocHrefs.length).toBe(lp.expectedSections)

      for (const id of tocHrefs) {
        await expect(page.locator(`article[id="${id}"]`)).toHaveCount(1)
      }
    }

    expect(errors).toEqual([])
  })

  test("Manage Cookie Preferences button on /cookie-policy opens the Cookie Preferences panel", async ({
    page,
  }) => {
    await page.goto("/cookie-policy", { waitUntil: "domcontentloaded" })
    const manageBtn = page.getByRole("button", { name: "Manage Cookie Preferences" }).first()
    await expect(manageBtn).toBeVisible()
    await manageBtn.click()

    await expect(page.getByRole("heading", { name: /cookie preferences/i })).toBeVisible()
    await expect(page.getByRole("switch", { name: /analytics/i })).toBeVisible()
  })

  test("footer links use canonical routes and /terms + /privacy redirect cleanly", async ({
    page,
  }) => {
    await page.goto("/terms-and-conditions", { waitUntil: "domcontentloaded" })
    const footer = page.locator("footer")
    await expect(footer.locator('a[href="/terms-and-conditions"]')).toBeVisible()
    await expect(footer.locator('a[href="/privacy-policy"]')).toBeVisible()
    await expect(footer.locator('a[href="/cookie-policy"]')).toBeVisible()
    await expect(footer.locator('a[href="/responsible-ai-policy"]')).toBeVisible()

    await page.goto("/terms", { waitUntil: "domcontentloaded" })
    await expect(page).toHaveURL(/\/terms-and-conditions$/)

    await page.goto("/privacy", { waitUntil: "domcontentloaded" })
    await expect(page).toHaveURL(/\/privacy-policy$/)
  })

  test("mobile: all 4 legal pages render with zero horizontal overflow @mobile", async ({
    page,
  }) => {
    for (const lp of legalPages) {
      await page.goto(lp.path, { waitUntil: "domcontentloaded" })
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth + 1,
      )
      expect(overflow, `Horizontal overflow detected on ${lp.path}`).toBe(false)
    }
  })
})
