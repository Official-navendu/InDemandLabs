"use client"

import { ChevronDown } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

import type { NavLink } from "@/config/navigation"
import { cn } from "@/lib/utils"

type FooterGroup = {
  id: string
  title: string
  links: readonly NavLink[]
}

/** Mobile-only accordion groups for Company, Services, and Industries (closed by default). */
export function FooterMobileAccordions({ groups }: { groups: readonly FooterGroup[] }) {
  const [openId, setOpenId] = useState<string | null>(null)

  return (
    <div className="divide-y divide-[#1C4A3D] border-y border-[#1C4A3D] md:hidden">
      {groups.map((grp) => {
        const isOpen = openId === grp.id
        const panelId = `footer-acc-${grp.id}`
        return (
          <div key={grp.id}>
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenId((prev) => (prev === grp.id ? null : grp.id))}
              className="flex w-full cursor-pointer items-center justify-between py-3.5 text-left text-sm font-bold text-[#F7F5EE] transition-colors hover:text-[#F0C75E]"
            >
              <span>{grp.title}</span>
              <ChevronDown
                aria-hidden
                className={cn(
                  "size-4 text-[#B4C4BC] transition-transform duration-200",
                  isOpen && "rotate-180 text-[#F0C75E]",
                )}
              />
            </button>
            <div
              id={panelId}
              className={cn(
                "grid transition-[grid-template-rows,opacity] duration-200 ease-out",
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
              )}
            >
              <div className="overflow-hidden">
                <ul className="space-y-2.5 pb-4">
                  {grp.links.map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        tabIndex={isOpen ? 0 : -1}
                        className="block py-0.5 text-sm font-medium text-[#B4C4BC] transition-colors hover:text-[#F0C75E]"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
