/**
 * Example solution plans ("blueprints"). These are NOT client case studies: they show
 * how we'd approach a typical problem, with every figure an estimate whose assumption is
 * stated. They are safe to show in production. Edit freely.
 */
export type Blueprint = {
  id: string
  industry: string
  title: string
  planFor: string
  problem: string
  build: string[]
  firstValue: string
  hoursBack: string
  value: string
  assumption: string
}

export const blueprints: Blueprint[] = [
  {
    id: "clinics",
    industry: "Healthcare",
    title: "Appointments and follow-ups that run themselves",
    planFor: "A 5-clinic chain with 12 front-desk staff",
    problem: "Phones ring all day, patients miss appointments and follow-ups live in a notebook.",
    build: [
      "Online booking with WhatsApp reminders",
      "Patient app for reports and refills",
      "AI assistant for timing, fees and FAQs",
      "Staff dashboard across all clinics",
    ],
    firstValue: "6–8 weeks",
    hoursBack: "5,760 h",
    value: "₹20L",
    assumption: "Assumes 12 staff each save 10 hours a week at ₹350 an hour.",
  },
  {
    id: "d2c",
    industry: "Retail & D2C",
    title: "A store that answers customers at any hour",
    planFor: "A D2C brand handling 3,000 orders a month",
    problem:
      "Three people spend most of the day answering “where's my order?” and stock questions.",
    build: [
      "Fast storefront on Shopify or Next.js",
      "AI support agent linked to orders and courier",
      "Inventory sync across store and marketplaces",
    ],
    firstValue: "8 weeks",
    hoursBack: "3,456 h",
    value: "₹10L",
    assumption:
      "Assumes 3 support staff and 60% of questions answered automatically, at ₹300 an hour.",
  },
  {
    id: "fleet",
    industry: "Logistics",
    title: "Dispatch without the spreadsheet chaos",
    planFor: "A 40-truck fleet with 4 coordinators",
    problem: "Loads, drivers and proofs of delivery are tracked across calls, Excel and WhatsApp.",
    build: [
      "Dispatch board with live truck status",
      "Driver app with photo proof of delivery",
      "Invoices generated from completed trips",
    ],
    firstValue: "10 weeks",
    hoursBack: "2,304 h",
    value: "₹9L",
    assumption: "Assumes 4 coordinators each save 12 hours a week at ₹400 an hour.",
  },
  {
    id: "invoices",
    industry: "Finance & admin",
    title: "Invoices that enter themselves",
    planFor: "A distributor processing 2,000 invoices a month",
    problem: "Every supplier invoice is retyped into the accounts system by hand.",
    build: [
      "Document AI that reads invoices and POs",
      "Automatic entry into Tally or Zoho Books",
      "Exceptions flagged for a person to approve",
    ],
    firstValue: "6 weeks",
    hoursBack: "2,400 h",
    value: "₹8L",
    assumption: "Assumes 6 minutes saved per invoice at ₹350 an hour.",
  },
]
