/**
 * Sample/placeholder content (fictional case studies, testimonials, logos) is shown
 * in development and on Vercel preview deployments, but hidden on the production
 * site so placeholder proof can never go live by accident.
 *
 * To show samples in production anyway (not recommended), set
 * NEXT_PUBLIC_SHOW_SAMPLE_CONTENT=true.
 */
export const showSampleContent =
  process.env.NEXT_PUBLIC_SHOW_SAMPLE_CONTENT === "true" ||
  (process.env.VERCEL_ENV
    ? process.env.VERCEL_ENV !== "production"
    : process.env.NODE_ENV !== "production")

/** Filters out `sample: true` items when samples are hidden. */
export function visible<T extends { sample?: boolean }>(items: T[]): T[] {
  return showSampleContent ? items : items.filter((i) => !i.sample)
}
