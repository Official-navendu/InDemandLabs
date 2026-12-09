import { Bot, Cloud, Globe, LayoutDashboard, PenTool, Smartphone, TrendingUp } from "lucide-react"

import type { ServiceSlug } from "@/data/services"

export const serviceIcons: Record<ServiceSlug, typeof Bot> = {
  "web-apps-saas": LayoutDashboard,
  "ai-automation": Bot,
  websites: Globe,
  "mobile-apps": Smartphone,
  "ui-ux-design": PenTool,
  "digital-marketing": TrendingUp,
  "cloud-devops": Cloud,
}
