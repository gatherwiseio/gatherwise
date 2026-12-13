import type { Metadata } from "next";
import FeatureLanding from "../FeatureLanding";
import { ProductLoop } from "../../components/marketing/ProductLoop";

// /features/budget on the design system: see ../FeatureLanding.tsx.

const SLUG = "budget";
const TITLE = "Wedding & Event Budget Tracking Software | Gatherwise";
const DESCRIPTION =
  "Track estimated vs. actual spend by category, with paid and due in the same row — expenses link straight to your vendors. Start a free trial.";
const OG_TITLE = "Wedding & Event Budget Tracking Software";
const OG_DESCRIPTION =
  "Track estimated vs. actual spend by category, with paid and due in the same row — expenses link straight to your vendors.";
const CANONICAL_URL = `https://gatherwise.io/features/${SLUG}`;
const OG_IMAGE = `https://gatherwise.io/images/features/${SLUG}.png`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `/features/${SLUG}` },
  openGraph: {
    type: "website",
    url: CANONICAL_URL,
    title: OG_TITLE,
    description: OG_DESCRIPTION,
    siteName: "Gatherwise",
    images: [{ url: OG_IMAGE }],
  },
  twitter: {
    card: "summary_large_image",
    title: OG_TITLE,
    description: OG_DESCRIPTION,
    images: [OG_IMAGE],
  },
};

const details = [
  { title: "Estimate vs actual", text: "Every category shows what you planned and what it really cost." },
  { title: "Paid and due", text: "Expenses tie to vendors, so the totals move as invoices settle." },
  { title: "Export & share", text: "Send the client a clean statement of where the money stands." },
];

export default function Page() {
  return (
    <FeatureLanding
      slug={SLUG}
      eyebrow="Features · Budget"
      title="Budget"
      intro="Estimated against actual, category by category, with paid and still due in the same row. Expenses link to the vendors they came from, so the grand total moves as invoices settle — and the whole sheet exports or shares when the client asks where things stand."
      details={details}
      media={
        <ProductLoop
          bleed
          src="/index_v2/hero-loop/hero.html?tabs=off&hover=off&only=budget"
          title="A Gatherwise event budget broken out by category, showing estimated vs. actual, paid and due"
        />
      }
    />
  );
}
