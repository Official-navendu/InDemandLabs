import {
  Bot,
  CalendarDays,
  ChartNoAxesColumn,
  FileText,
  LayoutGrid,
  MessageCircle,
  Search,
  ShoppingBag,
  UserPlus,
  Users,
  Workflow,
} from "lucide-react"

import { cn } from "@/lib/utils"

const sidebar = [
  { label: "Overview", icon: LayoutGrid, active: true },
  { label: "Orders", icon: ShoppingBag },
  { label: "Customers", icon: Users },
  { label: "Automations", icon: Workflow },
  { label: "Reports", icon: ChartNoAxesColumn },
]

const stats = [
  { label: "Orders processed", value: "1,284", note: "+18%" },
  { label: "Hours saved", value: "46 h", note: "this week" },
  { label: "Avg. reply time", value: "2 min", note: "was 3 h" },
]

const bars = [34, 44, 40, 56, 52, 66, 74]

const activity = [
  { title: "Invoice INV-2041", detail: "Read, matched, synced to accounts", icon: FileText },
  { title: "New lead · website", detail: "Qualified and booked for Tue 4 pm", icon: UserPlus },
]

const bookings = [
  { title: "Consultation", status: "Confirmed", time: "09:30" },
  { title: "Follow-up", status: "Reminder sent", time: "11:00" },
  { title: "New patient", status: "Confirmed", time: "14:15" },
]

const card = "rounded-2xl border border-[#E7E2D4] bg-white"

/** Decorative product mock-up for the homepage hero: dashboard, chat, phone and a notification. */
export function HeroDashboard({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("relative select-none", className)}>
      {/* Deep-emerald stage with a dot grid */}
      <div className="absolute top-0 right-0 bottom-[14%] left-[14%] overflow-hidden rounded-[2rem] bg-[linear-gradient(150deg,#0B4A3A_0%,#0F6B52_55%,#2E7A4C_100%)]">
        <div className="absolute inset-0 bg-[radial-gradient(rgb(255_255_255/0.16)_1px,transparent_1.5px)] [background-size:14px_14px] [mask-image:linear-gradient(to_left,black,transparent_85%)]" />
        <div className="absolute -right-16 -bottom-16 size-64 rounded-full bg-[#D4A537]/25 blur-3xl" />
      </div>

      {/* WhatsApp notification */}
      <div
        className={cn(
          card,
          "absolute -top-5 right-[4%] z-20 hidden items-center gap-3 px-3.5 py-2.5 shadow-[0_16px_36px_-18px_rgb(10_38_32/0.45)] sm:flex",
        )}
      >
        <span className="grid size-9 place-items-center rounded-xl bg-[#E6F1EA] text-[#0F6B52]">
          <MessageCircle className="size-[1.125rem]" strokeWidth={2} />
        </span>
        <span>
          <span className="block text-[0.8125rem] font-semibold text-[#0A2620]">
            New booking via WhatsApp
          </span>
          <span className="block text-[0.6875rem] text-[#4F5D57]">
            Confirmed for Tue, 4:00 pm · just now
          </span>
        </span>
      </div>

      {/* Browser window */}
      <div className="relative z-10 mt-10 mr-[9%] overflow-hidden rounded-2xl border border-[#E7E2D4] bg-white shadow-[0_30px_70px_-35px_rgb(10_38_32/0.55)]">
        <div className="flex items-center gap-3 border-b border-[#EFEBE0] bg-[#FBFAF6] px-4 py-2.5">
          <span className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-[#FF5F57]" />
            <span className="size-2.5 rounded-full bg-[#FEBC2E]" />
            <span className="size-2.5 rounded-full bg-[#28C840]" />
          </span>
          <span className="flex flex-1 items-center gap-2 rounded-full bg-[#F3EFE4] px-3 py-1 font-mono text-[0.6875rem] text-[#4F5D57]">
            <Search className="size-3" />
            app.yourbusiness.com/overview
          </span>
        </div>

        <div className="grid sm:grid-cols-[9.5rem_1fr]">
          <ul className="hidden space-y-1 border-r border-[#EFEBE0] p-3 sm:block">
            {sidebar.map(({ label, icon: Icon, active }) => (
              <li
                key={label}
                className={cn(
                  "flex items-center gap-2 rounded-lg px-2.5 py-2 text-[0.75rem] text-[#0A2620]",
                  active && "bg-[#E6F1EA] font-semibold",
                )}
              >
                <Icon className="size-3.5 text-[#4F5D57]" strokeWidth={1.8} />
                {label}
              </li>
            ))}
          </ul>

          <div className="min-w-0 p-4">
            <div className="flex items-center justify-between">
              <span className="text-[0.9375rem] font-bold text-[#0A2620]">Overview</span>
              <span className="rounded-full border border-[#E7E2D4] px-2.5 py-0.5 text-[0.625rem] text-[#4F5D57]">
                This week
              </span>
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2">
              {stats.map((s) => (
                <div key={s.label} className="min-w-0 rounded-xl border border-[#EFEBE0] p-2.5">
                  <span className="block truncate text-[0.625rem] text-[#4F5D57]">{s.label}</span>
                  <span className="mt-0.5 block text-[0.9375rem] font-bold text-[#0A2620]">
                    {s.value}
                  </span>
                  <span className="block text-[0.5625rem] text-[#0F6B52]">{s.note}</span>
                </div>
              ))}
            </div>

            <div className="mt-2.5 rounded-xl border border-[#EFEBE0] p-3">
              <span className="text-[0.625rem] text-[#4F5D57]">Tasks automated per day</span>
              <div className="mt-2 flex h-20 items-end gap-2">
                {bars.map((h, i) => (
                  <span
                    key={i}
                    style={{ height: `${h}%` }}
                    className={cn(
                      "flex-1 rounded-t-[0.625rem]",
                      i === bars.length - 1 ? "bg-[#0F6B52]" : "bg-[#D5E8DC]",
                    )}
                  />
                ))}
              </div>
            </div>

            <ul className="mt-2.5 space-y-2">
              {activity.map(({ title, detail, icon: Icon }) => (
                <li
                  key={title}
                  className="flex items-center gap-3 rounded-xl bg-[#F6F4EC] px-3 py-2"
                >
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-white text-[#0A2620]">
                    <Icon className="size-3.5" strokeWidth={1.8} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[0.6875rem] font-semibold text-[#0A2620]">
                      {title}
                    </span>
                    <span className="block truncate text-[0.5625rem] text-[#4F5D57]">
                      {detail}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* AI assistant chat card */}
      <div
        className={cn(
          card,
          "relative z-20 -mt-14 ml-[-0.5rem] w-[16.5rem] p-3.5 shadow-[0_24px_50px_-24px_rgb(10_38_32/0.5)] sm:ml-[-1.5rem] sm:w-[17rem]",
        )}
      >
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2">
            <span className="grid size-7 place-items-center rounded-lg bg-[#0B4A3A] text-white">
              <Bot className="size-3.5" strokeWidth={2} />
            </span>
            <span className="text-[0.8125rem] font-semibold text-[#0A2620]">AI assistant</span>
          </span>
          <span className="flex items-center gap-1 rounded-full bg-[#E6F1EA] px-2 py-0.5 text-[0.625rem] font-semibold text-[#0F6B52]">
            <span className="size-1.5 rounded-full bg-[#0F6B52]" />
            Live
          </span>
        </div>
        <p className="mt-2.5 rounded-xl bg-[#F3EFE4] px-3 py-2 text-[0.6875rem] leading-relaxed text-[#0A2620]">
          Order #48213 arrives tomorrow by 2 pm. I&apos;ve added a ₹150 credit for the delay.
        </p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {["Courier checked", "CRM updated"].map((t) => (
            <span
              key={t}
              className="rounded-full border border-[#E7E2D4] px-2 py-0.5 text-[0.5625rem] text-[#4F5D57]"
            >
              ✓ {t}
            </span>
          ))}
        </div>
      </div>

      {/* Phone: today's bookings */}
      <div className="absolute right-0 bottom-[2%] z-20 hidden w-[11.25rem] rounded-[1.75rem] bg-[#0A2620] p-1.5 shadow-[0_30px_60px_-24px_rgb(10_38_32/0.6)] sm:block">
        <div className="rounded-[1.4rem] bg-white px-3 pt-2 pb-3">
          <span className="mx-auto block h-1 w-10 rounded-full bg-[#0A2620]/80" />
          <span className="mt-3 flex items-center gap-1.5 text-[0.75rem] font-semibold text-[#0A2620]">
            <CalendarDays className="size-3.5" strokeWidth={2} />
            Today&apos;s bookings
          </span>
          <ul className="mt-2.5 space-y-1.5">
            {bookings.map((b) => (
              <li
                key={b.title}
                className="flex items-start justify-between rounded-lg border border-[#E7E2D4] px-2 py-1.5"
              >
                <span>
                  <span className="block text-[0.6875rem] font-semibold text-[#0A2620]">
                    {b.title}
                  </span>
                  <span className="block text-[0.5625rem] text-[#0F6B52]">{b.status}</span>
                </span>
                <span className="font-mono text-[0.625rem] font-semibold text-[#0A2620]">
                  {b.time}
                </span>
              </li>
            ))}
          </ul>
          <span className="bg-brand-gradient mt-2.5 block rounded-full py-1.5 text-center text-[0.6875rem] font-semibold text-white">
            Book a slot
          </span>
        </div>
      </div>
    </div>
  )
}
