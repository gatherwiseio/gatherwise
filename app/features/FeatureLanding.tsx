import type { ReactNode } from "react";
import { DM_Sans, Libre_Caslon_Text } from "next/font/google";
import { others } from "./features-data";
import CurrentYear from "../index_new/CurrentYear";
import { SIGNUP, LOGIN, DEMO } from "../index_new/content";
import { PH } from "../index_new/featureIcons";
import { SimpleHeader } from "../components/marketing/SimpleHeader";
import { CompareHero } from "../components/marketing/CompareHero";
import { Section } from "../components/marketing/Section";
import { CardGrid } from "../components/marketing/CardGrid";
import { CtaBand } from "../components/marketing/CtaBand";
import { SimpleFooter } from "../components/marketing/SimpleFooter";
import s from "./FeatureLanding.module.css";

// One /features/* page on the design system (tokens + shared components): the
// sticky header, beige over a linen hero that holds the product (the homepage
// animation on the feature's own screen, or its screenshot) and the feature's
// short details, then any sections of the page's own, the other features with
// icons, the trial band and the compare pages' footer.

const caslon = Libre_Caslon_Text({ variable: "--font-playfair", subsets: ["latin"], weight: ["400"], display: "swap" });
const dmSans = DM_Sans({ variable: "--font-dm-sans", subsets: ["latin"], display: "swap" });

// an icon for each feature in the "More in Gatherwise" cards
const FEATURE_ICON: Record<string, string> = {
  timeline: "calendar-dots",
  seating: "chair",
  tasks: "list-checks",
  invoicing: "receipt",
  budget: "wallet",
  exports: "file-pdf",
  vendors: "address-book",
};

export default function FeatureLanding({
  slug,
  eyebrow,
  title,
  intro,
  media,
  details,
  secondary = { label: "Talk to a human first", href: DEMO },
  cta = "Bring one live event over and see how it feels to run it in Gatherwise.",
  children,
}: {
  slug: string;
  eyebrow: string;
  title: ReactNode;
  intro: string;
  /** a ProductLoop or ProductShot */
  media: ReactNode;
  details?: { title: string; text: string }[];
  /** the hero's second action (default: book a call) */
  secondary?: { label: string; href: string };
  /** the trial band's line */
  cta?: string;
  /** the page's own sections, between the hero and the other features */
  children?: ReactNode;
}) {
  return (
    <div className={`${caslon.variable} ${dmSans.variable} ${s.page}`} data-theme="gatherwise">
      <SimpleHeader
        links={[
          { label: "Features", href: "/" },
          { label: "Pricing", href: "/#pricing" },
          { label: "Comparison", href: "/compare" },
        ]}
        login={{ label: "Log In", href: LOGIN }}
        action={{ label: "Start free trial", href: SIGNUP }}
        ground="linen"
      />

      <main>
        <CompareHero
          tone="linen"
          eyebrow={eyebrow}
          title={title}
          lede={intro}
          action={{ label: "Start free trial", href: SIGNUP }}
          secondary={secondary}
          points={details}
          media={media}
        />

        {children}

        <Section
          eyebrow="More in Gatherwise"
          title="Everything else on the event."
          lede="Timelines, budgets, vendors and exports all live on the same event record — here is the rest of what replaces the other tools in your stack."
        >
          <CardGrid
            headingLevel={3}
            items={others(slug).map((f) => ({
              href: `/features/${f.slug}`,
              icon: PH[FEATURE_ICON[f.slug]],
              title: f.name,
              text: f.summary,
              cta: "See how it works",
            }))}
          />
        </Section>

        <CtaBand
          title="Start your free trial"
          text={cta}
          action={{ label: "Start free trial", href: SIGNUP }}
          secondary={{ label: "Talk to a human first", href: DEMO }}
          note="Cancel anytime"
        />
      </main>

      <SimpleFooter
        owner="Gatherwise, Inc."
        note="Feature availability as of mid-2026."
        noteInline
        links={[{ label: "Cookie settings", href: "#cookie-settings" }]}
        tagline="Effortless event planning starts here."
      />
      <CurrentYear />
    </div>
  );
}
