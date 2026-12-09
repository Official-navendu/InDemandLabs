import { industries } from "@/data/industries"
import { services } from "@/data/services"

export type NavLink = { label: string; href: string }

/** Top-level links shown after the Services and Industries mega-menus */
export const primaryNav: NavLink[] = [
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
]

export const serviceNav: NavLink[] = services.map((s) => ({
  label: s.name,
  href: `/services/${s.slug}`,
}))

export const footerNav = {
  services: serviceNav,
  industries: industries.map((i) => ({ label: i.name, href: `/industries/${i.slug}` })),
  company: [
    { label: "About", href: "/about" },
    { label: "Work", href: "/work" },
    { label: "Careers", href: "/careers" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],
  legal: [
    { label: "Privacy policy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
  ],
} satisfies Record<string, NavLink[]>
