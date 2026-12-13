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

// /compare/rock-paper-coin, built on the design system (tokens + shared
// components), as the other comparison pages are. Its feature table runs at
// the wide width with notes kept beside their marks.

const caslon = Libre_Caslon_Text({ variable: "--font-playfair", subsets: ["latin"], weight: ["400"], display: "swap" });
const dmSans = DM_Sans({ variable: "--font-dm-sans", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "Rock Paper Coin Alternative | Gatherwise vs Rock Paper Coin",
  description:
    "Looking for a Rock Paper Coin alternative? Compare features side-by-side. Rock Paper Coin handles proposals and payments, Gatherwise is an all-in-one software for event & wedding planners.",
  alternates: { canonical: "/compare/rock-paper-coin" },
};

const faqs = [
  {
    question: "Is Gatherwise a good Rock Paper Coin alternative?",
    answer:
      "If the paperwork is the only part of your process that lives in software, Rock Paper Coin does that job. Gatherwise suits planners who want the contracts and payments and the event they belong to in one place — timeline, budget, guest list, seating and vendor management on the same client record, rather than a second subscription bolted alongside.",
  },
  {
    question: "What does Gatherwise do that Rock Paper Coin doesn't?",
    answer:
      "Rock Paper Coin is built around documents moving between people: contracts out, invoices out, payments in. It has no timeline, budget, guest list or seating tool at any tier. Gatherwise has all four, plus task checklists with reminders and a native iOS and Android app — Rock Paper Coin is web-only.",
  },
  {
    question: "How does Gatherwise pricing compare to Rock Paper Coin?",
    answer:
      "Rock Paper Coin is cheaper on the sticker — around $41/mo against $59/mo for Gatherwise Professional — but every online payment it processes carries an added 2.5% fee, which on event-sized invoices is the larger number. Gatherwise starts at $29/mo. All figures as of mid-2026.",
  },
  {
    question: "How do I switch from Rock Paper Coin to Gatherwise?",
    answer:
      "Start the 14-day free trial and send your next proposal and invoice through Gatherwise while Rock Paper Coin sees out the contracts already signed in it. Build that event's timeline and seating chart in the same place and you'll know within one event whether it fits. You can cancel anytime.",
  },
];

const eventRows: EventCardRow[] = [
  { label: "Client contract & deposit", meta: "Signed · 50% in", done: true, icon: PH["signature"] },
  { label: "Vendor contracts", meta: "7 booked · 2 awaiting", icon: PH["address-book"] },
  { label: "Vendor payment schedule", meta: "Next due in 9 days", icon: PH["calendar-check"] },
  { label: "Run of show", meta: "42 items · shared live", icon: PH["clock-countdown"] },
  { label: "Floor plan & seating", meta: "180 guests · 18 tables", icon: PH["chair"] },
];

const differentiators = [
  {
    icon: "list-checks",
    title: "Vendor money on the same checklist as vendor work",
    body: "A florist's balance due and the hour they load in belong to one booking. Here they are — payment dates arrive as tasks, beside the run of show they support.",
  },
  {
    icon: "wallet",
    title: "The 2.5% is the number to compare",
    body: "Rock Paper Coin's subscription is the cheaper line item, but its added 2.5% processing fee scales with every deposit and balance you collect. On event-sized invoices that is the figure that decides it.",
  },
  {
    icon: "device-mobile",
    title: "Built for a ballroom, not a desk",
    body: "Native iOS and Android, for the hours when you are on your feet with a clipboard in one hand. Rock Paper Coin is web-only — fine for signing a contract, less so at 4pm on load-in day.",
  },
  {
    icon: "users-three",
    title: "Shaped for planners, not for everyone",
    body: "Serving photographers, florists and venues equally well means serving none of them specifically. Gatherwise makes the opposite trade: one trade, fitted properly.",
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

const rockPaperCoinPlan = [
  { label: "Leads & CRM", included: true },
  { label: "Proposals & contracts", included: true },
  { label: "Invoicing & payments", included: true },
  { label: "QuickBooks sync", included: true },
  { label: "Event timelines — not built in", included: false },
  { label: "Budget — not built in", included: false },
  { label: "Guests & seating — not built in", included: false },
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
          eyebrow="Gatherwise vs. Rock Paper Coin"
          title={
            <>
              <span className="muted">Rock Paper Coin</span> runs your payments.{" "}
              <span className="accent">Gatherwise</span> runs the whole event.
            </>
          }
          lede="Rock Paper Coin keeps your contracts and invoices tidy and moves money between you and your vendors. Gatherwise does that as well — and attaches every one of those documents to the event it belongs to, alongside the run of show, the budget, the guest list and the floor plan."
          action={{ label: "Start free trial", href: SIGNUP }}
          secondary={{ label: "See the full comparison", href: "#comparison" }}
          tagline="Effortless event planning starts here."
          card={{
            title: "Harper & Cole — one event",
            tag: "All in Gatherwise",
            rows: eventRows,
            chips: ["One login", "One client record", "Sold and planned in one place"],
          }}
        />

        <Section
          tone="linen"
          title="Paperwork in one place, or the event that paperwork is for?"
          lede="Every planner needs contracts signed and vendors paid. The question is whether those documents sit in a system of their own, or attached to the event they belong to."
        >
          <ComparePositioning
            us={{
              name: "Gatherwise",
              title: "Modern software + CRM for event and wedding planners",
              text: "Contracts and invoices are attached to an event here, not filed beside one. Book a vendor and the payment dates land on your checklist; open the run of show and the same vendor is already on it.",
              points: [
                "Proposals, contracts and online payments included",
                "Vendor payment dates surface as tasks, not reminders you set",
                "The run of show, floor plan and budget live in the same event",
              ],
            }}
            them={{
              name: "Rock Paper Coin",
              title: "A shared paperwork hub for the whole event industry",
              text: "One job, done cleanly: moving documents between the people on an event. Photographers, florists, venues and planners all work in it, which is the appeal — the vendor you are chasing may already have an account.",
              points: [
                "Strong proposals, contracts and Stripe-powered payments",
                "QuickBooks sync, and vendors on the platform already",
                "The documents, but not the event — no run of show, budget, guest list or floor plan",
              ],
            }}
          />
        </Section>

        <Section id="comparison" eyebrow="Feature by feature" title="Side by side, as of mid-2026.">
          <CompareTable
            caption="Gatherwise and Rock Paper Coin capabilities compared, grouped by area."
            columns={{ us: "Gatherwise", them: "Rock Paper Coin" }}
            inlineNotes
            groups={comparisonGroups.map((g) => ({
              title: g.title,
              rows: g.rows.map((r) => ({ capability: r.capability, detail: r.detail, us: r.gatherwise, them: r.rockPaperCoin })),
            }))}
          />
          <p className={s.tableNote}>
            Comparison reflects publicly available information as of mid-2026. Confirm all details before publish.
          </p>
        </Section>

        <Section tone="dark" eyebrow="Where Gatherwise wins" title="Four things that decide it, once the contract is signed.">
          <IconCards tone="dark" items={differentiators.map((d) => ({ icon: PH[d.icon], title: d.title, text: d.body }))} />
        </Section>

        <Section id="pricing" tone="linen" eyebrow="Pricing snapshot" title="Similar price. Very different amount of work covered.">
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
              plan: "Rock Paper Coin Premium",
              price: "$41",
              unit: "/mo",
              items: rockPaperCoinPlan,
              foot: "Plus a 2.5% fee on every payment processed. Sales & payments only — no event planning tools.",
            }}
            note="Rock Paper Coin looks cheaper on paper — but every online payment carries an added 2.5% processing fee, and there is no timeline, budget, guest list or seating tool at any tier. Gatherwise starts at $29/mo. All figures as of mid-2026."
          />
        </Section>

        <FaqAside
          id="faq"
          eyebrow="Common questions"
          title={
            <>
              Thinking about a <span className="muted">Rock Paper Coin</span> alternative?
            </>
          }
          lede="The four things planners ask us most before they move off Rock Paper Coin."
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
            items={others("rock-paper-coin").map((c) => ({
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
        note="Rock Paper Coin is a trademark of its respective owner; comparison based on publicly available information."
        links={[{ label: "Cookie settings", href: "#cookie-settings" }]}
        tagline="Effortless event planning starts here."
      />
      <CurrentYear />
      <SoftwareApplicationJsonLd />
      <BreadcrumbJsonLd slug="rock-paper-coin" name="Rock Paper Coin" />
    </div>
  );
}
