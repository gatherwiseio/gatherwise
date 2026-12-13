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
import { FaqAside } from "../../components/marketing/FaqAside";
import { CardGrid } from "../../components/marketing/CardGrid";
import { CtaBand } from "../../components/marketing/CtaBand";
import s from "./page.module.css";

// /compare/harpsen, built on the design system (tokens + shared components),
// as /compare/honeybook and /compare/aisle-planner are.

const caslon = Libre_Caslon_Text({ variable: "--font-playfair", subsets: ["latin"], weight: ["400"], display: "swap" });
const dmSans = DM_Sans({ variable: "--font-dm-sans", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "Harpsen Alternative | Gatherwise vs Harpsen",
  description:
    "Looking for a Harpsen alternative? Compare features side-by-side. Harpsen is a low-cost, wedding-only CRM, Gatherwise is an all-in-one software for event & wedding planners.",
  alternates: { canonical: "/compare/harpsen" },
};

const faqs = [
  {
    question: "Is Gatherwise a good Harpsen alternative?",
    answer:
      "If you have outgrown a sales-only tool, yes. Harpsen is inexpensive and covers the client-facing side of a wedding business — inquiries, proposals, contracts and invoicing. Gatherwise covers that same ground and then the planning half Harpsen doesn't reach: day-of timelines, task checklists, budgets, guest lists, seating charts and vendor management.",
  },
  {
    question: "What does Gatherwise do that Harpsen doesn't?",
    answer:
      "The event itself. Drag-and-drop timelines with templates and a live vendor share URL, task checklists with @mentions and due-date reminders, budget tracking, guest lists and RSVPs, seating charts and floor plans, vendor payments tied to the checklist, and a native iOS and Android app for event day.",
  },
  {
    question: "Is Gatherwise more expensive than Harpsen?",
    answer:
      "On the sticker price, yes — Harpsen competes on being cheap. Gatherwise starts at $29/mo and Professional is $59/mo for up to 40 events at a time. The comparison worth making is against Harpsen plus whatever you currently pay for timelines, seating and budgets, since those are separate subscriptions alongside it. All figures as of mid-2026.",
  },
  {
    question: "How do I switch from Harpsen to Gatherwise?",
    answer:
      "Start the 14-day free trial and run your next wedding through Gatherwise start to finish — inquiry, proposal, timeline, seating chart and final invoice — while Harpsen keeps the current book. You can cancel anytime.",
  },
];

const eventRows: EventCardRow[] = [
  { label: "Lead, proposal & contract", meta: "Signed", icon: PH["signature"] },
  { label: "Day-of timeline", meta: "42 items · shared live", icon: PH["clock-countdown"] },
  { label: "Budget", meta: "$84,200 tracked", icon: PH["wallet"] },
  { label: "Guest list & seating", meta: "180 guests · 18 tables", icon: PH["chair"] },
  { label: "Invoices & payments", meta: "Paid", done: true, icon: PH["receipt"] },
];

const differentiators = [
  {
    icon: "calendar-dots",
    title: "Built for every event, not just weddings",
    body: "Harpsen is a wedding-only CRM, start to finish. Gatherwise runs corporate, social and nonprofit events on the same client record, the same subscription.",
  },
  {
    icon: "device-mobile",
    title: "A phone that keeps up on event day",
    body: "Native iOS and Android, built for the one place it matters most: standing in a ballroom with your hands full. Harpsen is web-only.",
  },
  {
    icon: "bell-ringing",
    title: "Tasks that chase you, not the other way",
    body: "@mentions, comments, push and due-date reminders keep the six weeks before an event from slipping — Harpsen's reminders stop at the basics.",
  },
  {
    icon: "receipt",
    title: "Money that moves on its own",
    body: "AI-assisted proposals and vendor payments tied to the checklist mean due dates surface as tasks automatically, instead of a separate thing to track.",
  },
];

export default function Page() {
  return (
    <div className={`${caslon.variable} ${dmSans.variable} ${s.page}`} data-theme="gatherwise">
      <SimpleHeader
        section="Comparison"
        links={[
          { label: "Feature table", href: "#comparison" },
          { label: "All comparisons", href: "/compare" },
        ]}
        action={{ label: "Start free trial", href: SIGNUP }}
      />

      <main>
        <CompareHero
          eyebrow="Gatherwise vs. Harpsen"
          title={
            <>
              <span className="accent">Gatherwise</span>{" "}
              is a modern, beautifully designed software for wedding &amp;
              event planners.
            </>
          }
          lede="Gatherwise is planning software built to feel as polished as the events you run — budgets, guest lists, seating, contracts and vendor payments in one beautifully designed place, plus corporate and social events, a native mobile app for event day, and AI-assisted proposals."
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
          title="Beautifully designed, and built for every event."
          lede="Gatherwise is a premium, beautifully designed platform for planners who want their business to feel as polished as the events they run — not just a wedding-only bargain tool."
        >
          <ComparePositioning
            us={{
              name: "Gatherwise",
              title: "Modern software + CRM for every event you plan",
              text: "Built for planners, on purpose — weddings included, but not weddings only. Timelines, tasks, budgets, guests, seating, proposals and invoicing all sit on the same client record.",
              points: [
                "Weddings, corporate and social events on one CRM",
                "Native iOS and Android app for event day",
                "AI-assisted proposals and automatic vendor-payment reminders",
              ],
            }}
            them={{
              name: "Harpsen",
              title: "A genuinely capable wedding-only CRM at a flat, unbeatable price",
              text: "Harpsen packs CRM, budgets, guest lists, seating and contracts into one flat-rate subscription — a serious option for a wedding-only business watching every dollar.",
              points: [
                "Unlimited events, clients and team members for $12/mo",
                "Guest list, seating and vendor tools other CRMs skip",
                "Wedding-only, web-based — no corporate or social events, no app",
              ],
            }}
          />
        </Section>

        <Section id="comparison" width="narrow" eyebrow="Feature by feature" title="Side by side, as of mid-2026.">
          <CompareTable
            caption="Gatherwise and Harpsen capabilities compared, grouped by area."
            columns={{ us: "Gatherwise", them: "Harpsen" }}
            groups={comparisonGroups.map((g) => ({
              title: g.title,
              rows: g.rows.map((r) => ({ capability: r.capability, detail: r.detail, us: r.gatherwise, them: r.harpsen })),
            }))}
          />
          <p className={s.tableNote}>
            Comparison reflects publicly available information as of mid-2026. Confirm all details before publish.
          </p>
        </Section>

        <Section tone="dark" eyebrow="Where Gatherwise wins" title="Four differences that come down to quality and design.">
          <IconCards tone="dark" items={differentiators.map((d) => ({ icon: PH[d.icon], title: d.title, text: d.body }))} />
        </Section>

        <FaqAside
          id="faq"
          eyebrow="Common questions"
          title={
            <>
              Thinking about a <span className="muted">Harpsen</span> alternative?
            </>
          }
          lede="The four things planners ask us most before they move off Harpsen."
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
            items={others("harpsen").map((c) => ({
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
        note="Harpsen is a trademark of its respective owner; comparison based on publicly available information."
        links={[{ label: "Cookie settings", href: "#cookie-settings" }]}
        tagline="Effortless event planning starts here."
      />
      <CurrentYear />
      <SoftwareApplicationJsonLd />
      <BreadcrumbJsonLd slug="harpsen" name="Harpsen" />
    </div>
  );
}
