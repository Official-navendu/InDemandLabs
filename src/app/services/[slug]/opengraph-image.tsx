import { notFound } from "next/navigation"

import { serviceDetails } from "@/data/service-details"
import { services } from "@/data/services"

import { ogContentType, ogSize, renderOgImage } from "@/lib/og"

export const size = ogSize
export const contentType = ogContentType
export const alt = "InDemand Labs service"

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }))
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const service = services.find((s) => s.slug === slug)
  if (!service) notFound()
  return renderOgImage({ eyebrow: service.name, title: serviceDetails[service.slug].headline })
}
