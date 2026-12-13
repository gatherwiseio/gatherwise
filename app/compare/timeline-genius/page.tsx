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

// /compare/timeline-genius, built on the design system (tokens + shared
// components), as the other comparison pages are.

const caslon = Libre_Caslon_Text({ variable: "--font-playfair", subsets: ["latin"], weight: ["400"], display: "swap" });
const dmSans = DM_Sans({ variable: "--font-dm-sans", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "Timeline Genius Alternative | Gatherwise vs Timeline Genius",
  description:
    "Looking for a Timeline Genius alternative? Compare features side-by-side. Timeline Genius runs timelines, Gatherwise is an all-in-one software for event & wedding planners.",
  alternates: { canonical: "/compare/timeline-genius" },
};

const faqs = [
  {
    question: "Is Gatherwise a good Timeline Genius alternative?",
    answer:
      "Yes, provided you want more than timelines. Timeline Genius has spent more than a decade on one job and does it well. Gatherwise matches it on the timeline itself — drag-and-drop build, reusable templates, a live share URL for vendors — and then adds the rest of the business: CRM, proposals, contracts, invoicing, budgets, guest lists and seating. If the timeline is genuinely the only part of your process that needs software, Timeline Genius is a fine tool to stay on.",
  },
  {
    question: "What does Gatherwise do that Timeline Genius doesn't?",
    answer:
      "Everything either side of the timeline. Leads and client CRM, proposals and contracts, invoicing and online payments, budget tracking, guest lists and RSVPs, seating charts and floor plans, vendor management, and a native iOS and Android app. Timeline Genius leaves each of those to a separate subscription.",
  },
  {
    question: "How does Gatherwise pricing compare to Timeline Genius?",
    answer:
      "They are close to level: Gatherwise Professional is $59/mo for up to 40 events at a time, and Timeline Genius Unlimited is $54.95/mo (or $194.95 for five events). Within about $4 a month, the question is how many other tools you are still paying for around it. Gatherwise starts at $29/mo. All figures as of mid-2026.",
  },
  {
    question: "How do I switch from Timeline Genius to Gatherwise?",
    answer:
      "Start the 14-day free trial and rebuild one upcoming timeline in Gatherwise — then save it as a template so the next one takes minutes. Run it alongside Timeline Genius for an event or two before you decide. You can cancel anytime.",
  },
];

const eventRows: EventCardRow[] = [
  { label: "Day-of timeline", meta: "42 items · shared live", icon: PH["clock-countdown"] },
  { label: "Task checklist", meta: "9 due this week", icon: PH["list-checks"] },
  { label: "Budget", meta: "$84,200 tracked", icon: PH["wallet"] },
  { label: "Guest list & seating", meta: "180 guests · 18 tables", icon: PH["chair"] },
  { label: "Proposal, contract & invoices", meta: "Paid", done: true, icon: PH["receipt"] },
];

const differentiators = [
  {
    icon: "calendar-check",
    title: "The whole event, not just the day",
    body: "Budget, guest list, seating and vendor payments live beside the timeline — so you stop stitching four tools together for one wedding.",
  },
  {
    icon: "signature",
    title: "Sales tools included",
    body: "Leads, proposals, contracts and invoicing are part of the same subscription. Timeline Genius leaves that to a separate CRM.",
  },
  {
    icon: "device-mobile",
    title: "A real mobile app",
    body: "Native iOS and Android, built for the one place it matters most: standing in a ballroom on event day with your hands full.",
  },
  {
    icon: "bell-ringing",
    title: "Tasks that chase you",
    body: "@mentions, comments, push and due-date reminders keep the six weeks before a wedding from slipping — not just the twelve hours of it.",
  },
];

const gatherwisePlan = [
  "Timelines",
  "Tasks & notifications",
  "Budget",
  "Guests & seating",
  "CRM & lead inquiries",
  "Proposals & contracts",
  "Invoicing & payments",
];

const timelineGeniusPlan = [
  { label: "Timelines", included: true },
  { label: "Checklists", included: true },
  { label: "Budget — buy elsewhere", included: false },
  { label: "Guests & seating — buy elsewhere", included: false },
  { label: "CRM & lead inquiries — buy elsewhere", included: false },
  { label: "Proposals & contracts — buy elsewhere", included: false },
  { label: "Invoicing & payments — buy elsewhere", included: false },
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
          eyebrow="Gatherwise vs. Timeline Genius"
          title={
            <>
              <span className="muted">Timeline Genius</span> runs your timeline.{" "}
              <span className="accent">Gatherwise</span> runs the whole business.
            </>
          }
          lede="Timeline Genius does one thing and does it well: event timelines and checklists. Gatherwise covers that same ground and everything around it — tasks, budgets, guests, seating, proposals and invoicing — in one place."
          action={{ label: "Start free trial", href: SIGNUP }}
          secondary={{ label: "See the full comparison", href: "#comparison" }}
          tagline="Effortless event planning starts here."
          card={{
            title: "Harper & Cole — one event",
            tag: "All in Gatherwise",
            rows: eventRows,
            chips: ["One login", "One client record", "Export entire event"],
          }}
        />

        <Section
          tone="linen"
          title="A timeline tool, or the whole planning platform."
          lede="Neither approach is wrong. It comes down to whether the timeline is the only part of your process that needs software."
        >
          <ComparePositioning
            us={{
              name: "Gatherwise",
              title: "Modern software + CRM for event and wedding planners",
              text: "Built for planners, on purpose. Timelines, tasks, budgets, guests, seating, proposals and invoicing all sit on the same client record — so nothing is re-entered twice.",
              points: [
                "Timelines as strong as a dedicated timeline tool",
                "Planning tools and CRM in one place",
                "A native iOS and Android app for event day",
              ],
            }}
            them={{
              name: "Timeline Genius",
              title: "A focused, well-made tool for wedding day timelines",
              text: "Ten-plus years of doing one job properly: detailed day-of runsheets, vendor-specific views, bulk time shifting and day-of text reminders. Planners who love it, love it for good reason.",
              points: [
                "Timelines and checklists, deeply developed",
                "Vendor rolodex and day-of text reminders",
                "No CRM, budgets, guests or seating — pair it with other tools",
              ],
            }}
          />
        </Section>

        <Section id="comparison" width="narrow" eyebrow="Feature by feature" title="Side by side, as of mid-2026.">
          <CompareTable
            caption="Gatherwise and Timeline Genius capabilities compared, grouped by area."
            columns={{ us: "Gatherwise", them: "Timeline Genius" }}
            groups={comparisonGroups.map((g) => ({
              title: g.title,
              rows: g.rows.map((r) => ({ capability: r.capability, detail: r.detail, us: r.gatherwise, them: r.timelineGenius })),
            }))}
          />
          <p className={s.tableNote}>
            Comparison reflects publicly available information as of mid-2026. Confirm all details before publish.
          </p>
        </Section>

        <Section tone="dark" eyebrow="Where Gatherwise wins" title="Four differences you will feel in an ordinary week.">
          <IconCards tone="dark" items={differentiators.map((d) => ({ icon: PH[d.icon], title: d.title, text: d.body }))} />
        </Section>

        <Section
          width="narrow"
          align="center"
          eyebrow="Where Timeline Genius may fit better"
          title="We would rather you pick the right tool than pick us."
          lede="If the timeline is genuinely the only part of your process that needs software — your CRM, budgets and guest lists already work the way you like — Timeline Genius is a well-built, focused tool with more than a decade behind it."
        >
          <p className={s.fitClose}>
            If you would rather get rid of dozens of tools and run the whole event — and the whole business — from one
            place, that is what Gatherwise is for.
          </p>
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
              plan: "Timeline Genius Unlimited",
              price: "$54.95",
              unit: "/mo",
              items: timelineGeniusPlan,
              foot: "Unlimited events, or $194.95 for five. Timelines only.",
            }}
            note="Within about $4 a month of each other — the difference is how many other subscriptions you still need. Gatherwise starts at $29/mo. All figures as of mid-2026."
          />
        </Section>

        <FaqAside
          id="faq"
          eyebrow="Common questions"
          title={
            <>
              Thinking about a <span className="muted">Timeline Genius</span> alternative?
            </>
          }
          lede="The four things planners ask us most before they move off Timeline Genius."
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
            items={others("timeline-genius").map((c) => ({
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
        note="Timeline Genius is a trademark of its respective owner; comparison based on publicly available information."
        links={[{ label: "Cookie settings", href: "#cookie-settings" }]}
        tagline="Effortless event planning starts here."
      />
      <CurrentYear />
      <SoftwareApplicationJsonLd />
      <BreadcrumbJsonLd slug="timeline-genius" name="Timeline Genius" />
    </div>
  );
}
