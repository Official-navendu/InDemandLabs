"use server"

import { headers } from "next/headers"

import { sendAutoReply, sendLeadEmail } from "@/lib/email"
import { checkRateLimit } from "@/lib/rate-limit"
import { contactSchema, type ContactInput } from "@/lib/validations/contact"

export type ContactResult =
  | { ok: true }
  | { ok: false; error: string; fieldErrors?: Partial<Record<keyof ContactInput, string>> }

/** Submissions faster than this are treated as bots. */
const MIN_FILL_MS = 3000

export async function submitContact(input: ContactInput): Promise<ContactResult> {
  // 1. Validate on the server — the client schema is only a convenience.
  const parsed = contactSchema.safeParse(input)
  if (!parsed.success) {
    const fieldErrors: Partial<Record<keyof ContactInput, string>> = {}
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof ContactInput
      if (key && !fieldErrors[key]) fieldErrors[key] = issue.message
    }
    return { ok: false, error: "Please check the highlighted fields.", fieldErrors }
  }
  const data = parsed.data

  // 2. Spam traps: honeypot filled, or submitted faster than a human could.
  //    Pretend success so bots learn nothing.
  if (data.fax) return { ok: true }
  if (data.elapsedMs !== undefined && data.elapsedMs < MIN_FILL_MS) return { ok: true }

  // 3. Rate limit per IP.
  const h = await headers()
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown"
  const { ok } = await checkRateLimit(ip)
  if (!ok) {
    return {
      ok: false,
      error:
        "You've sent several messages in a short time. Please wait a few minutes, or email us directly.",
    }
  }

  // 4. Deliver.
  const sent = await sendLeadEmail(data)
  if (!sent.ok) {
    return {
      ok: false,
      error:
        "We couldn't send your message right now. Please email us directly — sorry about that.",
    }
  }

  // 5. Confirmation to the visitor. Best effort: the lead already reached us.
  await sendAutoReply(data)
  return { ok: true }
}
