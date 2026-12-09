import { notFound } from "next/navigation"

import { getOpenRoles, getRole } from "@/lib/content"

import { ogContentType, ogSize, renderOgImage } from "@/lib/og"

export const size = ogSize
export const contentType = ogContentType
export const alt = "Open role at InDemand Labs"

export function generateStaticParams() {
  return getOpenRoles().map((r) => ({ slug: r.slug }))
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const role = getRole(slug)
  if (!role) notFound()
  return renderOgImage({
    eyebrow: `We're hiring · ${role.department}`,
    title: role.title,
    subtitle: `${role.location} · ${role.remote} · ${role.type}`,
  })
}
