import "server-only"

import { Resend } from "resend"

import { siteConfig } from "@/config/site"
import { budgetOptions, labelFor, serviceOptions, timelineOptions } from "@/data/contact"
import { projectTypes, scopeLevels } from "@/data/planner"
import type { ContactData } from "@/lib/validations/contact"

const escapeHtml = (s: string) =>
  s.replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!,
  )

function rows(data: ContactData) {
  const planner =
    data.plannerProject &&
    `${projectTypes.find((p) => p.id === data.plannerProject)?.label ?? data.plannerProject}` +
      (data.plannerScope
        ? ` · ${scopeLevels.find((s) => s.id === data.plannerScope)?.label ?? data.plannerScope}`
        : "")
  return [
    ["Name", data.name],
    ["Email", data.email],
    ["Company", data.company || "—"],
    ["Phone / WhatsApp", data.phone || "—"],
    ["Service", labelFor(serviceOptions, data.service)],
    ["Budget", labelFor(budgetOptions[data.currency], data.budget)],
    ["Timeline", labelFor(timelineOptions, data.timeline)],
    ...(planner ? [["From planner", planner]] : []),
  ] as [string, string][]
}

export function renderLeadEmail(data: ContactData) {
  const r = rows(data)
  const text = [...r.map(([k, v]) => `${k}: ${v}`), "", data.message].join("\n")
  const html = `
  <div style="font-family:system-ui,-apple-system,Segoe UI,sans-serif;color:#0A2620;max-width:640px">
    <h2 style="margin:0 0 16px;font-size:20px">New project enquiry</h2>
    <table cellpadding="8" style="border-collapse:collapse;width:100%;font-size:14px">
      ${r
        .map(
          ([k, v]) =>
            `<tr><td style="color:#4F5D57;width:160px;border-bottom:1px solid #E7E2D4">${escapeHtml(k)}</td><td style="border-bottom:1px solid #E7E2D4">${escapeHtml(v)}</td></tr>`,
        )
        .join("")}
    </table>
    <h3 style="margin:24px 0 8px;font-size:14px;color:#4F5D57;text-transform:uppercase;letter-spacing:.06em">Message</h3>
    <p style="white-space:pre-wrap;font-size:15px;line-height:1.6;margin:0">${escapeHtml(data.message)}</p>
  </div>`
  return { text, html }
}

export type SendResult = { ok: true; id?: string; dryRun?: boolean } | { ok: false; error: string }

export async function sendLeadEmail(data: ContactData): Promise<SendResult> {
  const apiKey = process.env.RESEND_API_KEY
  const to = process.env.CONTACT_TO_EMAIL || siteConfig.contact.email
  const from = process.env.CONTACT_FROM_EMAIL || `${siteConfig.name} <website@indemandlabs.com>`
  const { text, html } = renderLeadEmail(data)

  if (!apiKey) {
    if (process.env.NODE_ENV === "production") {
      console.error("[contact] RESEND_API_KEY is not set — enquiry not delivered")
      return { ok: false, error: "not-configured" }
    }
    // Local development without a key: log instead of sending.
    console.info(`[contact] (dry run — no RESEND_API_KEY) would email ${to}:\n${text}`)
    return { ok: true, dryRun: true }
  }

  const resend = new Resend(apiKey)
  const { data: sent, error } = await resend.emails.send({
    from,
    to,
    replyTo: data.email,
    subject: `New enquiry: ${labelFor(serviceOptions, data.service)} — ${data.name}`,
    text,
    html,
  })
  if (error) {
    console.error("[contact] Resend error", error)
    return { ok: false, error: "send-failed" }
  }
  return { ok: true, id: sent?.id }
}

/* ── Auto-reply to the visitor ─────────────────────────────────────────────
   Sent after the lead email. Anyone can type any address into the form, so this
   email must be useless to a spammer: fixed wording, no copy of their message,
   and the name is used only if it looks like a real first name. */

/** First name if it looks like a name (letters, spaces, ' - .), else null. */
export function safeFirstName(name: string): string | null {
  const first = name.trim().split(/\s+/)[0] ?? ""
  return /^[\p{L}][\p{L}'.-]{0,29}$/u.test(first) ? first : null
}

export function renderAutoReply(data: Pick<ContactData, "name" | "service">) {
  const first = safeFirstName(data.name)
  const greeting = first ? `Hi ${first},` : "Hi there,"
  const service = labelFor(serviceOptions, data.service)
  const { email, bookingUrl } = siteConfig.contact
  const steps = [
    ["We reply within one business day", "A senior team member reads your brief personally."],
    ["30-minute discovery call", "We go through your goals, users and constraints. No hard sell."],
    ["Proposal in 3–5 days", "Scope, timeline and a fixed quote or team plan."],
  ]
  const text = [
    greeting,
    "",
    `Thanks for getting in touch with ${siteConfig.name}. We've received your enquiry about ${service}.`,
    "",
    "What happens next:",
    ...steps.map(([t, d], i) => `${i + 1}. ${t}: ${d}`),
    "",
    `Want to skip the wait? Book a call: ${bookingUrl}`,
    "",
    `If you need to add anything, just reply to this email or write to ${email}.`,
    "",
    `The ${siteConfig.name} team`,
    siteConfig.url,
  ].join("\n")
  const html = `
  <div style="font-family:system-ui,-apple-system,Segoe UI,sans-serif;color:#0A2620;max-width:560px;font-size:15px;line-height:1.6">
    <div style="height:4px;border-radius:4px;background:linear-gradient(90deg,#0B4A3A,#0F6B52,#D4A537);margin-bottom:24px"></div>
    <p style="margin:0 0 16px">${escapeHtml(greeting)}</p>
    <p style="margin:0 0 20px">Thanks for getting in touch with ${escapeHtml(siteConfig.name)}. We've received your enquiry about <strong>${escapeHtml(service)}</strong>.</p>
    <p style="margin:0 0 10px;font-weight:700">What happens next</p>
    <table cellpadding="0" cellspacing="0" style="width:100%;margin:0 0 24px">
      ${steps
        .map(
          ([t, d], i) =>
            `<tr><td style="width:36px;vertical-align:top;padding:6px 0"><span style="display:inline-block;width:26px;height:26px;line-height:26px;border-radius:13px;background:#0F6B52;color:#fff;text-align:center;font-weight:700;font-size:13px">${i + 1}</span></td><td style="padding:6px 0"><strong>${escapeHtml(t)}</strong><br><span style="color:#4F5D57">${escapeHtml(d)}</span></td></tr>`,
        )
        .join("")}
    </table>
    <p style="margin:0 0 24px"><a href="${escapeHtml(bookingUrl)}" style="display:inline-block;background:#0F6B52;color:#fff;text-decoration:none;font-weight:700;padding:12px 22px;border-radius:999px">Book a 30-min call</a></p>
    <p style="margin:0 0 20px;color:#4F5D57">If you need to add anything, just reply to this email or write to <a href="mailto:${escapeHtml(email)}" style="color:#0B5440">${escapeHtml(email)}</a>.</p>
    <p style="margin:0">The ${escapeHtml(siteConfig.name)} team<br><a href="${escapeHtml(siteConfig.url)}" style="color:#0B5440">${escapeHtml(siteConfig.url.replace(/^https?:\/\//, ""))}</a></p>
  </div>`
  return { text, html }
}

/**
 * Best effort: a failed auto-reply never fails the enquiry (the lead already
 * reached us). Set CONTACT_AUTOREPLY=off to disable.
 */
export async function sendAutoReply(data: ContactData): Promise<SendResult> {
  if (process.env.CONTACT_AUTOREPLY === "off") return { ok: true, dryRun: true }
  const apiKey = process.env.RESEND_API_KEY
  const from = process.env.CONTACT_FROM_EMAIL || `${siteConfig.name} <website@indemandlabs.com>`
  const replyTo = process.env.CONTACT_TO_EMAIL || siteConfig.contact.email
  const { text, html } = renderAutoReply(data)

  if (!apiKey) {
    if (process.env.NODE_ENV !== "production") {
      console.info(`[contact] (dry run) would auto-reply to the visitor:\n${text}`)
    }
    return { ok: true, dryRun: true }
  }

  try {
    const resend = new Resend(apiKey)
    const { data: sent, error } = await resend.emails.send({
      from,
      to: data.email,
      replyTo,
      subject: `Thanks for contacting ${siteConfig.name} — here's what happens next`,
      text,
      html,
    })
    if (error) {
      console.error("[contact] auto-reply failed", error)
      return { ok: false, error: "send-failed" }
    }
    return { ok: true, id: sent?.id }
  } catch (err) {
    console.error("[contact] auto-reply failed", err)
    return { ok: false, error: "send-failed" }
  }
}
