import {
  Building2,
  GraduationCap,
  HeartPulse,
  Landmark,
  Plane,
  Scale,
  ShoppingBag,
  Truck,
} from "lucide-react"

import type { IndustrySlug } from "@/data/industries"

export const industryIcons: Record<IndustrySlug, typeof HeartPulse> = {
  healthcare: HeartPulse,
  education: GraduationCap,
  "real-estate": Building2,
  fintech: Landmark,
  hospitality: Plane,
  logistics: Truck,
  "retail-d2c": ShoppingBag,
  "legal-services": Scale,
}
