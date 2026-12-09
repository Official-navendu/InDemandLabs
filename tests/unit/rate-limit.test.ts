import { describe, expect, it } from "vitest"

import { checkRateLimit } from "@/lib/rate-limit"

describe("rate limit (in-memory fallback)", () => {
  it("allows 5 submissions per IP, then blocks", async () => {
    const results: boolean[] = []
    for (let i = 0; i < 7; i++) results.push((await checkRateLimit("test-ip-a")).ok)
    expect(results).toEqual([true, true, true, true, true, false, false])
  })

  it("tracks each IP separately", async () => {
    expect((await checkRateLimit("test-ip-b")).ok).toBe(true)
  })
})
