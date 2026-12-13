import type { Metadata } from "next";
import Link from "next/link";
import { DM_Sans, Libre_Caslon_Text } from "next/font/google";
import { comparisonGroups } from "./comparison-data";
import { others } from "../competitors";
import { BreadcrumbJsonLd, SoftwareApplicationJsonLd } from "../jsonld";
import CurrentYear from "../../index_new/CurrentYear";
import { SIGNUP, DEMO } from "../../index_new/content";
import { PH } from "../../index_new/featureIcons";
import { SimpleHeader } from "../../components/marketing/SimpleHeader";
import { SimpleFooter } from "../../components/marketing/SimpleFooter";
import { Section } from "../../components/marketing/Section";
import { CompareHero, type EventCardRow } from "../../components/marketing/CompareHero";
import { ComparePositioning } from "../../components/marketing/ComparePositioning";
import { CompareTable } from "../../components/marketing/CompareTable";
import { IconCards } from "../../components/marketing/IconCards";
import { PriceCompare } from "../../components/marketing/PriceCompare";
import { FaqAside } from "../../components/marketing/FaqAside";
import { CardGrid } from "../../components/marketing/CardGrid";
import { CtaBand } from "../../components/marketing/CtaBand";
import s from "./page.module.css";

// /compare/planning-pod, built on the design system (tokens + shared
// components), as the HoneyBook, Aisle Planner and Harpsen pages are.

const caslon = Libre_Caslon_Text({ variable: "--font-playfair", subsets: ["latin"], weight: ["400"], display: "swap" });
const dmSans = DM_Sans({ variable: "--font-dm-sans", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "Planning Pod Alternative | Gatherwise vs Planning Pod",
  description:
    "Looking for a Planning Pod alternative? Compare features side-by-side. Planning Pod serves venues, caterers and planners alike, Gatherwise is built specifically for event & wedding planners.",
  alternates: { canonical: "/compare/planning-pod" },
};

const faqs = [
  {
    question: "Is Gatherwise a good Planning Pod alternative?",
    answer:
      "If you are a planner rather than a venue or a caterer, it is worth a look. Planning Pod spreads one toolset across venues, caterers and planners, so a good part of what you pay for is built for somebody else's workflow. Gatherwise builds for planners only — the same core jobs, without the venue-and-catering scaffolding around them, at a materially lower price.",
  },
  {
    question: "What does Gatherwise do that Planning Pod doesn't?",
    answer:
      "The clearest gap is mobile: Gatherwise ships a native iOS and Android app for event day, where Planning Pod is web-based. Beyond that, Gatherwise keeps leads, proposals, contracts and invoicing on the same client record as the timeline, budget, guest list and seating chart, so nothing is re-entered between the sale and the event.",
  },
  {
    question: "How does Gatherwise pricing compare to Planning Pod?",
    answer:
      "Gatherwise Professional covers up to 40 events at a time for $59/mo. Planning Pod's nearest equivalent tier — Enterprise 50 — runs $159/mo, and its entry tier is around $59/mo billed yearly for far fewer events. Gatherwise starts at $29/mo overall. All figures as of mid-2026.",
  },
  {
    question: "How do I switch from Planning Pod to Gatherwise?",
    answer:
      "Start the 14-day free trial and set up your next event in Gatherwise while Planning Pod finishes the ones already running. Most planners find a single event is enough to tell whether the workflow fits. You can cancel anytime.",
  },
];

const eventRows: EventCardRow[] = [
  { label: "Day-of timeline", meta: "38 items · shared live", icon: PH["clock-countdown"] },
  { label: "Task checklist", meta: "9 due this week", icon: PH["list-checks"] },
  { label: "Budget", meta: "$84,200 tracked", icon: PH["wallet"] },
  { label: "Guest list & seating", meta: "180 guests · 18 tables", icon: PH["chair"] },
  { label: "Proposal, contract & invoices", meta: "Paid", done: true, icon: PH["receipt"] },
];

const differentiators = [
  {
    icon: "clipboard-text",
    title: "Built for one job, not five",
    body: "Planning Pod spreads 80+ tools across venues, caterers and planners. Every screen in Gatherwise assumes one thing: you're a planner running client events.",
  },
  {
    icon: "bell-ringing",
    title: "Tasks that chase you",
    body: "@mentions, comments, push and due-date reminders keep the six weeks before a wedding from slipping — Planning Pod's checklists don't notify your team the same way.",
  },
  {
    icon: "device-mobile",
    title: "A real app, not a bookmark",
    body: "Planning Pod runs in a mobile browser only — no iOS or Android app. Gatherwise gives you a native app built for the one place it matters most: standing in a ballroom on event day.",
  },
  {
    icon: "magic-wand",
    title: "AI-assisted proposals",
    body: "Draft a polished proposal in minutes with AI assistance — a step Planning Pod's proposal builder doesn't include.",
  },
];

const gatherwisePlan = [
  "Leads & CRM",
  "Proposals & contracts",
  "Invoicing & payments",
  "Event timelines",
  "Tasks & notifications",
  "Budget",
  "Guests & seating",
];

const planningPodPlan = [
  { label: "CRM & lead pipeline", included: true },
  { label: "Proposals & contracts", included: true },
  { label: "Invoicing & payments", included: true },
  { label: "Timelines & checklists", included: true },
  { label: "Budget, guests & seating", included: true },
  { label: "Native mobile app — not included", included: false },
  { label: "AI-assisted proposals — not included", included: false },
];

export default function Page() {
  return (
    <div className={`${caslon.variable} ${dmSans.variable} ${s.page}`} data-theme="gatherwise">
      <SimpleHeader
        section="Comparison"
        links={[
          { label: "Feature table", href: "#comparison" },
          { label: "All comparisons", href: "/compare" },
          { label: "Pricing", href: "#pricing" },
        ]}
        action={{ label: "Start free trial", href: SIGNUP }}
      />

      <main>
        <CompareHero
          eyebrow="Gatherwise vs. Planning Pod"
          title={
            <>
              <span className="accent">Gatherwise</span>{" "}
              is built for exactly one kind of business: event and wedding planners.
            </>
          }
          lede="Planning Pod is a broad, 20+ tool platform built to serve venues, caterers and planners alike — floor plans, BEOs, CRM and more. Gatherwise covers the same planning ground with software shaped around one job only: how event and wedding planners actually run their business, with a native app in your pocket on event day."
          action={{ label: "Start free trial", href: SIGNUP }}
          secondary={{ label: "See the full comparison", href: "#comparison" }}
          tagline="Effortless event planning starts here."
          card={{
            title: "Harper & Cole — one event",
            tag: "All in Gatherwise",
            rows: eventRows,
            chips: ["One login", "One client record", "Native app on event day"],
          }}
        />

        <Section
          tone="linen"
          title="Gatherwise is built for planners. Planning Pod is built for everyone."
          lede="Neither approach is wrong. It comes down to whether you want a platform flexible enough for venues and caterers too, or software shaped around your work alone."
        >
          <ComparePositioning
            us={{
              name: "Gatherwise",
              title: "Modern software + CRM for event and wedding planners",
              text: "Built for planners, on purpose. Leads, proposals, contracts and invoicing sit on the same client record as the timeline, budget, guests and seating — with a native app for event day, not just a mobile browser.",
              points: [
                "Every planning and sales tool a planner needs, nothing built for venues or caterers",
                "Native iOS and Android app — not just a responsive website",
                "AI-assisted proposals and automatic task reminders",
              ],
            }}
            them={{
              name: "Planning Pod",
              title: "An established, do-everything platform for the events industry",
              text: "Over a decade serving venues, caterers, non-profits and planners alike, with 20+ tools spanning floor plans, BEOs, CRM and event management. Real breadth, built to flex across very different kinds of businesses.",
              points: [
                "80+ features spanning venues, catering and event planning",
                "Unlimited users included on every plan",
                "No native mobile app — browser access only, even on a phone",
              ],
            }}
          />
        </Section>

        <Section id="comparison" width="narrow" eyebrow="Feature by feature" title="Side by side, as of mid-2026.">
          <CompareTable
            caption="Gatherwise and Planning Pod capabilities compared, grouped by area."
            columns={{ us: "Gatherwise", them: "Planning Pod" }}
            groups={comparisonGroups.map((g) => ({
              title: g.title,
              rows: g.rows.map((r) => ({ capability: r.capability, detail: r.detail, us: r.gatherwise, them: r.planningPod })),
            }))}
          />
          <p className={s.tableNote}>
            Comparison reflects publicly available information as of mid-2026. Confirm all details before publish.
          </p>
        </Section>

        <Section tone="dark" eyebrow="Where Gatherwise wins" title="Four differences you will feel in an ordinary week.">
          <IconCards tone="dark" items={differentiators.map((d) => ({ icon: PH[d.icon], title: d.title, text: d.body }))} />
        </Section>

        <Section id="pricing" tone="linen" eyebrow="Pricing snapshot" title="More capacity, higher price at Planning Pod's scale.">
          <PriceCompare
            scenario="A planner running 30 events a year"
            us={{
              plan: "Gatherwise Professional",
              price: "$59",
              unit: "/mo",
              items: gatherwisePlan.map((label) => ({ label, included: true })),
              foot: "Up to 40 events at a time. One subscription, one login.",
            }}
            them={{
              plan: "Planning Pod Enterprise 50",
              price: "$159",
              unit: "/mo",
              items: planningPodPlan,
              foot: "Up to 50 events at a time, billed monthly. Entry tier starts at $59/mo (billed yearly) for far fewer events.",
            }}
            note="Gatherwise Professional covers up to 40 events at $59/mo, while Planning Pod's nearest tier — Enterprise 50 — runs $159/mo. Gatherwise starts at $29/mo overall. All figures as of mid-2026."
          />
        </Section>

        <FaqAside
          id="faq"
          eyebrow="Common questions"
          title={
            <>
              Thinking about a <span className="muted">Planning Pod</span> alternative?
            </>
          }
          lede="The four things planners ask us most before they move off Planning Pod."
          faqs={faqs}
        />

        <Section
          tone="linen"
          eyebrow="Other comparisons"
          title="Weighing up more than one tool?"
          lede="Most planners shortlist two or three before they switch. Here is how Gatherwise stacks up against the rest of them."
        >
          <CardGrid
            headingLevel={3}
            items={others("planning-pod").map((c) => ({
              href: `/compare/${c.slug}`,
              label: c.category,
              title: (
                <>
                  Gatherwise <span className={s.vs}>vs</span> {c.name}
                </>
              ),
              text: c.summary,
              cta: `${c.name} alternative`,
            }))}
          />
          <p className={s.moreAll}>
            Or see{" "}
            <Link href="/compare" className={s.inlineLink}>
              every Gatherwise comparison in one place
            </Link>
            .
          </p>
        </Section>

        <CtaBand
          title="Start your free trial"
          text="Effortless event planning starts here. Bring one live event over and see how it feels."
          action={{ label: "Start free trial", href: SIGNUP }}
          secondary={{ label: "Talk to a human first", href: DEMO }}
          note="Cancel anytime"
        />
      </main>

      <SimpleFooter
        owner="Gatherwise, Inc."
        note="Planning Pod is a trademark of its respective owner; comparison based on publicly available information."
        links={[{ label: "Cookie settings", href: "#cookie-settings" }]}
        tagline="Effortless event planning starts here."
      />
      <CurrentYear />
      <SoftwareApplicationJsonLd />
      <BreadcrumbJsonLd slug="planning-pod" name="Planning Pod" />
    </div>
  );
}
