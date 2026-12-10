import { industries } from "@/data/industries"
import { services, type ServiceSlug } from "@/data/services"

export type NavLink = { label: string; href: string }

export type HeaderServiceLink = {
  label: string
  href: string
  description: string
  iconSlug: ServiceSlug
}

export type HeaderIndustryLink = {
  label: string
  href: string
  description: string
}

export type HeaderCompanyItem = {
  label: string
  href: string
  description: string
  children?: readonly NavLink[]
}

export const headerServicesNav: readonly HeaderServiceLink[] = [
  {
    label: "AI & Intelligent Automation",
    href: "/services/ai-automation",
    description: "Intelligent AI agents, workflow automation and business process optimization.",
    iconSlug: "ai-automation",
  },
  {
    label: "Website Development",
    href: "/services/websites",
    description: "Modern, responsive and high-performance digital experiences.",
    iconSlug: "websites",
  },
  {
    label: "App Development",
    href: "/services/mobile-apps",
    description: "Scalable web and mobile applications built for growing businesses.",
    iconSlug: "mobile-apps",
  },
  {
    label: "Digital Marketing & Growth",
    href: "/services/digital-marketing",
    description: "SEO, AEO/GEO, performance marketing and digital growth strategies.",
    iconSlug: "digital-marketing",
  },
]

export const headerIndustriesNav: readonly HeaderIndustryLink[] = [
  {
    label: "Healthcare",
    href: "/industries/healthcare",
    description: "Patient portals, telehealth and clinical workflow automation.",
  },
  {
    label: "Education",
    href: "/industries/education",
    description: "LMS platforms, adaptive learning apps and admissions.",
  },
  {
    label: "Real Estate",
    href: "/industries/real-estate",
    description: "Property platforms, CRMs and intelligent lead routing.",
  },
  {
    label: "Fintech",
    href: "/industries/fintech",
    description: "Lending systems, payments, KYC flows and analytics.",
  },
  {
    label: "Travel & Hospitality",
    href: "/industries/hospitality",
    description: "Booking engines, guest apps and concierge automation.",
  },
  {
    label: "Logistics",
    href: "/industries/logistics",
    description: "Fleet visibility, dispatch tools and warehouse ops.",
  },
  {
    label: "Retail & D2C eCommerce",
    href: "/industries/retail-d2c",
    description: "Headless storefronts, loyalty and order orchestration.",
  },
  {
    label: "Legal Services",
    href: "/industries/legal-services",
    description: "Document intelligence, case intake and client portals.",
  },
]

export const headerLocationsNav: readonly NavLink[] = [
  { label: "USA", href: "/contact?region=usa" },
  { label: "UK", href: "/contact?region=uk" },
  { label: "Canada", href: "/contact?region=canada" },
  { label: "India", href: "/contact?region=india" },
]

export const headerCompanyNav: readonly HeaderCompanyItem[] = [
  {
    label: "About Us",
    href: "/about",
    description: "Learn about our mission, vision and approach.",
  },
  {
    label: "Portfolio & Case Studies",
    href: "/work",
    description: "Explore our projects, solutions and client success stories.",
  },
  {
    label: "Global Presence",
    href: "/global-presence",
    description: "Discover our presence across international markets.",
    children: headerLocationsNav,
  },
  {
    label: "Insights & Blogs",
    href: "/blog",
    description: "Explore ideas, industry insights and technology perspectives.",
  },
]

/** Top-level links shown after the Services mega-menu */
export const primaryNav: NavLink[] = [
  { label: "Industries", href: "/industries" },
  { label: "Work", href: "/work" },
  { label: "Pricing", href: "/engagement" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
]

export const serviceNav: NavLink[] = services.map((s) => ({
  label: s.name,
  href: `/services/${s.slug}`,
}))

export const footerNav = {
  services: headerServicesNav.map((s) => ({ label: s.label, href: s.href })),
  industries: industries.map((i) => ({ label: i.name, href: `/industries/${i.slug}` })),
  company: [
    { label: "About Us", href: "/about" },
    { label: "Our Work", href: "/work" },
    { label: "Global Presence", href: "/global-presence" },
    { label: "Engagement & Pricing", href: "/engagement" },
    { label: "Insights & Blogs", href: "/blog" },
  ],
  legal: [
    { label: "Terms & Conditions", href: "/terms-and-conditions" },
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Cookie Policy", href: "/cookie-policy" },
    { label: "Responsible AI Policy", href: "/responsible-ai-policy" },
  ],
} satisfies Record<string, NavLink[]>
