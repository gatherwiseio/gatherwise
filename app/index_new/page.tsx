import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans, Libre_Caslon_Text } from "next/font/google";
import HeroTrialEnhancer from "../index_v2/HeroTrialEnhancer";
import ReviewsCarousel from "../index_v2/ReviewsCarousel";
import TimelineVideoTrigger from "../index_v2/TimelineVideoTrigger";
import HeroFloorPlan from "../index_v2/HeroFloorPlan";
import LayoutSwapTrigger from "../index_v2/LayoutSwapTrigger";
import "../index_v2/index_v2.css";
import "./index_new.css";
import "../components/marketing/marketing.css";
import {
  AppBanner,
  ClosingCta,
  ComparisonSection,
  Faq,
  FeatureGrid,
  FeatureShowcase,
  Hero,
  Pricing,
  PhotoStory,
  ReplaceSection,
  ScrollStory,
  SiteFooter,
  SiteHeader,
  Testimonials,
  VimeoLoop,
} from "../components/marketing";
import * as c from "./content";
import { PH } from "./featureIcons";
import HeroLoopTabs from "./HeroLoopTabs";
import OnePlatformReveal from "./OnePlatformReveal";
import SalesStory from "./SalesStory";
import TestimonialSpotlight from "./TestimonialSpotlight";
import TrialForms from "./TrialForms";
import CurrentYear from "./CurrentYear";
import FeaturesLink from "./FeaturesLink";
import SupportDialog from "./SupportDialog";

// The homepage. Each section is a reusable component from
// app/components/marketing; the words live in ./content.tsx. Styling comes
// from the design tokens (app/styles/tokens.css) through index_new.css.
// The pre-componentised version is in design-archive/index-snapshot-2026-12-12.

// Cormorant Garamond is still referenced by the shared index_v2.css rules.
const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

// Headings: Libre Caslon Text. It takes the --font-playfair variable name, which
// the tokens (--gw-font-serif) read.
const playfair = Libre_Caslon_Text({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Gatherwise | Built for Event & Wedding Planner Pros",
  description:
    "All-in-one event software for professional planners. Timelines, Layouts, Budget, Guests, Vendors, Contracts, Invoices, Sales, Proposals, Questionnaires, Floorplans, and more",
  // This module backs both "/" (the homepage) and "/index_new"; the canonical
  // tells Google the two URLs are one page and "/" is the one to index.
  alternates: { canonical: "/" },
};

export default function IndexNewPage() {
  return (
    <>
      <div className={`${cormorant.variable} ${dmSans.variable} ${playfair.variable} gwv2 gwv4`} data-theme="gatherwise" data-hero="split">
        <SiteHeader {...c.header} dark />
        <main id="main">
          <Hero {...c.hero} />
          <ReplaceSection {...c.onePlatform} />
          <ScrollStory {...c.sales} />
          <Testimonials {...c.testimonials} />
          <FeatureGrid {...c.features} icons={PH} />
          <FeatureShowcase {...c.timelines} icons={PH} media={<VimeoLoop {...c.timelines.video} />} />
          <ComparisonSection {...c.comparison} />
          <AppBanner {...c.mobileApp} />
          <Pricing {...c.pricing} />
          <Faq {...c.faq} />
          <PhotoStory {...c.weddingMba} />
          <ClosingCta {...c.closing} />
        </main>
        <SiteFooter {...c.footer} />
      </div>
      <HeroTrialEnhancer />
      <TrialForms />
      <CurrentYear />
      <FeaturesLink />
      <SupportDialog fontClass={`${playfair.variable} ${dmSans.variable}`} />
      <HeroLoopTabs />
      <HeroFloorPlan />
      <ReviewsCarousel />
      <OnePlatformReveal />
      <SalesStory />
      <TestimonialSpotlight />
      <TimelineVideoTrigger />
      <LayoutSwapTrigger />
    </>
  );
}
