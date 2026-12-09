import "server-only"

import { Ratelimit } from "@upstash/ratelimit"
import { Redis } from "@upstash/redis"

/**
 * Contact-form rate limit: 5 submissions per IP per 10 minutes.
 *
 * Uses Upstash Redis when UPSTASH_REDIS_REST_URL/TOKEN are set (shared across all
 * serverless instances — use this in production). Otherwise falls back to an
 * in-memory window, which is per-instance and only suitable for local development.
 */
const LIMIT = 5
const WINDOW_MS = 10 * 60 * 1000

const upstash =
  process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN
    ? new Ratelimit({
        redis: Redis.fromEnv(),
        limiter: Ratelimit.slidingWindow(LIMIT, "10 m"),
        prefix: "idl:contact",
        analytics: false,
      })
    : null

const memory = new Map<string, number[]>()

export async function checkRateLimit(key: string): Promise<{ ok: boolean }> {
  if (upstash) {
    const { success } = await upstash.limit(key)
    return { ok: success }
  }
  const now = Date.now()
  const hits = (memory.get(key) ?? []).filter((t) => now - t < WINDOW_MS)
  if (hits.length >= LIMIT) {
    memory.set(key, hits)
    return { ok: false }
  }
  hits.push(now)
  memory.set(key, hits)
  return { ok: true }
}
