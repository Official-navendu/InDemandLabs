const trim = (n: number) => (Math.round(n * 10) / 10).toString()

/** ₹1.5L, ₹12L, ₹1.2Cr — Indian numbering for budgets */
export function formatINRShort(n: number) {
  if (n >= 1_00_00_000) return `₹${trim(n / 1_00_00_000)}Cr`
  if (n >= 1_00_000) return `₹${trim(n / 1_00_000)}L`
  return `₹${Math.round(n / 1000)}k`
}

/** $2.5k, $30k */
export function formatUSDShort(n: number) {
  return n >= 1000 ? `$${trim(n / 1000)}k` : `$${n}`
}
