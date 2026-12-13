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
import { CompareHero, type TimelineCardRow } from "../../components/marketing/CompareHero";
import { ComparePositioning } from "../../components/marketing/ComparePositioning";
import { CompareTable } from "../../components/marketing/CompareTable";
import { IconCards } from "../../components/marketing/IconCards";
import { PriceBars } from "../../components/marketing/PriceBars";
import { FaqAside } from "../../components/marketing/FaqAside";
import { CardGrid } from "../../components/marketing/CardGrid";
import { CtaBand } from "../../components/marketing/CtaBand";
import s from "./page.module.css";

// /compare/aisle-planner, built on the design system (tokens + shared
// components), as /compare/honeybook is.

const caslon = Libre_Caslon_Text({ variable: "--font-playfair", subsets: ["latin"], weight: ["400"], display: "swap" });
const dmSans = DM_Sans({ variable: "--font-dm-sans", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "Aisle Planner Alternative | Gatherwise vs Aisle Planner",
  description:
    "Looking for an Aisle Planner alternative? Compare features side-by-side. Aisle Planner serves the whole events industry, Gatherwise is built specifically for event & wedding planners.",
  alternates: { canonical: "/compare/aisle-planner" },
};

const faqs = [
  {
    question: "Is Gatherwise a good Aisle Planner alternative?",
    answer:
      "Both are events-industry platforms that cover planning and client work, so the honest answer is that this one turns on pricing model and fit. Aisle Planner charges per project, which means your bill climbs with your book of business. Gatherwise is a flat subscription with a concurrent-event limit, and every tool in it is shaped around how event and wedding planners work rather than the wider industry.",
  },
  {
    question: "What does Gatherwise do differently from Aisle Planner?",
    answer:
      "The pricing structure is the clearest difference — a flat monthly plan instead of per-project fees. Beyond that, Gatherwise ships a native iOS and Android app for event day, keeps sales and planning on a single client record, and ties vendor payment due dates into the same task checklist your team already works from.",
  },
  {
    question: "Is Gatherwise cheaper than Aisle Planner?",
    answer:
      "At around 30 events a year, yes, and by a wide margin: Gatherwise Professional is $59/mo against roughly $164.99/mo for Aisle Planner — about $1,272 a year. Gatherwise starts at $29/mo on the entry plan. Because Aisle Planner bills per project, the gap widens the more events you take on. All figures as of mid-2026.",
  },
  {
    question: "How do I switch from Aisle Planner to Gatherwise?",
    answer:
      "Start the 14-day free trial and run one live event through Gatherwise in parallel — timeline, budget, guest list and seating — while Aisle Planner carries the projects already underway. Because Gatherwise is billed flat rather than per project, there's no cost to setting the next event up early. You can cancel anytime.",
  },
];

const timelineEntries: TimelineCardRow[] = [
  { time: "2:30 PM", label: "Florals delivered — ballroom", meta: "Bloom & Co." },
  { time: "3:15 PM", label: "Ceremony chairs set — 180", meta: "Venue team" },
  { time: "4:00 PM", label: "First look — south garden", meta: "Moving", moving: true },
  { time: "5:30 PM", label: "Guests arrive — welcome pour", meta: "Bar lead" },
];

const differentiators = [
  {
    icon: "clock-countdown",
    title: "Timelines that do more",
    text: "Filter, sort and add key details as you build — then export the entire event in one go, which Aisle Planner cannot do.",
  },
  {
    icon: "bell-ringing",
    title: "Tasks that chase you and your clients",
    text: "Robust task management with notifications, so nothing slips in the six weeks before a wedding. Aisle Planner lacks this.",
  },
  {
    icon: "device-mobile",
    title: "A real mobile app",
    text: "Native, and built for the one place it matters most: standing in a ballroom on event day with your hands full.",
  },
  {
    icon: "magic-wand",
    title: "Client login by magic link",
    text: "Your clients open their portal from one link — no password to create, reset or forget.",
  },
];

const reasons = [
  {
    icon: "wallet",
    title: "More affordable pricing",
    text: "Significantly more value at a lower cost — about $1,272 a year less than Aisle Planner for a planner running 30 events.",
  },
  {
    icon: "calendar-dots",
    title: "Built only for planners",
    text: "Aisle Planner serves the whole events industry. We're focused entirely on the workflows and needs of event and wedding planners.",
  },
  {
    icon: "users-three",
    title: "Real, hands-on support",
    text: "When you need help you're talking directly to our team — not filing a ticket and waiting days for a reply.",
  },
  {
    icon: "sparkle",
    title: "Fast, customer-driven innovation",
    text: "We ship features based on planner feedback. Instead of waiting months or years, the platform is constantly evolving.",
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
          { label: "Pricing", href: "#pricing" },
        ]}
        action={{ label: "Start free trial", href: SIGNUP }}
      />

      <main>
        <CompareHero
          eyebrow="The #1 Aisle Planner alternative"
          title={
            <>
              Replace <span className="muted">Aisle Planner</span> with one platform that grows with your business.
            </>
          }
          lede="Aisle Planner has served the events industry for years, across planners, venues, caterers, florists and photographers. Gatherwise is planning and sales software built for one job only: the way event and wedding planners work today."
          action={{ label: "Start free trial", href: SIGNUP }}
          secondary={{ label: "See the full comparison", href: "#comparison" }}
          card={{
            title: "Harper & Cole — Day Of",
            tag: "Drag to reorder",
            entries: timelineEntries,
            chips: ["Filter: vendor", "Sort: time", "Export entire event"],
          }}
        />

        <Section
          tone="linen"
          title="Built just for planners — or built for everyone."
          lede="Neither is wrong. It comes down to whether you want a platform for the whole events industry, or software shaped around your work alone."
        >
          <ComparePositioning
            us={{
              name: "Gatherwise",
              title: "Planning and sales software for planners only",
              text: "Built narrow on purpose. Timelines, tasks, proposals, invoicing, seating — every screen assumes you are a planner running client events.",
              points: [
                "Made for event and wedding planners, full stop",
                "A native iOS and Android app for event day",
                "Robust timelines and task checklists",
              ],
            }}
            them={{
              name: "Aisle Planner",
              title: "An established platform for the whole events industry",
              text: "A well-known name for years. It serves planners alongside venues, caterers, florists and photographers — real breadth, and an advantage for those businesses.",
              points: [
                "Five kinds of business on one platform",
                "Long track record and name recognition",
                "Planners are one of the businesses it serves",
              ],
            }}
          />
        </Section>

        <Section id="comparison" width="narrow" eyebrow="Feature by feature" title="Side by side, as of mid-2026.">
          <CompareTable
            caption="Gatherwise and Aisle Planner capabilities compared, grouped by area."
            columns={{ us: "Gatherwise", them: "Aisle Planner" }}
            groups={comparisonGroups.map((g) => ({
              title: g.title,
              rows: g.rows.map((r) => ({
                capability: r.capability,
                detail: r.detail,
                us: r.gatherwise,
                them: r.aislePlanner,
              })),
            }))}
          />
          <p className={s.tableNote}>
            Comparison reflects publicly available information as of mid-2026. Confirm all details before publish.
          </p>
        </Section>

        <Section tone="dark" eyebrow="Where Gatherwise wins" title="Four differences you will feel in an ordinary week.">
          <IconCards tone="dark" items={differentiators.map((d) => ({ icon: PH[d.icon], title: d.title, text: d.text }))} />
        </Section>

        <Section
          id="pricing"
          tone="linen"
          eyebrow="Why Gatherwise"
          title="A lower price is only the start."
          lede="Price is a real advantage — for many planners Aisle Planner costs about 3× as much — but it isn't the main reason to choose Gatherwise."
        >
          <IconCards items={reasons.map((r) => ({ icon: PH[r.icon], title: r.title, text: r.text }))} />
          <div className={s.bars}>
            <PriceBars
              scenario="A planner running 30 events a year"
              bars={[
                { name: "Gatherwise Professional", sub: "Up to 40 events", price: "$59/mo", amount: 59, us: true },
                { name: "Aisle Planner", sub: "Up to 50 events", price: "$164.99/mo", amount: 164.99 },
              ]}
              note="At around 30 events a year, Gatherwise Professional is $59/mo and Aisle Planner is $164.99/mo — about $1,272 a year more. All figures accurate as of mid-2026."
            />
          </div>
        </Section>

        <FaqAside
          id="faq"
          eyebrow="Common questions"
          title={
            <>
              Thinking about an <span className="muted">Aisle Planner</span> alternative?
            </>
          }
          lede="The four things planners ask us most before they move off Aisle Planner."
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
            items={others("aisle-planner").map((c) => ({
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
        note="Aisle Planner is a trademark of its respective owner; comparison based on publicly available information."
        links={[{ label: "Cookie settings", href: "#cookie-settings" }]}
        tagline="Effortless event planning starts here."
      />
      <CurrentYear />
      <SoftwareApplicationJsonLd />
      <BreadcrumbJsonLd slug="aisle-planner" name="Aisle Planner" />
    </div>
  );
}
