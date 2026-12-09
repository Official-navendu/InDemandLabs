/**
 * Illustrative agent runs for the home-page demo. These show the *kind* of work an
 * agent does — they are not claims about a specific client's results.
 */
export type AgentDemo = {
  id: string
  label: string
  agent: string
  input: { from: string; body: string }
  steps: { tool: string; text: string }[]
  output: string
  before: string
  after: string
}

export const agentDemos: AgentDemo[] = [
  {
    id: "support",
    label: "Support agent",
    agent: "support-agent",
    input: {
      from: "Customer email · 09:41",
      body: "Hi, I was charged twice for my March subscription. Can you refund the extra one?",
    },
    steps: [
      { tool: "Billing API", text: "Found 2 charges of ₹1,499 on 3 Mar, 4 seconds apart" },
      { tool: "Policy check", text: "Duplicate charge → refund allowed without approval" },
      { tool: "Payments", text: "Refund of ₹1,499 issued to card ending 4242" },
      { tool: "Helpdesk", text: "Ticket tagged billing/duplicate and closed" },
    ],
    output:
      "Sorry about that! You were charged twice on 3 March. I've refunded the extra ₹1,499 — it'll reach your card in 3–5 working days.",
    before: "~12 min per ticket",
    after: "~20 sec, human-reviewed",
  },
  {
    id: "invoices",
    label: "Invoice agent",
    agent: "ap-agent",
    input: {
      from: "accounts@ inbox · 11:02",
      body: "Attachment: Invoice_0423.pdf (scanned, 3 pages) from Sharma Packaging Pvt Ltd",
    },
    steps: [
      { tool: "Document AI", text: "Read 3 pages · extracted 14 fields and 9 line items" },
      { tool: "ERP lookup", text: "Matched PO-2291 · quantities and prices agree" },
      { tool: "GST check", text: "GSTIN valid · tax totals reconcile to the rupee" },
      { tool: "Accounting", text: "Bill drafted and queued for Friday's payment run" },
    ],
    output: "Invoice 0423 matched to PO-2291 and queued for payment. No exceptions found.",
    before: "~15 min per invoice",
    after: "~30 sec, exceptions flagged",
  },
  {
    id: "leads",
    label: "Sales agent",
    agent: "sdr-agent",
    input: {
      from: "Website form · 16:18",
      body: "We're a 40-person logistics firm looking to automate our quoting. Budget approved for Q3.",
    },
    steps: [
      { tool: "Enrichment", text: "Company found · logistics · 40–60 staff · Mumbai" },
      { tool: "Scoring", text: "Fit 86/100 · budget and timeline confirmed" },
      { tool: "CRM", text: "Deal created in pipeline “AI projects” · owner assigned" },
      { tool: "Calendar", text: "Offered 3 slots · booked Tuesday 4:00 pm IST" },
    ],
    output:
      "Thanks! I've booked you in with our AI lead for Tuesday at 4 pm IST and sent a short questionnaire to make the call count.",
    before: "Next-day reply",
    after: "Under a minute, 24/7",
  },
]
