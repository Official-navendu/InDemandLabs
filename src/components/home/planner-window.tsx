import { SectionHeader } from "@/components/sections/section-header"
import { cn } from "@/lib/utils"

import { ProjectPlanner } from "./project-planner"

/** The project planner, presented as an app window on a navy stage. */
export function PlannerWindow({ className }: { className?: string }) {
  return (
    <section
      id="planner"
      aria-labelledby="planner-title"
      className={cn("scroll-mt-28 py-20 md:py-28", className)}
    >
      <div className="container-page">
        <SectionHeader
          id="planner-title"
          eyebrow="Project planner"
          title={
            <>
              What are you <em>building?</em>
            </>
          }
          intro="Pick a project type and scope to see how a typical build is phased, who's on the team and what it usually costs."
        />
        <div className="theme-ink mt-12 overflow-hidden rounded-[2rem] border border-[#1C4A3D] shadow-[0_50px_100px_-50px_rgb(10_38_32/0.8)]">
          <div className="flex items-center gap-2 border-b border-[#1C4A3D] px-5 py-3.5">
            <span className="size-3 rounded-full bg-[#D9B45A]/70" />
            <span className="size-3 rounded-full bg-[#8FE0BF]/70" />
            <span className="size-3 rounded-full bg-[#0F6B52]" />
            <span className="mx-auto rounded-full bg-white/[0.06] px-4 py-1 font-mono text-xs text-muted-foreground">
              planner.indemandlabs.com
            </span>
            <span className="w-[3.75rem]" />
          </div>
          <div className="p-5 md:p-8 lg:p-10">
            <ProjectPlanner />
          </div>
        </div>
      </div>
    </section>
  )
}
