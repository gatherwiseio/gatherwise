import type { Metadata } from "next";
import Link from "next/link";
import { DM_Sans, Libre_Caslon_Text } from "next/font/google";
import { comparisonGroups } from "./comparison-data";
import { others } from "../competitors";
import { BreadcrumbJsonLd, SoftwareApplicationJsonLd } from "../jsonld";
import CurrentYear from "../../index_new/CurrentYear";
import { SIGNUP, DEMO } from "../../index_new/content";
import { faqs, eventRows, differentiators, gatherwisePlan, honeybookPlan } from "./data";
import { SimpleHeader } from "../../components/marketing/SimpleHeader";
import { SimpleFooter } from "../../components/marketing/SimpleFooter";
import { Section } from "../../components/marketing/Section";
import { CompareHero } from "../../components/marketing/CompareHero";
import { ComparePositioning } from "../../components/marketing/ComparePositioning";
import { CompareTable } from "../../components/marketing/CompareTable";
import { IconCards } from "../../components/marketing/IconCards";
import { PH } from "../../index_new/featureIcons";
import { PriceCompare } from "../../components/marketing/PriceCompare";
import { FaqAside } from "../../components/marketing/FaqAside";
import { CardGrid } from "../../components/marketing/CardGrid";
import { CtaBand } from "../../components/marketing/CtaBand";
import s from "./page.module.css";

// /compare/honeybook, built on the design system (tokens + shared components).
// Every word is the previous page's copy.

const caslon = Libre_Caslon_Text({ variable: "--font-playfair", subsets: ["latin"], weight: ["400"], display: "swap" });
const dmSans = DM_Sans({ variable: "--font-dm-sans", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "HoneyBook Alternative | Gatherwise vs HoneyBook",
  description:
    "Looking for a HoneyBook alternative? Compare features side-by-side. HoneyBook serves all kinds of businesses, Gatherwise is built specifically for event & wedding planners.",
  alternates: { canonical: "/compare/honeybook" },
};

// the same icons option D on the design-options page used
const WIN_ICONS = ["signature", "clock-countdown", "address-book", "calendar-dots"];
const NOW_INCLUDED = ["Online scheduling & meeting booking", "Automated workflows"];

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
          eyebrow="Gatherwise vs. HoneyBook"
          title={
            <>
              <span className="muted">HoneyBook</span> runs your client flow.{" "}
              <span className="accent">Gatherwise</span> runs the whole event.
            </>
          }
          lede="HoneyBook is excellent at the sales side — leads, proposals, contracts and payments. Gatherwise does all of that too, then keeps going into the part HoneyBook was never built for: timelines, budgets, guests and seating."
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
          title="A clientflow tool, or the whole planning platform."
          lede="Both win you the client and get you paid. The question is what happens next — whether your software follows you into planning the event, or stops at the signed contract."
        >
          <ComparePositioning
            us={{
              name: "Gatherwise",
              title: "Modern software + CRM for event and wedding planners",
              text: "Built for planners, on purpose. Leads, proposals, contracts and invoicing sit on the same client record as the timeline, budget, guests and seating — so nothing is re-entered twice.",
              points: [
                "Sales and CRM as capable as a dedicated clientflow tool",
                "Timelines, budgets, guests and seating built in",
                "One record from first inquiry to final seating chart",
              ],
            }}
            them={{
              name: "HoneyBook",
              title: "Polished clientflow software for every service business",
              text: "A deservedly popular way to run leads, proposals, contracts, payments, scheduling and automations. Photographers, coaches and freelancers love it — but it stops where event execution begins.",
              points: [
                "Strong sales, contracts, payments and automations",
                "Scheduling and workflow tools built in",
                "No timelines, budgets, guest lists or seating — pair it with other tools",
              ],
            }}
          />
        </Section>

        <Section id="comparison" width="narrow" eyebrow="Feature by feature" title="Side by side, as of mid-2026.">
          <CompareTable
            caption="Gatherwise and HoneyBook capabilities compared, grouped by area."
            columns={{ us: "Gatherwise", them: "HoneyBook" }}
            groups={comparisonGroups.map((g) => ({
              title: g.title,
              rows: g.rows.map((r) => ({
                capability: r.capability,
                detail: r.detail,
                // both now ship in Gatherwise; the shared data still says otherwise
                us: NOW_INCLUDED.includes(r.capability) ? { kind: "yes" as const } : r.gatherwise,
                them: r.honeybook,
              })),
            }))}
          />
          <p className={s.tableNote}>
            Comparison reflects publicly available information as of mid-2026. Confirm all details before publish.
          </p>
        </Section>

        <Section tone="dark" eyebrow="Where Gatherwise wins" title="Four differences you will feel on every event.">
          <IconCards tone="dark" items={differentiators.map((d, i) => ({ icon: PH[WIN_ICONS[i]], title: d.title, text: d.body }))} />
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
              plan: "HoneyBook Essentials",
              price: "$49",
              unit: "/mo",
              items: honeybookPlan,
              foot: "Unlimited clients and projects. Clientflow only — no event tools.",
            }}
            note="Within about $10 a month of each other — the difference is everything that happens after the contract is signed. Gatherwise starts at $29/mo; HoneyBook runs about $29–$109/mo by plan. All figures as of mid-2026."
          />
        </Section>

        <FaqAside
          id="faq"
          eyebrow="Common questions"
          title={
            <>
              Thinking about a <span className="muted">HoneyBook</span> alternative?
            </>
          }
          lede="The four things planners ask us most before they move off HoneyBook."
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
            items={others("honeybook").map((c) => ({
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
        note="HoneyBook is a trademark of its respective owner; comparison based on publicly available information."
        links={[{ label: "Cookie settings", href: "#cookie-settings" }]}
        tagline="Effortless event planning starts here."
      />
      <CurrentYear />
      <SoftwareApplicationJsonLd />
      <BreadcrumbJsonLd slug="honeybook" name="HoneyBook" />
    </div>
  );
}
