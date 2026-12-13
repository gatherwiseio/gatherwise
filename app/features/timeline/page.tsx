import type { Metadata } from "next";
import FeatureLanding from "../FeatureLanding";
import { SoftwareApplicationJsonLd } from "../../compare/jsonld";
import { ProductLoop } from "../../components/marketing/ProductLoop";
import { Section } from "../../components/marketing/Section";
import { NumberedPoints } from "../../components/marketing/NumberedPoints";
import { FaqAside } from "../../components/marketing/FaqAside";
import SupportDialog from "../../index_new/SupportDialog";
import s from "./page.module.css";

// /features/timeline on the design system: see ../FeatureLanding.tsx. The
// hero plays the homepage animation's timeline screen; below it, the steps on
// the dark band, sharing with its screenshots and tip, and the FAQ.

const SLUG = "timeline";
const TITLE = "Event & Wedding Timeline Software for Planners | Gatherwise";
const DESCRIPTION =
  "Build a run of show for every event day, assign each item to a vendor, guest or teammate, and share a filtered PDF timeline. Start a free trial.";
const OG_TITLE = "Event & Wedding Timeline Software for Planners";
const OG_DESCRIPTION =
  "Build a run of show for every event day, assign each item to a vendor, guest or teammate, and share a filtered PDF timeline.";
const CANONICAL_URL = "https://gatherwise.io/features/timeline";
const OG_IMAGE = "https://gatherwise.io/images/timeline-share-menu.png";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/features/timeline" },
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

const steps = [
  {
    number: "01",
    title: "Add the timeline",
    body: "Open the event, choose Add timeline, give it a date and a name.",
  },
  {
    number: "02",
    title: "Add the items",
    body: "One moment per item — a time range or TBD, plus notes, links and instructions in the editor.",
  },
  {
    number: "03",
    title: "Add the other days",
    body: "Rehearsal dinner, wedding day, brunch — each day its own section inside one timeline.",
  },
  {
    number: "04",
    title: "Name who is responsible",
    body: "Client team, vendors and guests pull straight from the event's own tabs.",
  },
];

const sharing = [
  {
    title: "Manual order or by time",
    body: "Drag items to rearrange, or let the timeline sort itself automatically.",
  },
  {
    title: "View PDF for the whole weekend",
    body: "Every event day, in order, with locations and notes — ready to send or print.",
  },
  {
    title: "PDF Builder for one party",
    body: "Filter by responsible collaborator, guest or vendor, hit Update, and the preview rebuilds beside you.",
  },
  {
    title: "Choose what appears",
    body: "Toggle sections on or off so the run of show carries only what that recipient needs.",
  },
];

const faqs = [
  {
    question: "Do items need a time?",
    answer:
      "No. Time ranges are optional — leave an item as TBD until the time is set, and it stays in the schedule where you put it.",
  },
  {
    question: "Can one event have several days?",
    answer:
      "Yes. Add an event day and it becomes its own section inside the same timeline — for example Friday's rehearsal dinner and Saturday's wedding day.",
  },
  {
    question: "Where do vendors and guests come from?",
    answer:
      'The event\'s own Vendors and Guests tabs. If an item shows "No vendors yet", add them on that tab first and they appear in the dropdown.',
  },
  {
    question: "What does the client actually receive?",
    answer:
      "A PDF generated from the live timeline. Filter first and each vendor receives only the items they are named on.",
  },
  {
    question: "Can I reuse a timeline?",
    answer:
      "Yes — save a template event with your standard structure and import it into future events.",
  },
  {
    question: "Is the timeline on mobile?",
    answer:
      "Yes. The native iOS and Android app shows the same timeline on event day, so you are not carrying a laptop.",
  },
];

export default function Page() {
  return (
    <FeatureLanding
      slug={SLUG}
      eyebrow="Features · Timelines"
      title={
        <>
          Event timelines, from the first hair appointment to the{" "}
          <span className="accent">last dance</span>.
        </>
      }
      intro="Every event in Gatherwise has its own timeline. Build the schedule for each event day, name the vendor, guest or collaborator responsible for every item, and send each of them a version with only their own call times on it."
      secondary={{ label: "See how sharing works", href: "#sharing" }}
      cta="Bring one live event over, build its timeline, and send the first filtered PDF today."
      media={
        <ProductLoop
          bleed
          src="/index_v2/hero-loop/hero.html?tabs=off&hover=off&only=timeline"
          title="A Gatherwise event timeline, each item with its time and the vendor, guest or collaborator responsible"
        />
      }
    >
      <Section
        tone="dark"
        eyebrow="How it works"
        title="Four steps, then you share it."
      >
        <NumberedPoints
          items={steps.map((st) => ({ title: st.title, text: st.body }))}
        />
      </Section>

      {/* two columns from the top: the heading, intro and four options on the
          left; the PDF Builder screenshot and the pro tip on the right */}
      <Section id="sharing">
        <div className={s.split}>
          <div>
            <p className={s.eyebrow}>Sorting, filtering &amp; sharing</p>
            <h2 className={s.title}>One schedule. A version for everyone on it.</h2>
            <p className={s.lede}>
              Drag items into the order the day actually runs, or let them sort by time. Then choose Share: View PDF
              hands you the whole run of show, and PDF Builder narrows it to one responsible collaborator, guest or
              vendor — so the florist receives the florist&apos;s call times and the couple receives the whole weekend.
            </p>
            <ul className={s.checklist}>
              {sharing.map((item) => (
                <li key={item.title} className={s.check}>
                  <h3 className={s.checkTitle}>{item.title}</h3>
                  <p className={s.checkText}>{item.body}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className={s.aside}>
            <figure className={s.shot}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/timeline-pdf-builder.png"
                alt="The Gatherwise PDF Builder filtering a timeline by responsible vendor beside a live PDF preview"
                loading="lazy"
              />
              <figcaption className={s.caption}>
                PDF Builder: filter by responsible collaborator, guest or vendor and the preview updates.
              </figcaption>
            </figure>
            <aside className={s.tip}>
              <p className={s.tipLabel}>Pro tip</p>
              <h3 className={s.tipTitle}>Save time using Timeline Templates</h3>
              <p className={s.tipText}>
                Create a template event with your standard structure — hair and makeup, ceremony, reception, teardown
                — and import it into every new client.
              </p>
              <p className={s.tipText}>
                It saves hours on each event, and the timeline you have refined over fifty weddings becomes the
                starting point for the fifty-first.
              </p>
            </aside>
          </div>
        </div>
      </Section>

      <FaqAside
        tone="linen"
        eyebrow="Good to know"
        title="Questions planners ask first."
        lede={
          <>
            Still deciding? Read the full walkthrough in{" "}
            <a href="/docs/building-event-timelines">Building event timelines</a>, or write to{" "}
            <a href="mailto:support@gatherwise.io" data-support-link="support" aria-haspopup="dialog">
              support@gatherwise.io
            </a>
            .
          </>
        }
        faqs={faqs}
      />
      <SoftwareApplicationJsonLd />
      {/* the support link in the FAQ opens the homepage's support pop-up, which sends the email */}
      <SupportDialog />
    </FeatureLanding>
  );
}
