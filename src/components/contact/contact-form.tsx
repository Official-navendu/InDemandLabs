"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { ArrowUpRight, CheckCircle2, Loader2 } from "lucide-react"
import { useSearchParams } from "next/navigation"
import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react"
import { useForm, useWatch } from "react-hook-form"

import { submitContact } from "@/app/contact/actions"
import { Button, buttonVariants } from "@/components/ui/button"
import { describedBy, Field, Input, Select, Textarea } from "@/components/ui/form-field"
import { siteConfig } from "@/config/site"
import { budgetOptions, serviceOptions, timelineOptions } from "@/data/contact"
import { projectTypes, scopeLevels } from "@/data/planner"
import { trackEvent } from "@/lib/analytics"
import { cn } from "@/lib/utils"
import { contactSchema, type ContactInput, type ContactData } from "@/lib/validations/contact"

const isIndiaTimeZone = () => {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone
    return tz === "Asia/Kolkata" || tz === "Asia/Calcutta"
  } catch {
    return false
  }
}

const noopSubscribe = () => () => {}

export function ContactForm() {
  const uid = useId()
  const params = useSearchParams()
  const openedAt = useRef<number | null>(null)
  const statusRef = useRef<HTMLDivElement>(null)
  const successRef = useRef<HTMLHeadingElement>(null)
  const [serverError, setServerError] = useState<string | null>(null)
  const [done, setDone] = useState(false)
  // false during SSR/hydration, true once React controls the form (prevents native submits)
  const hydrated = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  )

  // Prefill from links like /contact?service=websites or /contact?project=saas-mvp&scope=lean
  const presetService = serviceOptions.find((o) => o.value === params.get("service"))?.value
  const plannerProject = projectTypes.find((p) => p.id === params.get("project"))
  const plannerScope = scopeLevels.find((s) => s.id === params.get("scope"))

  const {
    register,
    handleSubmit,
    control,
    setValue,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput, unknown, ContactData>({
    resolver: zodResolver(contactSchema),
    mode: "onTouched",
    defaultValues: {
      name: "",
      email: "",
      company: "",
      phone: "",
      service: presetService ?? plannerProject?.serviceSlug ?? "",
      currency: "USD",
      budget: "",
      timeline: "",
      message: "",
      fax: "",
      plannerProject: plannerProject?.id,
      plannerScope: plannerScope?.id,
    },
  })

  useEffect(() => {
    openedAt.current = Date.now()
    if (isIndiaTimeZone()) setValue("currency", "INR")
  }, [setValue])

  // The planner sits on this page too: pick up its selection when the query changes
  // (defaultValues only apply on first render), keeping anything already typed.
  useEffect(() => {
    if (!plannerProject) return
    setValue("service", presetService ?? plannerProject.serviceSlug)
    setValue("plannerProject", plannerProject.id)
    setValue("plannerScope", plannerScope?.id)
  }, [plannerProject, plannerScope, presetService, setValue])

  useEffect(() => {
    if (done) successRef.current?.focus()
  }, [done])

  const currency = useWatch({ control, name: "currency" })
  const budget = useWatch({ control, name: "budget" })

  // Always say *something* when validation fails, even for a field without inline UI.
  const onInvalid = () => setServerError("Please check the highlighted fields and try again.")

  const onSubmit = async (data: ContactData) => {
    setServerError(null)
    const elapsedMs = openedAt.current ? Date.now() - openedAt.current : undefined
    const res = await submitContact({ ...data, elapsedMs })
    if (res.ok) {
      trackEvent("generate_lead", { service: data.service })
      setDone(true)
      return
    }
    if (res.fieldErrors) {
      for (const [key, message] of Object.entries(res.fieldErrors)) {
        setError(key as keyof ContactInput, { message })
      }
    }
    setServerError(res.error)
    statusRef.current?.focus()
  }

  if (done) {
    return (
      <div className="rounded-lg border bg-surface p-8 md:p-10">
        <CheckCircle2 aria-hidden className="size-10 text-accent-text" />
        <h2
          ref={successRef}
          tabIndex={-1}
          className="mt-5 text-3xl font-medium outline-none md:text-4xl"
        >
          Thanks — we&apos;ve got your message.
        </h2>
        <p className="mt-4 max-w-lg leading-relaxed text-muted-foreground">
          A senior member of our team will reply within one business day, usually with a few
          questions and a suggested next step. Want to move faster?
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={siteConfig.contact.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants()}
          >
            Book a call now <ArrowUpRight aria-hidden />
          </a>
        </div>
      </div>
    )
  }

  const id = (name: string) => `${uid}-${name}`
  const err = (name: keyof ContactInput) => errors[name]?.message as string | undefined

  return (
    <form
      method="post"
      onSubmit={(event) => void handleSubmit(onSubmit, onInvalid)(event)}
      noValidate
      className="rounded-2xl border border-[#E7E2D4] bg-surface p-6 shadow-[0_24px_60px_-40px_rgb(10_38_32/0.25)] md:p-10"
    >
      <div className="mb-8 flex flex-wrap items-end justify-between gap-x-6 gap-y-2 border-b border-[#E7E2D4] pb-6">
        <div>
          <h2 className="text-2xl font-bold">Send us a message</h2>
          <p className="mt-1.5 text-[0.9375rem] text-muted-foreground">
            Takes about 2 minutes. Fields marked optional can be skipped.
          </p>
        </div>
        <p className="inline-flex items-center gap-2 rounded-full bg-signal-soft px-3 py-1 text-sm font-medium text-[#0B5440]">
          <span aria-hidden className="size-2 rounded-full bg-[#0F6B52]" />
          Reply within 1 business day
        </p>
      </div>

      {plannerProject && (
        <p className="mb-8 rounded-md bg-signal-soft px-4 py-3 text-sm text-ink">
          From the planner: <strong>{plannerProject.label}</strong>
          {plannerScope && <> · {plannerScope.label} scope</>}
        </p>
      )}

      <div
        ref={statusRef}
        tabIndex={-1}
        aria-live="assertive"
        className={cn(
          "outline-none",
          serverError &&
            "mb-8 rounded-md border border-[#b42318]/40 bg-[#fdecea] px-4 py-3 text-sm text-[#7a1d14]",
        )}
      >
        {serverError}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Field id={id("name")} label="Your name" error={err("name")}>
          <Input
            id={id("name")}
            autoComplete="name"
            placeholder="e.g. Priya Sharma"
            aria-invalid={!!errors.name}
            aria-describedby={describedBy(id("name"), err("name"))}
            {...register("name")}
          />
        </Field>
        <Field id={id("email")} label="Work email" error={err("email")}>
          <Input
            id={id("email")}
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder="you@company.com"
            aria-invalid={!!errors.email}
            aria-describedby={describedBy(id("email"), err("email"))}
            {...register("email")}
          />
        </Field>
        <Field id={id("company")} label="Company" optional error={err("company")}>
          <Input
            id={id("company")}
            autoComplete="organization"
            placeholder="Company name"
            {...register("company")}
          />
        </Field>
        <Field
          id={id("phone")}
          label="Phone / WhatsApp"
          optional
          hint="Include country code, e.g. +1 or +91"
          error={err("phone")}
        >
          <Input
            id={id("phone")}
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="+91 98765 43210"
            aria-invalid={!!errors.phone}
            aria-describedby={describedBy(id("phone"), err("phone"), "hint")}
            {...register("phone")}
          />
        </Field>

        <Field id={id("service")} label="What do you need?" error={err("service")}>
          <Select
            id={id("service")}
            aria-invalid={!!errors.service}
            aria-describedby={describedBy(id("service"), err("service"))}
            {...register("service")}
          >
            <option value="" disabled>
              Choose a service
            </option>
            {serviceOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </Select>
        </Field>
        <Field id={id("timeline")} label="When do you want to start?" error={err("timeline")}>
          <Select
            id={id("timeline")}
            aria-invalid={!!errors.timeline}
            aria-describedby={describedBy(id("timeline"), err("timeline"))}
            {...register("timeline")}
          >
            <option value="" disabled>
              Choose a timeline
            </option>
            {timelineOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </Select>
        </Field>
      </div>

      {/* Budget with currency toggle */}
      <fieldset
        className="relative mt-8"
        aria-describedby={errors.budget ? `${id("budget")}-error` : undefined}
      >
        <legend className="float-left mb-3 text-sm leading-8 font-medium">Estimated budget</legend>
        <div className="float-right mb-3">
          <div
            role="radiogroup"
            aria-label="Currency"
            className="inline-flex rounded-md border p-0.5"
          >
            {(["USD", "INR"] as const).map((c) => (
              <label
                key={c}
                className={cn(
                  "cursor-pointer rounded-[5px] px-3 py-1 font-mono text-xs transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-[var(--ring)]",
                  currency === c
                    ? "bg-foreground text-background"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                <input
                  type="radio"
                  name={id("currency")}
                  value={c}
                  checked={currency === c}
                  onChange={() => {
                    // Controlled by form state (not the DOM) so it can't drift out of sync.
                    setValue("currency", c)
                    setValue("budget", "")
                  }}
                  className="sr-only"
                />
                {c === "USD" ? "$ USD" : "₹ INR"}
              </label>
            ))}
          </div>
        </div>
        <div className="clear-both grid grid-cols-2 gap-2 sm:grid-cols-3">
          {budgetOptions[currency].map((o) => (
            <label
              key={o.value}
              className={cn(
                "flex h-11 cursor-pointer items-center justify-center rounded-[0.625rem] border px-3 text-center text-sm transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-1 has-[:focus-visible]:outline-[var(--ring)]",
                budget === o.value
                  ? "border-signal bg-signal-soft text-ink"
                  : "border-border-strong hover:border-foreground/40",
              )}
            >
              <input type="radio" value={o.value} className="sr-only" {...register("budget")} />
              {o.label}
            </label>
          ))}
        </div>
        {errors.budget && (
          <p id={`${id("budget")}-error`} role="alert" className="mt-2 text-sm text-[#b42318]">
            {err("budget")}
          </p>
        )}
      </fieldset>

      <Field
        id={id("message")}
        label="Tell us about the project"
        hint="Goals, users, must-have features, links — whatever helps."
        error={err("message")}
        className="mt-8"
      >
        <Textarea
          id={id("message")}
          placeholder="e.g. We need a client portal for ~500 customers with logins, invoices and WhatsApp alerts. We'd like to launch in 3 months."
          aria-invalid={!!errors.message}
          aria-describedby={describedBy(id("message"), err("message"), "hint")}
          {...register("message")}
        />
      </Field>

      {/* Honeypot: hidden from people and assistive tech; bots fill it. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={id("fax")}>Fax (leave this empty)</label>
        <input id={id("fax")} tabIndex={-1} autoComplete="off" {...register("fax")} />
      </div>

      <div className="mt-8">
        <label className="flex cursor-pointer items-start gap-3 text-sm">
          <input
            type="checkbox"
            className="mt-0.5 size-4 shrink-0 accent-[var(--ink)]"
            aria-invalid={!!errors.consent}
            aria-describedby={errors.consent ? `${id("consent")}-error` : undefined}
            {...register("consent")}
          />
          <span className="text-muted-foreground">
            I agree to InDemand Labs storing my details to respond to this enquiry, as described in
            the{" "}
            <a href="/privacy-policy" className="text-foreground underline underline-offset-4">
              privacy policy
            </a>
            .
          </span>
        </label>
        {errors.consent && (
          <p id={`${id("consent")}-error`} role="alert" className="mt-2 text-sm text-[#b42318]">
            {err("consent")}
          </p>
        )}
      </div>

      <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
        <Button
          type="submit"
          size="lg"
          disabled={!hydrated || isSubmitting}
          className="w-full sm:w-auto sm:px-8"
        >
          {isSubmitting ? (
            <>
              <Loader2 aria-hidden className="animate-spin" /> Sending…
            </>
          ) : (
            <>
              Send enquiry <ArrowUpRight aria-hidden />
            </>
          )}
        </Button>
        <p className="text-sm text-muted-foreground">
          We reply within one business day. No spam, ever.
        </p>
      </div>
    </form>
  )
}
