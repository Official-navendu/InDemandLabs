import { ArrowUpRight } from "lucide-react"
import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { MDXContent } from "@/components/mdx/mdx-content"
import { Breadcrumbs } from "@/components/sections/page-hero"
import { JsonLd } from "@/components/seo/json-ld"
import { buttonVariants } from "@/components/ui/button"
import { siteConfig } from "@/config/site"
import { formatDate, getOpenRoles, getRole } from "@/lib/content"
import { jobPostingSchema, pageMetadata } from "@/lib/seo"

export function generateStaticParams() {
  return getOpenRoles().map((r) => ({ slug: r.slug }))
}

export async function generateMetadata({
  params,
}: PageProps<"/careers/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const role = getRole(slug)
  if (!role) return {}
  return pageMetadata({
    title: `${role.title} — Careers`,
    description: role.summary,
    path: `/careers/${slug}`,
  })
}

/**
 * Every valid slug is prerendered. 'navigation' keeps the whole route static and makes
 * an unknown slug resolve fully before responding, so `notFound()` returns a real HTTP
 * 404 rather than a soft 404. `instant = false` because params are read at the top.
 */
export const ensureStatic = "navigation"
export const instant = false

export default async function RolePage({ params }: PageProps<"/careers/[slug]">) {
  const { slug } = await params
  const role = getRole(slug)
  if (!role) notFound()

  const path = `/careers/${role.slug}`
  const applyHref = `mailto:${siteConfig.contact.careersEmail}?subject=${encodeURIComponent(
    `Application: ${role.title}`,
  )}`
  const facts = [
    { label: "Department", value: role.department },
    { label: "Location", value: `${role.location} · ${role.remote}` },
    { label: "Type", value: role.type },
    { label: "Experience", value: role.experience },
    ...(role.salary ? [{ label: "Salary", value: role.salary }] : []),
    { label: "Posted", value: formatDate(role.datePosted) },
  ]

  return (
    <>
      <article>
        <header className="border-b">
          <div className="container-page pt-10 pb-14 md:pt-14 md:pb-20">
            <Breadcrumbs
              items={[
                { name: "Careers", path: "/careers" },
                { name: role.title, path },
              ]}
            />
            <div className="mt-12 max-w-4xl md:mt-16">
              <p className="eyebrow mb-5">{role.department}</p>
              <h1 className="text-[2.4rem] leading-[1.05] font-medium sm:text-5xl lg:text-6xl">
                {role.title}
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
                {role.summary}
              </p>
              <a href={applyHref} className={buttonVariants({ size: "lg", className: "mt-8" })}>
                Apply for this role <ArrowUpRight aria-hidden />
              </a>
            </div>
          </div>
        </header>

        <div className="container-page grid gap-12 py-14 md:py-20 lg:grid-cols-12">
          <aside className="lg:sticky lg:top-24 lg:col-span-3 lg:self-start">
            <dl className="grid grid-cols-2 gap-5 lg:grid-cols-1">
              {facts.map((f) => (
                <div key={f.label}>
                  <dt className="eyebrow">{f.label}</dt>
                  <dd className="mt-1 text-sm">{f.value}</dd>
                </div>
              ))}
            </dl>
          </aside>
          <div className="min-w-0 lg:col-span-8 lg:col-start-5">
            <div className="prose-idl">
              <MDXContent code={role.body} />
            </div>
            <div className="theme-ink mt-14 max-w-[44rem] rounded-lg p-7 md:p-9">
              <p className="font-display text-2xl md:text-3xl">Interested?</p>
              <p className="mt-2 text-muted-foreground">
                Email your CV and portfolio or GitHub to{" "}
                <a href={applyHref} className="text-foreground underline underline-offset-4">
                  {siteConfig.contact.careersEmail}
                </a>
                . We reply to every application within a week.
              </p>
              <a href={applyHref} className={buttonVariants({ className: "mt-6" })}>
                Apply now <ArrowUpRight aria-hidden />
              </a>
            </div>
          </div>
        </div>
      </article>

      <JsonLd
        data={jobPostingSchema({
          title: role.title,
          summary: role.summary,
          path,
          datePosted: role.datePosted,
          validThrough: role.validThrough,
          type: role.type,
          remote: role.remote,
          location: role.location,
        })}
      />
    </>
  )
}
