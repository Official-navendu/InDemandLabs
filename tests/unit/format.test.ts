import { describe, expect, it } from "vitest"

import { formatINRShort, formatUSDShort } from "@/lib/format"

describe("currency formatting", () => {
  it("formats INR in lakhs and crores", () => {
    expect(formatINRShort(150000)).toBe("₹1.5L")
    expect(formatINRShort(1200000)).toBe("₹12L")
    expect(formatINRShort(12000000)).toBe("₹1.2Cr")
    expect(formatINRShort(60000)).toBe("₹60k")
  })
  it("formats USD in thousands", () => {
    expect(formatUSDShort(2500)).toBe("$2.5k")
    expect(formatUSDShort(30000)).toBe("$30k")
    expect(formatUSDShort(800)).toBe("$800")
  })
})
