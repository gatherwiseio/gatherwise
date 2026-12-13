import type { Metadata } from "next";
import { DM_Sans, Libre_Caslon_Text } from "next/font/google";
import { competitors } from "./competitors";
import { SoftwareApplicationJsonLd } from "./jsonld";
import CurrentYear from "../index_new/CurrentYear";
import { SimpleHeader } from "../components/marketing/SimpleHeader";
import { SimpleFooter } from "../components/marketing/SimpleFooter";
import { CardGrid } from "../components/marketing/CardGrid";
import { CtaBand } from "../components/marketing/CtaBand";
import s from "./page.module.css";

// The /compare hub, built on the design system (tokens + shared components in
// app/components/marketing). The previous version is in
// design-archive/compare-hub-2026-12-12.

const caslon = Libre_Caslon_Text({
  variable: "--font-playfair", // the name the font tokens read
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});
const dmSans = DM_Sans({ variable: "--font-dm-sans", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "Gatherwise Alternatives & Comparisons for Event Planners",
  description:
    "Compare Gatherwise with HoneyBook, Aisle Planner, Planning Pod, Timeline Genius, Harpsen and Rock Paper Coin — feature tables and pricing for event & wedding planners.",
  alternates: { canonical: "/compare" },
};

const SIGNUP = "https://app.gatherwise.io/login?m=signup";

export default function Page() {
  return (
    <div className={`${caslon.variable} ${dmSans.variable} ${s.page}`} data-theme="gatherwise">
      <SimpleHeader
        section="Comparisons"
        links={[{ label: "Home", href: "/" }]}
        action={{ label: "Start free trial", href: SIGNUP }}
      />

      <main>
        <section className={s.hero}>
          <div className={s.wrap}>
            <h1 className={s.title}>
              Looking for an alternative to the tool you are on? <span className={s.accent}>Start here.</span>
            </h1>
            <p className={s.lede}>
              Six honest, side-by-side comparisons — what each tool genuinely does well, where it stops, and what
              Gatherwise covers instead. Every feature table reflects publicly available information as of mid-2026.
            </p>
          </div>
        </section>

        <section className={s.list} aria-label="Comparisons">
          <div className={s.wrap}>
            <CardGrid
              items={competitors.map((c) => ({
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
          </div>
        </section>

        <CtaBand
          title="Still deciding?"
          text="Bring one live event across and see how it feels. Effortless event planning starts here."
          action={{ label: "Start free trial", href: SIGNUP }}
          note="Cancel anytime"
        />
      </main>

      <SimpleFooter
        owner="Gatherwise, Inc."
        note="All competitor names are trademarks of their respective owners; comparisons based on publicly available information."
        links={[{ label: "Cookie settings", href: "#cookie-settings" }]}
        tagline="Effortless event planning starts here."
      />

      <CurrentYear />
      <SoftwareApplicationJsonLd />
    </div>
  );
}
