// Copy for /compare/honeybook and its design-options page.
import { PH } from "../../index_new/featureIcons";

export const faqs = [
  {
    question:
      "Is Gatherwise a good HoneyBook alternative for event and wedding planners?",
    answer:
      "It comes down to what you need after the contract is signed. HoneyBook is a capable clientflow CRM — leads, proposals, contracts, invoicing and payments — and Gatherwise covers that same ground. The difference is that Gatherwise keeps going into the event itself: day-of timelines, task checklists, budgets, guest lists, seating charts and vendor management all sit on the same client record. If HoneyBook is handling your sales but you still run the actual event out of spreadsheets, that gap is what Gatherwise is for.",
  },
  {
    question:
      "What does Gatherwise do that HoneyBook doesn't?",
    answer:
      "Everything on the planning side. Drag-and-drop day-of timelines with reusable templates and a live share URL for vendors, task checklists with @mentions and due-date reminders, budget tracking, guest lists and RSVPs, seating charts and floor plans, and vendor management with vendor payments that appear on the checklist. HoneyBook is built for service businesses of every kind, so none of that is in its scope.",
  },
  {
    question:
      "How does Gatherwise pricing compare to HoneyBook?",
    answer:
      "Gatherwise starts at $29/mo, and the Professional plan is $59/mo for up to 40 events at a time. HoneyBook runs roughly $29–$109/mo depending on plan. The two land within about $10 a month of each other — the real difference is how many other subscriptions you are still paying for alongside. All figures as of mid-2026.",
  },
  {
    question:
      "How do I switch from HoneyBook to Gatherwise?",
    answer:
      "Most planners don't move everything at once. Start the 14-day free trial, run your next event end to end in Gatherwise while HoneyBook finishes the work already in flight, then move the rest across between seasons. You can cancel anytime.",
  },
];

export const eventRows = [
  { label: "Lead, proposal & contract", meta: "Signed", icon: PH["signature"] },
  { label: "Invoices & payments", meta: "Paid", done: true, icon: PH["receipt"] },
  { label: "Day-of timeline", meta: "42 items · shared live", icon: PH["clock-countdown"] },
  { label: "Budget", meta: "$84,200 tracked", icon: PH["wallet"] },
  { label: "Guest list & seating", meta: "180 guests · 18 tables", icon: PH["chair"] },
];

export const differentiators = [
  {
    title: "It doesn't stop at the contract",
    body: "HoneyBook takes a client from inquiry to signed and paid, then hands off. Gatherwise carries that same client into the timeline, budget, guest list and seating chart.",
  },
  {
    title: "Event tools HoneyBook doesn't have",
    body: "Timelines, budget tracking, guest lists, RSVPs and seating charts are core features here — not something you bolt on with a second subscription.",
  },
  {
    title: "One client record, end to end",
    body: "The lead who signs the proposal is the same record whose seating chart you build. Nothing gets re-entered into a separate planning tool.",
  },
  {
    title: "Purpose-built for planners",
    body: "HoneyBook serves interior designers, web designers and independent consultants alike. Gatherwise is shaped around one job: how event and wedding planners actually work.",
  },
];

// Same order as honeybookPlan so the two cards line up row for row;
// Gatherwise's extra area (tasks & notifications) closes the list.
export const gatherwisePlan = [
  "Leads & CRM",
  "Proposals & contracts",
  "Invoicing & payments",
  "Scheduling & automations",
  "Event timelines",
  "Budget",
  "Guests & seating",
  "Tasks & notifications",
];

export const honeybookPlan = [
  { label: "Leads & CRM", included: true },
  { label: "Proposals & contracts", included: true },
  { label: "Invoicing & payments", included: true },
  { label: "Scheduling & automations", included: true },
  { label: "Event timelines — not built in", included: false },
  { label: "Budget — not built in", included: false },
  { label: "Guests & seating — not built in", included: false },
];

