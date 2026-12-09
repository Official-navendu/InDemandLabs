import { z } from "zod"

import { budgetOptions, serviceOptions, timelineOptions } from "@/data/contact"

// Zod 4 probes `new Function` to enable JIT parsing; our CSP (no 'unsafe-eval')
// blocks it and Chrome logs a CSP issue. Jitless mode skips the probe.
z.config({ jitless: true })

const values = (list: readonly { value: string }[]) =>
  list.map((o) => o.value) as [string, ...string[]]

/**
 * Shared by the client form (instant feedback) and the server action (the real
 * gate — never trust the browser).
 */
export const contactSchema = z
  .object({
    name: z.string().trim().min(2, "Please enter your name").max(100),
    email: z.email("Please enter a valid email address").max(200),
    company: z.string().trim().max(120).optional().or(z.literal("")),
    phone: z
      .string()
      .trim()
      .max(30)
      .regex(/^[+()\d\s-]*$/, "Use digits, spaces, +, - or brackets only")
      .optional()
      .or(z.literal("")),
    service: z.enum(values(serviceOptions), { error: "Please choose a service" }),
    currency: z.enum(["USD", "INR"]),
    budget: z.string().min(1, "Please choose a budget range"),
    timeline: z.enum(values(timelineOptions), { error: "Please choose a timeline" }),
    message: z
      .string()
      .trim()
      .min(20, "Tell us a little more — at least 20 characters")
      .max(5000, "Please keep it under 5,000 characters"),
    consent: z.literal(true, { error: "Please agree so we can reply to you" }),
    /** Context from the home-page planner, if the visitor came from it */
    plannerProject: z.string().max(60).optional(),
    plannerScope: z.string().max(20).optional(),
    /**
     * Honeypot — hidden from people; bots fill it. Not validated here (so the
     * browser never silently blocks a real user); the server action checks it.
     */
    fax: z.string().max(500).optional(),
    /** Milliseconds the form was open; bots submit instantly */
    elapsedMs: z.number().int().nonnegative().optional(),
  })
  .refine((d) => values(budgetOptions[d.currency]).includes(d.budget), {
    path: ["budget"],
    message: "Please choose a budget range",
  })

export type ContactInput = z.input<typeof contactSchema>
export type ContactData = z.output<typeof contactSchema>
