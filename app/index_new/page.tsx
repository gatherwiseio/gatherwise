import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans, Libre_Caslon_Text } from "next/font/google";
import HeroTrialEnhancer from "../index_v2/HeroTrialEnhancer";
import ReviewsCarousel from "../index_v2/ReviewsCarousel";
import { PH } from "./featureIcons";
import TimelineVideoTrigger from "../index_v2/TimelineVideoTrigger";
import HeroFloorPlan from "../index_v2/HeroFloorPlan";
import LayoutSwapTrigger from "../index_v2/LayoutSwapTrigger";
import { STACK_ANIMATION_HTML } from "../index_v2/stackAnimation";
import "../index_v2/index_v2.css";
import "./index_new.css";
import HeroLoopTabs from "./HeroLoopTabs";
import OnePlatformReveal from "./OnePlatformReveal";
import SalesStory from "./SalesStory";
import TestimonialSpotlight from "./TestimonialSpotlight";
import TrialForms from "./TrialForms";
import CurrentYear from "./CurrentYear";
import HeroSettings from "./HeroSettings";

// Scoped to this route: the homepage design uses its own editorial type pairing
// (Cormorant Garamond display + DM Sans body) rather than the site-wide
// brand fonts. The CSS variables are consumed by index_v2.css via
// --gw-font-display / --gw-font-body.
const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

// index_v4 headlines: Libre Caslon Text, a classic Caslon with sturdy hairlines that
// stay readable from the 84px hero down to 20px card titles. It takes the
// --font-playfair variable so every headline rule inherited from index_v3 switches
// over without a rewrite.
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
  // Preview of the redesigned hero (dark, centred). Not for search: the
  // canonical points at "/" and the page itself is noindex.
  alternates: { canonical: "/" },
  robots: { index: false, follow: false },
};

// --- Link map (from the handoff / gatherwise.io) ------------------------------
// Signup CTAs route to the signup entry point; "Log In" goes to plain /login.
const SIGNUP = "https://app.gatherwise.io/login?m=signup";
const LOGIN = "https://app.gatherwise.io/login";
const DEMO = "https://calendly.com/alex-gatherwise/30min";
const CONTACT_EMAIL = "mailto:hello@gatherwise.io";
const SUPPORT_EMAIL = "mailto:support@gatherwise.io";
// Legal pages will live on the app subdomain. These paths are placeholders and
// will 404 until those routes exist.
const PRIVACY = "https://app.gatherwise.io/legal?tab=privacy";
const TERMS = "https://app.gatherwise.io/legal?tab=terms";
const APPSTORE = "https://apps.apple.com/us/app/gatherwise/id6755325275";
const INSTAGRAM = "https://www.instagram.com/gatherwiseio/";
const FACEBOOK =
  "https://www.facebook.com/people/Gatherwise-Inc/61583507273024/";

// target="_blank" for all external destinations; auth + in-page anchors stay same-tab.
const EXT = `target="_blank" rel="noopener noreferrer"`;

// index_v3 swaps Prismm for Cvent in the tabs animation (tab label, Cvent's icon, and
// the floor-plan screen's caption). index_v2 keeps the original.
const STACK_V3 = STACK_ANIMATION_HTML.replace("/index_v2/stack/prismm.webp", "/index_v2/stack/cvent.png")
  .replace(">Prismm</span>", ">Cvent</span>")
  .replace("Prismm · Floor plan", "Cvent · Floor plan")
  // the closing "One tab. One event. One login." caption sits a little lower
  .replace("bottom:0;animation:gws_kick2A", "bottom:-16px;animation:gws_kick2A");

// ---- sales features (scroll story) ---------------------------------------
const CHECK_ICON = `<svg viewBox="0 0 256 256" aria-hidden="true" focusable="false"><path d="M173.66,98.34a8,8,0,0,1,0,11.32l-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35A8,8,0,0,1,173.66,98.34ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"/></svg>`;
const SALES_STEPS: [string, string][] = [
  ["Lead inquiry form", "Put a form on your site. Inquiries arrive as real leads, not another email to triage."],
  ["Questionnaire", "Ask the discovery questions once, in writing. Answers land on the couple's record."],
  ["Proposal", "Send the scope and the price from the same place the work will live."],
  ["Contract", "Signed and stored against the event, not in a folder you'll search for in June."],
  ["Invoice &amp; paid", "Send invoices, auto-remind clients, take payment. Deposits and balances tracked per event."],
];
// record status tick (Phosphor "check", bold) and the "carried over" link (Phosphor "link-simple")
const TICK_ICON = `<svg viewBox="0 0 256 256" aria-hidden="true" focusable="false"><path d="M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z"/></svg>`;
const LINK_ICON = `<svg viewBox="0 0 256 256" aria-hidden="true" focusable="false"><path d="M165.66,90.34a8,8,0,0,1,0,11.32l-64,64a8,8,0,0,1-11.32-11.32l64-64A8,8,0,0,1,165.66,90.34ZM215.15,40.85a52,52,0,0,0-73.54,0L111.5,71A8,8,0,0,0,122.81,82.3l30.11-30.12a36,36,0,0,1,50.91,50.91L173.71,133.2A8,8,0,0,0,185,144.51l30.12-30.11A52,52,0,0,0,215.15,40.85ZM133.19,173.69l-30.11,30.12A36,36,0,0,1,52.17,152.9L82.29,122.8A8,8,0,0,0,71,111.49L40.85,141.6a52,52,0,0,0,73.54,73.55l30.12-30.12a8,8,0,0,0-11.32-11.31Z"/></svg>`;
// ---- testimonials (spotlight) ----------------------------------------------
type TkReview = { id: string; name: string; role: string; co: string; site: string; img: string; alt: string; pos: string; extra?: string; logo: string; logoBg?: string; quote: string; gallery?: string };
const TK_REVIEWS: TkReview[] = [
  { id: "review-culver", name: "Gretchen Culver", role: "Experience Creator &amp; Owner", co: "Rocket Science Events", site: "https://rocketscience.events/",
    img: "/index_v2/gretchen-culver.webp", alt: "Gretchen Culver of Rocket Science Events smiling in a plaid blazer.", pos: "50% 10%", logo: "/index_v2/rocket-science-events.png", logoBg: "#fff",
    quote: "The planning tool I've been waiting for my whole life. All the elements work seamlessly together — I no longer have my floorplan in a different software than my timeline." },
  { id: "review-kelly", name: "Candace Kelly", role: "Owner &amp; Lead Planner/Designer", co: "Overjoyed Weddings &amp; Events", site: "https://www.overjoyedweddingsandevents.com/",
    img: "/index_v2/candace-kelly.webp", alt: "Candace Kelly of Overjoyed Weddings &amp; Events seated outdoors with an album of her work.", pos: "50% 38%", logo: "/index_v2/overjoyed.png",
    quote: "We switched to Gatherwise in the middle of one of our most complex weddings: a three-day celebration built from an open field. Every vendor, document, and timeline lived in one place.", gallery: "gallery-kelly" },
  { id: "review-martin", name: "Shelby Martin", role: "Co-Owner &amp; Lead Planner", co: "Martin &amp; Co", site: "https://www.martinco-events.com/",
    img: "/index_v2/shelby-martin.png", alt: "Shelby Martin of Martin &amp; Co. Premier Event Planning.", pos: "50% 15%", logo: "/index_v2/martin-and-co.jpg", logoBg: "#000",
    quote: "Our clients love having everything for their event in one place. What sets Gatherwise apart is the team — they listen to feedback and turn it into updates we can see." },
  { id: "review-hirata-sung", name: "Mona L. Hirata-Sung", role: "Owner &amp; Lead Planner", co: "neu events", site: "https://www.neuevents.com/",
    img: "/index_v2/mona-hirata-sung.webp", alt: "Mona L. Hirata-Sung of neu events smiling in a sheer polka-dot blouse.", pos: "50% 14%", logo: "/index_v2/neu-events.png", logoBg: "#fff",
    quote: "Its reusable templates help streamline our processes, save time, and keep things organized and efficient, and they help me look more professional in front of clients." },
  { id: "review-farkas", name: "Paige Farkas", role: "Owner &amp; Lead Planner", co: "Farkas Events", site: "https://farkasevents.com/",
    img: "/index_v2/paige-farkas.webp", alt: "Paige Farkas of Farkas Events walking with a planning clipboard.", pos: "50% 18%", logo: "https://5e364458276059f98e6f71fb28ad5255.cdn.bubble.io/f1776888406327x121972771338876960/farkas.png",
    quote: "An absolute game changer as a solo planner managing multiple couples. Budgets, tasks and vendors finally link together — and the drag-and-drop timeline is the standout." },
];

// ---- feature grid (All-in-one): summarised from the docs, one card per guide
type Feat = [icon: string, title: string, text: string, doc: string];
const FEATURES: [group: string, lede: string, items: Feat[]][] = [
  ["Win the work", "From first inquiry to signed and paid.", [
    ["tray", "Lead forms", "Inquiries from your website land straight in your leads pipeline, not your inbox.", "client-lead-forms"],
    ["calendar-check", "Scheduling", "A booking page that only offers times you're free, synced with Google Calendar.", "scheduling"],
    ["sparkle", "AI proposal websites", "Chat with AI to build a branded proposal page clients can accept online.", "ai-proposals"],
    ["signature", "Contracts &amp; proposals", "Polished client documents with payment plans and online signatures.", "contracts-and-proposals"],
    ["receipt", "Invoicing &amp; payments", "Invoice clients and get paid by card or ACH, with payment plans built in.", "payments-setup"],
    ["clipboard-text", "Questionnaires", "Collect client details at every stage, from onboarding to final logistics.", "creating-questionnaires"],
  ]],
  ["Plan every event", "Everything for the event, in the event.", [
    ["clock-countdown", "Timelines", "A multi-day run of show with times, places and who's responsible for each moment.", "building-event-timelines"],
    ["list-checks", "Tasks &amp; checklists", "Sections, owners, due dates and comments — @mention a client or teammate.", "task-checklist"],
    ["wallet", "Budgets", "Estimates, vendor quotes and payments, with totals that update as plans change.", "event-budget-overview"],
    ["armchair", "Guests, seating &amp; floor plans", "Your guest list, seating chart and room layout, all connected.", "layouts"],
    ["megaphone", "Guest communications", "Email announcements, reminders and schedule changes to every guest.", "guest-communications-add-on"],
    ["address-book", "Vendor contacts", "Your preferred vendors in one list — import it with AI, add them to any event.", "vendor-contacts"],
    ["palette", "Moodboards", "Lay out the look of an event slide by slide: images, palettes and notes.", "moodboards"],
    ["note-pencil", "Notes", "Meeting recaps and decisions kept with the event, shared only if you choose.", "notes-tab"],
    ["folder-open", "Files", "Contracts, floor plans and invoices for each event, organized in folders.", "files-tab-overview"],
  ]],
  ["Run your business", "Clients, team and the business around them.", [
    ["key", "Client portal", "Clients sign in with a magic link — no passwords — and see what you share.", "client-access"],
    ["lock-key", "Roles &amp; permissions", "Choose which parts of an event each teammate and client can see or change.", "tabs-and-permissions"],
    ["file-pdf", "PDF &amp; live-link sharing", "Send a styled PDF or a link that stays current, filtered for each recipient.", "share-events-as-pdfs"],
    ["copy", "Templates", "Build checklists, timelines, budgets and documents once; reuse them on every event.", "creating-and-importing-templates"],
    ["calendar-dots", "Events calendar", "Every event as a list or a monthly calendar showing which planners are booked.", "events-list-and-calendar-views"],
    ["paint-brush", "Branded login", "A sign-in page with your own logo, colors and business name.", "custom-branded-login"],
  ]],
];
const SIGNATURE = `<svg class="rec-sig" viewBox="0 0 180 48" aria-hidden="true" focusable="false"><path d="M6 34c10-18 18-26 22-20s-8 24-2 22 14-22 20-20-4 18 2 18 10-14 16-14 2 12 8 12 12-10 18-10 4 8 10 8 18-6 28-10 20-4 36-6"/></svg>`;
// The one client record on the right. Each step adds its row; the newest row
// is open and shows what arrived, earlier rows fold down to a ticked line.
// [label, meta, detail html, what carried over from earlier steps]
const SALES_RECORD: [string, string, string, string][] = [
  ["Inquiry received", "Lead form · Mar 4",
    `<div class="rec-qa"><span>Name</span><b>Mia Nguyen</b></div><div class="rec-qa"><span>Event date</span><b>Sept 12</b></div><div class="rec-qa"><span>Guests</span><b>140</b></div><div class="rec-qa"><span>Venue</span><b>The Glasshouse</b></div>`,
    "New lead in Leads &amp; CRM"],
  ["Questionnaire returned", "Mar 6",
    `<div class="rec-qa"><span>Must-haves</span><b>Live band, late-night snack</b></div><div class="rec-qa"><span>Budget</span><b>$45–55k</b></div>`,
    "Name, date &amp; guests already filled in"],
  ["Proposal sent", "From template · Mar 7",
    `<div class="rec-line"><span>Full-service planning</span><b>$8,500</b></div><div class="rec-line"><span>Rehearsal + day-of team</span><b>$1,350</b></div><div class="rec-line rec-line--total"><span>Total</span><b>$9,850</b></div>`,
    "Client details pulled from the record"],
  ["Contract signed", "Mar 9",
    `<div class="rec-sign">${SIGNATURE}<span>Mia Nguyen · signed online</span></div>`,
    "Scope &amp; total carried over from the proposal"],
  ["Deposit invoice paid", "Paid",
    `<div class="rec-line"><span>Deposit</span><b>$2,955 · Paid</b></div><div class="rec-line"><span>Balance</span><b>$6,895 · due Aug 12</b></div>`,
    "Amounts from the contract · auto-reminder on"],
];

const LOGO =
  "https://5e364458276059f98e6f71fb28ad5255.cdn.bubble.io/f1715799780276x587257126953273300/logo-no-background.png";

// Phosphor "CheckCircle" (regular). Inlined so the checklists across the page use
// a real icon instead of a bare "✓" glyph. currentColor lets each use site tint it.
const CHECK = `<svg class="gw-check" viewBox="0 0 256 256" width="20" height="20" fill="currentColor" aria-hidden="true" focusable="false"><path d="M173.66,98.34a8,8,0,0,1,0,11.32l-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35A8,8,0,0,1,173.66,98.34ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"></path></svg>`;
// Subtle info tooltip for the seat line on the pricing cards. CSS-only (see
// .gw-info in index_v2.css); tabindex makes it reachable by keyboard and tap.
// Phosphor "Info" icon with a hover/focus tooltip (styles: .gw-info in index_v2.css).
const infoTip = (label: string, tip: string) =>
  `<span class="gw-info" tabindex="0" role="button" aria-label="${label}"><svg viewBox="0 0 256 256" width="14" height="14" fill="currentColor" aria-hidden="true" focusable="false"><path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm16-40a8,8,0,0,1-8,8,16,16,0,0,1-16-16V128a8,8,0,0,1,0-16,16,16,0,0,1,16,16v40A8,8,0,0,1,144,176ZM112,84a12,12,0,1,1,12,12A12,12,0,0,1,112,84Z"></path></svg><span class="gw-info__tip" role="tooltip">${tip}</span></span>`;

const SEAT_INFO = infoTip("Additional seats: about $10/mo each", "Need more seats? Additional seats are ~$10/mo each.");

// Phosphor "Check" (bold) — white check inside the gold comparison-table circles.
const MARK_YES = `<span class="gw-mark gw-mark--yes" aria-label="Yes"><svg viewBox="0 0 256 256" width="14" height="14" fill="currentColor" aria-hidden="true" focusable="false"><path d="M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z"></path></svg></span>`;
const MARK_NO = `<span class="gw-mark gw-mark--no" aria-label="No">—</span>`;

// Phosphor social glyphs for the footer bar (comment 16).
const IG_ICON = `<svg viewBox="0 0 256 256" width="18" height="18" fill="currentColor" aria-hidden="true" focusable="false"><path d="M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160ZM176,24H80A56.06,56.06,0,0,0,24,80v96a56.06,56.06,0,0,0,56,56h96a56.06,56.06,0,0,0,56-56V80A56.06,56.06,0,0,0,176,24Zm40,152a40,40,0,0,1-40,40H80a40,40,0,0,1-40-40V80A40,40,0,0,1,80,40h96a40,40,0,0,1,40,40ZM192,76a12,12,0,1,1-12-12A12,12,0,0,1,192,76Z"></path></svg>`;
const FB_ICON = `<svg viewBox="0 0 256 256" width="18" height="18" fill="currentColor" aria-hidden="true" focusable="false"><path d="M128,24A104,104,0,0,0,112,231.37V152H88a8,8,0,0,1,0-16h24V112a40,40,0,0,1,40-40h16a8,8,0,0,1,0,16H152a24,24,0,0,0-24,24v24h32a8,8,0,0,1,0,16H128v79.37A104,104,0,0,0,128,24Z"></path></svg>`;

// Phosphor "CaretLeft"/"CaretRight"/"X" — carousel arrows and the review modal's
// close control.
const ARROW_LEFT = `<svg viewBox="0 0 256 256" width="18" height="18" fill="currentColor" aria-hidden="true" focusable="false"><path d="M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z"></path></svg>`;
const ARROW_RIGHT = `<svg viewBox="0 0 256 256" width="18" height="18" fill="currentColor" aria-hidden="true" focusable="false"><path d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z"></path></svg>`;
const CLOSE_ICON = `<svg viewBox="0 0 256 256" width="18" height="18" fill="currentColor" aria-hidden="true" focusable="false"><path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z"></path></svg>`;

const PAGE_HTML = `
<a href="#main" class="gwv2-skip" style="position: absolute; left: -9999px; top: 0; background: var(--gw-ink); color: var(--gw-parchment); padding: 12px 18px; font-size: 14px; z-index: 100">Skip to content</a>

<header data-nav="" class="gwv3-header" style="position: sticky; top: 0; z-index: 50; background: var(--gw-cream); padding: 16px var(--gw-gutter); transition: padding .18s ease, box-shadow .18s ease, background .18s ease">
  <div style="max-width: 1180px; margin: 0 auto; display: flex; align-items: center; justify-content: space-between; gap: 20px">
    <a href="#main" style="display: flex; align-items: center; gap: 10px; text-decoration: none; flex: none">
      <img src="${LOGO}" alt="Gatherwise" width="1500" height="178" style="width: 184px; height: auto; display: block">
    </a>
    <nav data-desktop-nav="" aria-label="Primary" style="display: flex; align-items: center; gap: 30px">
      <div style="display: flex; align-items: center; gap: 26px; font-size: 14.5px; letter-spacing: 0.01em">
        <a class="gwv2-navlink" href="#product" data-features-link style="text-decoration: none; color: var(--gw-muted)">Features</a>
        <a class="gwv2-navlink" href="#pricing" style="text-decoration: none; color: var(--gw-muted)">Pricing</a>
        <a class="gwv2-navlink" href="/compare" style="text-decoration: none; color: var(--gw-muted)">Compare</a>
        <a class="gwv2-navlink" href="${DEMO}" ${EXT} style="text-decoration: none; color: var(--gw-muted)">Book Demo</a>
      </div>
      <div style="display: flex; align-items: center; gap: 16px">
        <a href="${LOGIN}" style="text-decoration: none; font-size: 14.5px; font-weight: 600; color: var(--gw-ink)">Log In</a>
        <a class="gw-btn gw-btn--primary" href="${SIGNUP}">Start free trial</a>
      </div>
    </nav>
    <details class="gwv2-menu">
      <summary aria-label="Menu" style="display: inline-flex; align-items: center; justify-content: center; width: 44px; height: 44px; background: transparent; border: 1px solid rgb(var(--gw-ink-rgb) / 0.18); border-radius: var(--gw-radius); cursor: pointer; list-style: none">
        <span style="display: grid; gap: 4px">
          <span style="display: block; width: 18px; height: 1.5px; background: var(--gw-ink)"></span>
          <span style="display: block; width: 18px; height: 1.5px; background: var(--gw-ink)"></span>
          <span style="display: block; width: 18px; height: 1.5px; background: var(--gw-ink)"></span>
        </span>
      </summary>
      <nav data-mobile-nav="" aria-label="Primary mobile" class="gwv2-menu__panel">
        <a class="gwv2-menu__link" href="#product" data-features-link>Features</a>
        <a class="gwv2-menu__link" href="#pricing">Pricing</a>
        <a class="gwv2-menu__link" href="/compare">Compare</a>
        <a class="gwv2-menu__link" href="${DEMO}" ${EXT}>Book Demo</a>
        <a class="gwv2-menu__link" href="${LOGIN}">Log In</a>
        <a class="gw-btn gw-btn--large" href="${SIGNUP}">Start free trial</a>
      </nav>
    </details>
  </div>
</header>

<main id="main">

  <!-- hero (v3 preview): dark, centred, product loop below with its own switcher -->
  <section class="gwv3-hero gwv4-hero">
    <div class="gwv3-hero__copy">
      <p class="gwv3-hero__eyebrow">Event planning software for event pros</p>
      <h1 class="gwv3-hero__title"><span class="gwv3-hl">Effortless<svg class="gwv3-hl__mark" viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M4 15 C 60 7, 118 6, 176 9 S 266 15, 296 8"/><path d="M28 20 C 90 15, 160 14, 226 17"/></svg></span> event planning <br>starts here</h1>
      <p class="gwv3-hero__lede">From inquiry to layout, all in one tool.</p>
      <div class="gwv3-hero__form">
        <input id="hero-email" type="email" placeholder="you@yourstudio.com" autocomplete="email" aria-label="Work email">
        <a id="hero-trial-btn" href="${SIGNUP}">Start free trial</a>
      </div>
      <p class="gwv3-hero__note">14-day free trial &middot; No credit card required<span class="gwv4-sep"> &middot; </span><a href="${DEMO}" ${EXT}>Talk to a human first</a></p>
      <div class="gwv3-tabs" id="product" role="tablist" aria-label="Product screens" data-loop-tabs=""><span class="gwv3-tabs__ind" aria-hidden="true"></span></div>
    </div>
    <div class="gwv3-stage" data-loop-zone="">
      <div class="gwv3-stage__shot">
        <iframe id="hero-loop" src="/index_v2/hero-loop/hero.html?tabs=off&amp;all=1&amp;hover=off" title="Gatherwise in action: leads, proposals, contracts, timelines, budgets, guests, seating and floor plans in 3D" loading="eager" scrolling="no" tabindex="-1"></iframe>
      </div>
    </div>
  </section>

  <!-- one platform (v3): what Gatherwise replaces, beside the tabs animation -->
  <section id="one-platform" class="gwv3-one" data-one-platform="">
    <div class="gwv3-one__inner">
      <header class="gwv3-one__head">
        <p class="gwv3-one__eyebrow">One platform, not twelve tabs</p>
        <h2 class="gwv3-one__title">Replace all that software with <span>one platform</span></h2>
        <p class="gwv3-one__lede">The PDFs, spreadsheets, docs, forms and one-off planning apps you juggle for every event — all replaced by a single place built for planners.</p>
      </header>
      <div class="gwv3-one__grid">
        <div class="gwv3-one__copy">
          <ul class="gwv3-swap" aria-label="What Gatherwise replaces">
            <li style="--k:0"><span class="gwv3-swap__from">Gmail threads</span><svg class="gwv3-swap__arrow" viewBox="0 0 256 256" aria-hidden="true" focusable="false"><path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z"/></svg><span class="gwv3-swap__to"><svg class="gwv3-swap__check" viewBox="0 0 256 256" aria-hidden="true" focusable="false"><path d="M173.66,98.34a8,8,0,0,1,0,11.32l-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35A8,8,0,0,1,173.66,98.34ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"/></svg>Leads &amp; CRM</span></li>
            <li style="--k:1"><span class="gwv3-swap__from">HoneyBook, Dubsado</span><svg class="gwv3-swap__arrow" viewBox="0 0 256 256" aria-hidden="true" focusable="false"><path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z"/></svg><span class="gwv3-swap__to"><svg class="gwv3-swap__check" viewBox="0 0 256 256" aria-hidden="true" focusable="false"><path d="M173.66,98.34a8,8,0,0,1,0,11.32l-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35A8,8,0,0,1,173.66,98.34ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"/></svg>Proposals, contracts &amp; invoices</span></li>
            <li style="--k:2"><span class="gwv3-swap__from">Word</span><svg class="gwv3-swap__arrow" viewBox="0 0 256 256" aria-hidden="true" focusable="false"><path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z"/></svg><span class="gwv3-swap__to"><svg class="gwv3-swap__check" viewBox="0 0 256 256" aria-hidden="true" focusable="false"><path d="M173.66,98.34a8,8,0,0,1,0,11.32l-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35A8,8,0,0,1,173.66,98.34ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"/></svg>Notes</span></li>
            <li style="--k:3"><span class="gwv3-swap__from">Google Forms</span><svg class="gwv3-swap__arrow" viewBox="0 0 256 256" aria-hidden="true" focusable="false"><path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z"/></svg><span class="gwv3-swap__to"><svg class="gwv3-swap__check" viewBox="0 0 256 256" aria-hidden="true" focusable="false"><path d="M173.66,98.34a8,8,0,0,1,0,11.32l-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35A8,8,0,0,1,173.66,98.34ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"/></svg>Questionnaires</span></li>
            <li style="--k:4"><span class="gwv3-swap__from">Canva</span><svg class="gwv3-swap__arrow" viewBox="0 0 256 256" aria-hidden="true" focusable="false"><path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z"/></svg><span class="gwv3-swap__to"><svg class="gwv3-swap__check" viewBox="0 0 256 256" aria-hidden="true" focusable="false"><path d="M173.66,98.34a8,8,0,0,1,0,11.32l-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35A8,8,0,0,1,173.66,98.34ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"/></svg>Moodboards</span></li>
            <li style="--k:5"><span class="gwv3-swap__from">Excel, Google Sheets</span><svg class="gwv3-swap__arrow" viewBox="0 0 256 256" aria-hidden="true" focusable="false"><path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z"/></svg><span class="gwv3-swap__to"><svg class="gwv3-swap__check" viewBox="0 0 256 256" aria-hidden="true" focusable="false"><path d="M173.66,98.34a8,8,0,0,1,0,11.32l-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35A8,8,0,0,1,173.66,98.34ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"/></svg>Budgets &amp; guest lists</span></li>
            <li style="--k:6"><span class="gwv3-swap__from">Aisle Planner</span><svg class="gwv3-swap__arrow" viewBox="0 0 256 256" aria-hidden="true" focusable="false"><path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z"/></svg><span class="gwv3-swap__to"><svg class="gwv3-swap__check" viewBox="0 0 256 256" aria-hidden="true" focusable="false"><path d="M173.66,98.34a8,8,0,0,1,0,11.32l-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35A8,8,0,0,1,173.66,98.34ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"/></svg>Checklists &amp; vendors</span></li>
            <li style="--k:7"><span class="gwv3-swap__from">Timeline Genius</span><svg class="gwv3-swap__arrow" viewBox="0 0 256 256" aria-hidden="true" focusable="false"><path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z"/></svg><span class="gwv3-swap__to"><svg class="gwv3-swap__check" viewBox="0 0 256 256" aria-hidden="true" focusable="false"><path d="M173.66,98.34a8,8,0,0,1,0,11.32l-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35A8,8,0,0,1,173.66,98.34ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"/></svg>Timelines</span></li>
            <li style="--k:8"><span class="gwv3-swap__from">Cvent</span><svg class="gwv3-swap__arrow" viewBox="0 0 256 256" aria-hidden="true" focusable="false"><path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z"/></svg><span class="gwv3-swap__to"><svg class="gwv3-swap__check" viewBox="0 0 256 256" aria-hidden="true" focusable="false"><path d="M173.66,98.34a8,8,0,0,1,0,11.32l-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35A8,8,0,0,1,173.66,98.34ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"/></svg>Floor plans &amp; layouts</span></li>
            <li style="--k:9"><span class="gwv3-swap__from">PDF packets</span><svg class="gwv3-swap__arrow" viewBox="0 0 256 256" aria-hidden="true" focusable="false"><path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z"/></svg><span class="gwv3-swap__to"><svg class="gwv3-swap__check" viewBox="0 0 256 256" aria-hidden="true" focusable="false"><path d="M173.66,98.34a8,8,0,0,1,0,11.32l-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35A8,8,0,0,1,173.66,98.34ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"/></svg>One shareable event</span></li>
            <li style="--k:10"><span class="gwv3-swap__from">Google Drive</span><svg class="gwv3-swap__arrow" viewBox="0 0 256 256" aria-hidden="true" focusable="false"><path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z"/></svg><span class="gwv3-swap__to"><svg class="gwv3-swap__check" viewBox="0 0 256 256" aria-hidden="true" focusable="false"><path d="M173.66,98.34a8,8,0,0,1,0,11.32l-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35A8,8,0,0,1,173.66,98.34ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"/></svg>Files for every event</span></li>
          </ul>
        </div>
        <figure class="gw-stack gwv3-one__stack" role="img" aria-label="Twelve browser tabs — Gmail, HoneyBook, Dubsado, Word, Google Forms, Canva, Google Sheets, Aisle Planner, Timeline Genius, Cvent, a PDF packet and Google Drive — closing one by one, until a single Gatherwise tab is left showing the whole event.">
          ${STACK_V3}
        </figure>
      </div>
    </div>
  </section>

  <!-- lead to booked -->
  <!-- sales features (v3): scroll story; one client record builds up on the right as the steps are read -->
  <section id="sales" class="gwv3-sales" data-sales-story="" data-at="0">
    <div class="gwv3-sales__grid">
      <div class="gwv3-sales__head">
        <p class="gwv3-one__eyebrow">Sales features</p>
        <h2 class="gwv3-sales__title">From lead to booked to paid, <br class="gwv3-br">without leaving the file</h2>
      </div>
      <div class="gwv3-sales__steps">
        <p class="gwv3-sales__lede">The inquiry that lands on your site becomes the questionnaire, the proposal, the contract and the invoice — all attached to the same couple. Start from an event template so the fifteenth wedding doesn't get built like the first.</p>
        <ol>
${SALES_STEPS.map(([t, d], k) => `          <li class="gwv3-sales__step" data-k="${k}"><span class="gwv3-sales__n">${String(k + 1).padStart(2, "0")}</span><div><h3>${t}</h3><p>${d}</p></div></li>`).join("\n")}
        </ol>
        <p class="gwv3-sales__cta"><a href="${SIGNUP}">Try it free <span aria-hidden="true">&rarr;</span></a></p>
      </div>
      <div class="gwv3-sales__stick" aria-hidden="true">
        <div class="gwv3-sales__frame">
          <div class="rec">
            <div class="rec-head"><div><b>Nguyen × Whitmore</b><span>Sept 12 · The Glasshouse</span></div><em>One record</em></div>
            <ol class="rec-rows">
${SALES_RECORD.map(([label, meta, detail, carried], k) => `              <li class="rec-row" data-k="${k}"><div class="rec-row__in">
                <div class="rec-row__top"><span class="rec-dot">${TICK_ICON}</span><b>${label}</b><span class="rec-meta">${meta}</span></div>
                <div class="rec-row__more"><div class="rec-row__more-in">${detail}<p class="rec-carry">${LINK_ICON}${carried}</p></div></div>
              </div></li>`).join("\n")}
            </ol>
            <div class="rec-tags"><span>One record</span><span>Timeline linked</span><span>Budget linked</span><span class="rec-tags__solid">No re-typing</span></div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- testimonials (v3): one review at a time, the planners as tabs underneath -->
  <section id="testimonials" class="gwv3-tk" data-tk="">
    <div class="gwv3-tk__wrap">
      <p class="gwv3-one__eyebrow">Customer stories</p>
      <h2 class="gwv3-tk__title">From planners who made the switch</h2>
      <div class="gwv3-tk__stage">
${TK_REVIEWS.map((r, k) => `        <figure class="gwv3-tk__slide${k === 0 ? " is-on" : ""}" data-k="${k}" ${k === 0 ? "" : 'aria-hidden="true"'}>
          <div class="gwv3-tk__photo"><img src="${r.img}" alt="${r.alt}" loading="lazy" style="object-position: ${r.pos}${r.extra ?? ""}"></div>
          <div class="gwv3-tk__body">
            <svg class="gwv3-tk__mark" viewBox="0 0 64 48" aria-hidden="true" focusable="false"><path d="M0 48V29Q0 13 9 6T28 0v9q-8 1-12 6t-4 14h14v19H0Zm36 0V29q0-16 9-23t19-6v9q-8 1-12 6t-4 14h14v19H36Z"/></svg>
            <blockquote><p>“${r.quote}”</p></blockquote>
            <figcaption class="gwv3-tk__who"><img src="${r.logo}" alt="${r.co}" loading="lazy"${r.logoBg ? ` style="background: ${r.logoBg}"` : ""}><span><b>${r.name}</b><br>${r.role}, <a href="${r.site}" ${EXT}>${r.co}</a></span></figcaption>
            <p class="gwv3-tk__links"><button type="button" data-review-open="${r.id}" aria-haspopup="dialog">Read the full review</button>${r.gallery ? `<button type="button" data-gallery-open="${r.gallery}" aria-haspopup="dialog">See the wedding</button>` : ""}</p>
          </div>
        </figure>`).join("\n")}
      </div>
      <div class="gwv3-tk__people" role="tablist" aria-label="Planner reviews">
${TK_REVIEWS.map((r, k) => `        <button type="button" role="tab" class="gwv3-tk__person${k === 0 ? " is-on" : ""}" data-k="${k}" aria-selected="${k === 0}"><img src="${r.img}" alt="" style="object-position: ${r.pos}"><span><b>${r.name}</b>${r.co}</span><i class="gwv3-tk__bar" aria-hidden="true"></i></button>`).join("\n")}
      </div>
    </div>

    <dialog class="gw-modal" id="review-culver" aria-labelledby="review-culver-name">
      <div class="gw-modal__panel">
        <button type="button" class="gw-modal__close" data-review-close aria-label="Close">${CLOSE_ICON}</button>
        <header class="gw-modal__head">
          <img class="gw-review__logo" loading="lazy" src="/index_v2/rocket-science-events.png" alt="Rocket Science Events" style="background: #fff">
          <span style="font-size: 14.5px; line-height: 1.5; color: var(--gw-muted)"><strong id="review-culver-name" style="color: var(--gw-ink); font-weight: 700">Gretchen Culver</strong><br>Experience Creator &amp; Owner, <a class="gw-review__site" href="https://rocketscience.events/" ${EXT}>Rocket Science Events</a></span>
        </header>
        <div class="gw-modal__body">
          <p class="gw-modal__lede">“Simply put, I'm in love with Gatherwise.”</p>
          <p class="gw-modal__text">Simply put, I'm in love with Gatherwise. It is the planning tool I've been waiting for my whole life! I love how easy it is to use, how good it looks, and all of the thoughtful details that make my job so much easier.</p>
          <p class="gw-modal__text">You can tell that people who know events are behind Gatherwise because everything makes sense. All the elements work seamlessly together - I no longer have to have my floorplan in a different software than my timeline. Each event contains all the information my team and I need to plan and design effectively.</p>
          <p class="gw-modal__text">My clients love it too! They actually use it, which I think is the highest compliment that could be paid to an app these days. Finally, I love that every day a new feature is added, making Gatherwise more robust and helpful. This will be the last planning software I ever use.</p>
        </div>
      </div>
    </dialog>

    <dialog class="gw-modal" id="review-kelly" aria-labelledby="review-kelly-name">
      <div class="gw-modal__panel">
        <button type="button" class="gw-modal__close" data-review-close aria-label="Close">${CLOSE_ICON}</button>
        <header class="gw-modal__head">
          <img class="gw-review__logo" loading="lazy" src="/index_v2/overjoyed.png" alt="Overjoyed Weddings &amp; Events">
          <span style="font-size: 14.5px; line-height: 1.5; color: var(--gw-muted)"><strong id="review-kelly-name" style="color: var(--gw-ink); font-weight: 700">Candace Kelly</strong><br>Owner &amp; Lead Planner/Designer, <a class="gw-review__site" href="https://www.overjoyedweddingsandevents.com/" ${EXT}>Overjoyed Weddings &amp; Events</a></span>
        </header>
        <div class="gw-modal__body">
          <p class="gw-modal__lede">“Gatherwise has become such a meaningful part of how I organize our events and thoughtfully guide our couples through the planning process. Having both our event-planning system and website created through Gatherwise has helped everything feel more cohesive and aligned with the elevated experience we want to provide.”</p>
          <p class="gw-modal__text">We switched to Gatherwise in the middle of one of our most complex weddings: Molly and Peter's three-day celebration in Cashiers. The brand-new venue they had booked wasn't finished in time, so we built the entire wedding from the ground up on a property that meant a great deal to their family. We turned an open field into a full event, with multiple tents, rentals, and a long list of vendors. In the end, it made the weekend even more special.</p>
          <p class="gw-modal__text">Around that time, we dropped all of our other planning software and moved everything into Gatherwise. It was the perfect fit for the kind of weddings we plan. Every vendor detail, document, and timeline lived in one place, which kept a multi-day build-out organized from start to finish.</p>
          <p class="gw-modal__text">It made a difference for our couple, too. With their plans changing so close to the wedding, the last thing they needed was to juggle several different apps. Gatherwise gave them one clear, visual place to see their documents and timeline, so they always knew where things stood.</p>
          <p class="gw-modal__text">For a boutique, full-service planning studio like ours, Gatherwise has become exactly what we needed.</p>
          <button type="button" class="gw-btn gw-btn--ghost gw-modal__cta" data-gallery-open="gallery-kelly" aria-haspopup="dialog">See the wedding</button>
        </div>
      </div>
    </dialog>

    <dialog class="gw-lightbox" id="gallery-kelly" aria-label="Molly and Peter's wedding, planned by Overjoyed Weddings &amp; Events in Gatherwise">
      <button type="button" class="gw-lightbox__close" data-gallery-close aria-label="Close">${CLOSE_ICON}</button>
      <p class="gw-lightbox__title">Molly &amp; Peter's wedding · Planned by Overjoyed Weddings &amp; Events in Gatherwise</p>
      <div class="gw-lightbox__stage">
        <figure class="gw-lightbox__slide is-active" data-gallery-slide>
          <img loading="lazy" src="/index_v2/overjoyed-molly-peter-0-tents.webp" width="1024" height="1536" alt="Aerial view of the clear and sailcloth tents set up in an open field, with the couple walking across the lawn.">
          <figcaption class="gw-lightbox__credit">Photo credit: Kelsey Nelson</figcaption>
        </figure>
        <figure class="gw-lightbox__slide" data-gallery-slide>
          <img loading="lazy" src="/index_v2/overjoyed-molly-peter-1-ceremony.webp" width="1024" height="1535" alt="Molly and Peter kiss in the aisle under a clear ceremony tent as guests cheer.">
          <figcaption class="gw-lightbox__credit">Photo credit: Kelsey Nelson</figcaption>
        </figure>
        <figure class="gw-lightbox__slide" data-gallery-slide>
          <img loading="lazy" src="/index_v2/overjoyed-molly-peter-2-reception.webp" width="1024" height="1535" alt="Reception tables with green linens, gold chairs and greenery-wrapped tent poles.">
          <figcaption class="gw-lightbox__credit">Photo credit: Kelsey Nelson</figcaption>
        </figure>
        <figure class="gw-lightbox__slide" data-gallery-slide>
          <img loading="lazy" src="/index_v2/overjoyed-molly-peter-3-first-dance.webp" width="1024" height="1535" alt="Peter lifts Molly during their first dance under the sailcloth tent's chandeliers.">
          <figcaption class="gw-lightbox__credit">Photo credit: Kelsey Nelson</figcaption>
        </figure>
      </div>
      <button type="button" class="gw-lightbox__nav gw-lightbox__nav--prev" data-gallery-prev aria-label="Previous photo">${ARROW_LEFT}</button>
      <button type="button" class="gw-lightbox__nav gw-lightbox__nav--next" data-gallery-next aria-label="Next photo">${ARROW_RIGHT}</button>
      <p class="gw-lightbox__count" data-gallery-count aria-live="polite">1 / 4</p>
    </dialog>

    <dialog class="gw-modal" id="review-hirata-sung" aria-labelledby="review-hirata-sung-name">
      <div class="gw-modal__panel">
        <button type="button" class="gw-modal__close" data-review-close aria-label="Close">${CLOSE_ICON}</button>
        <header class="gw-modal__head">
          <img class="gw-review__logo" loading="lazy" src="/index_v2/neu-events.png" alt="neu events" style="background: #fff">
          <span style="font-size: 14.5px; line-height: 1.5; color: var(--gw-muted)"><strong id="review-hirata-sung-name" style="color: var(--gw-ink); font-weight: 700">Mona L. Hirata-Sung</strong><br>Owner &amp; Lead Planner, <a class="gw-review__site" href="https://www.neuevents.com/" ${EXT}>neu events</a></span>
        </header>
        <div class="gw-modal__body">
          <p class="gw-modal__lede">“They help me look more professional in front of clients.”</p>
          <p class="gw-modal__text">I use Gatherwise to manage my clients’ events, create timelines, keep everyone organized and on the same page, and identify tasks. Its reusable templates help streamline our processes, save time, and keep things organized and efficient, and they help me look more professional in front of clients.</p>
          <p class="gw-modal__text">What I like most is the team behind Gatherwise. They’re extremely responsive and supportive, hear me, and take my requests and suggestions into consideration. I appreciate that they develop the software in a way that meets my needs and meets me where I’m at.</p>
        </div>
      </div>
    </dialog>

    <dialog class="gw-modal" id="review-farkas" aria-labelledby="review-farkas-name">
      <div class="gw-modal__panel">
        <button type="button" class="gw-modal__close" data-review-close aria-label="Close">${CLOSE_ICON}</button>
        <header class="gw-modal__head">
          <img class="gw-review__logo" loading="lazy" src="https://5e364458276059f98e6f71fb28ad5255.cdn.bubble.io/f1776888406327x121972771338876960/farkas.png" alt="Farkas Events">
          <span style="font-size: 14.5px; line-height: 1.5; color: var(--gw-muted)"><strong id="review-farkas-name" style="color: var(--gw-ink); font-weight: 700">Paige Farkas</strong><br>Owner &amp; Lead Planner, <a class="gw-review__site" href="https://farkasevents.com/" ${EXT}>Farkas Events</a></span>
        </header>
        <div class="gw-modal__body">
          <p class="gw-modal__lede">“An absolute game changer as a solo planner managing multiple couples.”</p>
          <p class="gw-modal__text">As a solo planner managing multiple couples at once, Gatherwise has been an absolute game changer. Everything I used to keep in three different places now lives on one event — the budget, the task list, the vendors — and they link to each other, so I'm not reconciling a spreadsheet against my notes the week of.</p>
          <p class="gw-modal__text">My clients can log in and collaborate without the usual back-and-forth, which alone has saved me hours every week. And the drag-and-drop timeline is the standout — I build it once, move things when the day changes, and everyone gets the version that's actually current.</p>
        </div>
      </div>
    </dialog>

    <dialog class="gw-modal" id="review-martin" aria-labelledby="review-martin-name">
      <div class="gw-modal__panel">
        <button type="button" class="gw-modal__close" data-review-close aria-label="Close">${CLOSE_ICON}</button>
        <header class="gw-modal__head">
          <img class="gw-review__logo" loading="lazy" src="/index_v2/martin-and-co.jpg" alt="Martin &amp; Co. Premier Event Planning" style="background: #000">
          <span style="font-size: 14.5px; line-height: 1.5; color: var(--gw-muted)"><strong id="review-martin-name" style="color: var(--gw-ink); font-weight: 700">Shelby Martin</strong><br>Co-Owner &amp; Lead Planner, <a class="gw-review__site" href="https://www.martinco-events.com/" ${EXT}>Martin &amp; Co</a></span>
        </header>
        <div class="gw-modal__body">
          <p class="gw-modal__lede">“Our clients love having everything for their event in one place.”</p>
          <p class="gw-modal__text">We have had such a positive experience using Gatherwise at Martin &amp; Co. It has significantly improved the way we manage our planning process and has helped us create a more streamlined, organized experience for both our team and our clients. Our clients especially love having everything related to their event in one centralized place, which has made communication, organization, and collaboration so much easier throughout the planning process.</p>
          <p class="gw-modal__text">One of the things that truly sets Gatherwise apart, though, is the team behind the platform. They are incredibly responsive whenever we have questions, need assistance, or want to provide feedback. On multiple occasions, I've shared general feedback or suggestions about the platform and have later been able to directly see those ideas incorporated into updates and new features. It is refreshing to work with a company that not only asks for feedback, but genuinely listens to its users and acts on it.</p>
          <p class="gw-modal__text">Their customer support also feels incredibly personal. When I've had questions about certain features, the team has even gone out of their way to create personalized screen-share videos walking me through exactly how something works. That level of service and attention is rare and makes us feel like we are working with a true partner rather than simply using another software platform.</p>
          <p class="gw-modal__text">I also love that Gatherwise is constantly evolving. They are regularly introducing new features and improvements based on user feedback and industry trends, and it has been exciting to watch the platform continue to grow.</p>
          <p class="gw-modal__text">I would highly recommend Gatherwise to any event planner looking to improve their internal processes, elevate their services, and provide an even better experience for their clients. It has become an invaluable part of how we operate at Martin &amp; Co., and we are excited to continue growing alongside the platform.</p>
        </div>
      </div>
    </dialog>
  </section>

  <!-- everything in one place: a card per feature, each linking to its guide -->
  <section id="everything" class="gwv3-feat">
    <div class="gwv3-feat__wrap">
      <div class="gwv3-feat__head">
        <div>
          <p class="gwv3-one__eyebrow">All-in-one event management</p>
          <h2 class="gwv3-feat__title">Everything a planner needs, in one place</h2>
        </div>
        <a class="gwv3-feat__all" href="/docs" ${EXT}>Browse all guides</a>
      </div>
${FEATURES.map(([g, lede, items]) => `      <div class="gwv3-feat__group">
        <div class="gwv3-feat__label"><h3>${g}</h3><p>${lede}</p></div>
        <ul class="gwv3-feat__grid">
${items.map(([i, t, d, doc]) => `          <li><div class="gwv3-feat__card" data-doc="${doc}"><span class="gwv3-feat__ico"><svg viewBox="0 0 256 256" aria-hidden="true" focusable="false">${PH[i]}</svg></span><b>${t}</b><span class="gwv3-feat__d">${d}</span></div></li>`).join("\n")}
        </ul>
      </div>`).join("\n")}
    </div>
  </section>

  <!-- smart timelines -->
  <section id="timelines" class="gwv3-tl">
    <div class="gwv3-tl__in">
      <div class="gwv3-tl__grid">
        <div>
          <p class="gwv3-one__eyebrow">Event timelines</p>
          <h2 class="gwv3-feat__title">The day-of timeline, drag and drop</h2>
          <p class="gwv3-tl__lede">Share it the way each person needs it — a clean PDF, or a live link that updates itself as you tweak, so you're never re-sending. Filter the timeline so each vendor sees only their part, and invite clients and vendors to collaborate across as many versions as the event calls for.</p>
          <p class="gwv3-tl__cta gwv4-tl__cta"><a class="gw-btn gw-btn--link" href="${SIGNUP}">Try it free</a></p>
        </div>
        <figure class="gwv3-tl__video">
        <div class="gw-timeline-frame gw-timeline-vimeo">
          <!-- Vimeo in background mode: muted, looping, no controls. dnt=1 keeps
               Vimeo from setting tracking cookies. TimelineVideoTrigger sets
               src as the section approaches, then plays it from the start
               whenever it scrolls into view and pauses it off screen.
               (The older screencast is still in public/index_v2/timeline.mp4.) -->
          <iframe class="gw-timeline-vimeo__player" data-vimeo-timeline="" data-src="https://player.vimeo.com/video/1253230178?background=1&amp;dnt=1&amp;autopause=0" title="Gatherwise timeline walkthrough: building a multi-day event timeline with times, locations and assigned vendors, guests and client team" allow="autoplay; fullscreen; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" tabindex="-1"></iframe>
        </div>
        </figure>
      </div>
      <ol class="gwv3-tl__wins">
        <li><span class="gwv4-tl__ico"><svg viewBox="0 0 256 256" aria-hidden="true" focusable="false">${PH["share-network"]}</svg></span><div><h3>Share a live link or a PDF</h3><p>Export any timeline as a PDF, or share it as a live link. Tweak the run of show and the link updates itself — so you're not re-sending a new file every time something moves.</p></div></li>
        <li><span class="gwv4-tl__ico"><svg viewBox="0 0 256 256" aria-hidden="true" focusable="false">${PH["funnel-simple"]}</svg></span><div><h3>A custom version per vendor</h3><p>Filter the timeline to each vendor and export their own version — the caterer sees catering, the band sees the band. No one wades through the parts that aren't theirs.</p></div></li>
        <li><span class="gwv4-tl__ico"><svg viewBox="0 0 256 256" aria-hidden="true" focusable="false">${PH["users-three"]}</svg></span><div><h3>Invite, collaborate, version freely</h3><p>Invite clients and vendors to view and collaborate on the timeline — and create as many versions as you want, for different days, parties or what-ifs.</p></div></li>
      </ol>
    </div>
  </section>

  <!-- built for planners -->
  <section id="why" style="background: #fcfaf5; padding: var(--gw-section-y) var(--gw-gutter)">
    <div style="max-width: 1180px; margin: 0 auto">
      <div style="max-width: 52em">
        <p class="gwv3-one__eyebrow">Not a generic CRM</p>
        <h2 class="gwv3-feat__title">Built for the way planners actually work</h2>
        <p style="font-size: 17.5px; line-height: 1.7; color: var(--gw-muted); margin: 20px 0 0; text-wrap: pretty">Generic client-management tools are good at pipelines and bad at events. They have no seating, no floor plans, no guest lists, no day-of timeline — so that half of the job ends up back in spreadsheets and documents.</p>
      </div>
      <div class="gwv4-cmp-wrap" style="overflow-x: auto; margin: clamp(30px, 4vw, 44px) 0 0">
        <table class="gw-cmp">
          <thead>
            <tr>
              <th scope="col" class="gw-cmp__feature">What running an event actually takes</th>
              <th scope="col" class="gw-cmp__col gw-cmp__col--gw">Gatherwise</th>
              <th scope="col" class="gw-cmp__col">A generic CRM</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row" class="gw-cmp__feature">Drag-and-drop day-of timelines, exported per vendor</th>
              <td class="gw-cmp__cell" data-col="Gatherwise">${MARK_YES}</td>
              <td class="gw-cmp__cell" data-col="A generic CRM">${MARK_NO}</td>
            </tr>
            <tr>
              <th scope="row" class="gw-cmp__feature">Seating charts and floor plans drawn to the room</th>
              <td class="gw-cmp__cell" data-col="Gatherwise">${MARK_YES}</td>
              <td class="gw-cmp__cell" data-col="A generic CRM">${MARK_NO}</td>
            </tr>
            <tr>
              <th scope="row" class="gw-cmp__feature">Guest lists, RSVPs and meal choices</th>
              <td class="gw-cmp__cell" data-col="Gatherwise">${MARK_YES}</td>
              <td class="gw-cmp__cell" data-col="A generic CRM">${MARK_NO}</td>
            </tr>
            <tr>
              <th scope="row" class="gw-cmp__feature">Budgets, invoices and payments per event</th>
              <td class="gw-cmp__cell" data-col="Gatherwise">${MARK_YES}</td>
              <td class="gw-cmp__cell" data-col="A generic CRM">${MARK_NO}<span class="gw-mark__note">Spreadsheet</span></td>
            </tr>
            <tr>
              <th scope="row" class="gw-cmp__feature">A client portal your couples actually use</th>
              <td class="gw-cmp__cell" data-col="Gatherwise">${MARK_YES}</td>
              <td class="gw-cmp__cell" data-col="A generic CRM">${MARK_NO}<span class="gw-mark__note">Emailed files</span></td>
            </tr>
            <tr>
              <th scope="row" class="gw-cmp__feature">Leads, proposals, contracts and a pipeline</th>
              <td class="gw-cmp__cell" data-col="Gatherwise">${MARK_YES}</td>
              <td class="gw-cmp__cell" data-col="A generic CRM">${MARK_YES}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <!-- phones: the same comparison as two plain lists, so it reads without a grid -->
      <div class="gwv4-cmp-m">
        <p class="gwv4-cmp-m__h">Only in Gatherwise</p>
        <ul>
          <li>${MARK_YES}<div><b>Drag-and-drop day-of timelines, exported per vendor</b><span>Not in a generic CRM</span></div></li>
          <li>${MARK_YES}<div><b>Seating charts and floor plans drawn to the room</b><span>Not in a generic CRM</span></div></li>
          <li>${MARK_YES}<div><b>Guest lists, RSVPs and meal choices</b><span>Not in a generic CRM</span></div></li>
          <li>${MARK_YES}<div><b>Budgets, invoices and payments per event</b><span>In a generic CRM: a spreadsheet</span></div></li>
          <li>${MARK_YES}<div><b>A client portal your couples actually use</b><span>In a generic CRM: emailed files</span></div></li>
        </ul>
        <p class="gwv4-cmp-m__h">In both</p>
        <ul>
          <li>${MARK_YES}<div><b>Leads, proposals, contracts and a pipeline</b></div></li>
        </ul>
      </div>
    </div>
  </section>

  <!-- mobile / event day (v3): a compact dark banner, the phones breaking out of its top.
       The previous full-width dark section is in legacySections.ts. -->
  <section id="mobile" class="gwv3-mob">
    <div class="gwv3-mob__card">
      <div class="gwv3-mob__txt">
        <p class="gwv3-one__eyebrow">Mobile app</p>
        <h2 class="gwv3-mob__title">On the day, it's in your hand</h2>
        <p class="gwv3-mob__lede">Real-time notifications, client messages, and the timeline, guest list and vendor contacts with you on the floor.</p>
        <a class="gwv3-mob__badge" href="${APPSTORE}" ${EXT}><img loading="lazy" src="/index_v2/app-store-badge.svg" width="135" height="40" alt="Download Gatherwise on the App Store"></a>
      </div>
      <figure class="gwv3-mob__phones"><img loading="lazy" src="https://5e364458276059f98e6f71fb28ad5255.cdn.bubble.io/f1763628803505x608196859878909200/mobile-screens.png" alt="Two Gatherwise phone screens showing day-of notifications and a client message thread."></figure>
    </div>
  </section>

  <!-- pricing (v3): what differs per plan in each card; what every plan gets, once, underneath.
       The previous layout is in legacySections.ts. -->
  <section id="pricing" class="gwv3-price">
    <div class="gwv3-price__in">
      <p class="gwv3-one__eyebrow">Pricing</p>
      <h2 class="gwv3-feat__title">Simple, transparent pricing</h2>
      <p class="gwv3-price__lede">Choose the best plan for your team. Pay by the month and cancel at any time. <br>Every plan includes the full feature set. The tiers change how much you can run at once — and Elite adds per-tab permissions for clients and team members.</p>
      <div class="gwv3-price__plans">
        <article class="gwv3-plan">
          <div class="gwv3-plan__top"><h3>Starter</h3></div>
          <p class="gwv3-plan__blurb">For a solo planner with a full but finite season.</p>
          <p class="gwv3-plan__price"><b>$29</b><span>/month</span></p>
          <a class="gwv3-plan__btn gwv3-plan__btn--line" href="${SIGNUP}">Sign up</a>
          <ul><li>${CHECK}<span>15 active projects</span></li><li>${CHECK}<span>1 questionnaire</span></li><li>${CHECK}<span>1 admin + 1 team member</span></li><li>${CHECK}<span>Shared access for clients and team</span></li></ul>
        </article>
        <article class="gwv3-plan is-pop">
          <div class="gwv3-plan__top"><h3>Professional</h3><span class="gwv3-plan__chip"><span class="gwv4-wide">Most </span>popular</span></div>
          <p class="gwv3-plan__blurb">For a small studio running several couples at once.</p>
          <p class="gwv3-plan__price"><b>$59</b><span>/month</span></p>
          <a class="gwv3-plan__btn" href="${SIGNUP}">Sign up</a>
          <ul><li>${CHECK}<span>40 active projects</span></li><li>${CHECK}<span>3 questionnaires</span></li><li>${CHECK}<span>2 admins + 2 team <span class="gwv3-nw">members ${SEAT_INFO}</span></span></li><li>${CHECK}<span>Shared access for clients and team</span></li></ul>
        </article>
        <article class="gwv3-plan">
          <div class="gwv3-plan__top"><h3>Elite</h3></div>
          <p class="gwv3-plan__blurb">For a team with no ceiling on the season.</p>
          <p class="gwv3-plan__price"><b>$149</b><span>/month</span></p>
          <a class="gwv3-plan__btn gwv3-plan__btn--line" href="${SIGNUP}">Sign up</a>
          <ul><li>${CHECK}<span>Unlimited projects</span></li><li>${CHECK}<span>Unlimited questionnaires</span></li><li>${CHECK}<span>2 admins + 2 team <span class="gwv3-nw">members ${SEAT_INFO}</span></span></li><li>${CHECK}<span>View-only or edit access, per tab</span></li></ul>
        </article>
      </div>
      <div class="gwv3-price__ent">
        <div>
          <p class="gwv3-price__ent-h"><b>Enterprise</b><span>Custom pricing</span></p>
          <p>For larger firms that need it built around them — everything in Elite, plus custom features and workflows and dedicated support and onboarding. Reach out and we'll put together a quote.</p>
        </div>
        <a class="gwv3-plan__btn gwv3-plan__btn--line" href="${DEMO}" ${EXT}>Contact us</a>
      </div>
      <div class="gwv3-price__every">
        <p class="gwv3-one__eyebrow">Included in every plan</p>
        <ul><li>${CHECK}Client lead inquiry form</li><li>${CHECK}Unlimited clients</li><li>${CHECK}Timeline creation</li><li>${CHECK}Task checklists</li><li>${CHECK}Vendor management</li><li>${CHECK}Client invoicing</li><li>${CHECK}Payment processing</li><li>${CHECK}Event templates</li><li>${CHECK}Guest management</li><li>${CHECK}Seating and layout</li><li>${CHECK}Moodboards</li></ul>
      </div>
    </div>
  </section>

  <!-- FAQ (v3): heading on the left, the questions on the right -->
  <section id="faq" class="gwv3-faq">
    <div class="gwv3-faq__in">
      <div class="gwv3-faq__head">
        <p class="gwv3-one__eyebrow">Questions</p>
        <h2 class="gwv3-feat__title">Before you start</h2>
      </div>
      <div class="gwv3-faq__list">
        <details class="gwv3-faq__item">
          <summary><h3>Is this only for wedding planners?</h3><span class="gwv3-faq__icon" aria-hidden="true"></span></summary>
          <p>It's built for event and wedding planners. Weddings are a core use case — which is why it has day-of timelines, seating and floor plans, and guest lists rather than a generic pipeline — but the same tools fit corporate events, galas, showers and social events just as well. Most wedding planners run those too, and it's one place for all of them.</p>
        </details>
        <details class="gwv3-faq__item">
          <summary><h3>How does the 14-day free trial work?</h3><span class="gwv3-faq__icon" aria-hidden="true"></span></summary>
          <p>Fourteen days on Professional. Build a real event in it — that's the only way to know. There's no free tier after the trial, so if it isn't earning its keep you simply don't continue.</p>
        </details>
        <details class="gwv3-faq__item">
          <summary><h3>What counts toward my project limit?</h3><span class="gwv3-faq__icon" aria-hidden="true"></span></summary>
          <p>Only <em>active</em> events. Once an event is over you archive it — it stops counting toward your limit but stays fully intact, so last season's timelines, layouts and invoices are still there to look up or copy from. In practice the limit is how many events you're running at once, not how many you've ever run.</p>
        </details>
        <details class="gwv3-faq__item">
          <summary><h3>Can I import my existing clients and vendors?</h3><span class="gwv3-faq__icon" aria-hidden="true"></span></summary>
          <p>Bring your list and we'll help you get it in during the trial — send it over in whatever shape it's currently in. If you'd rather not hand it off, most solo planners add clients as each event starts and are current within a week.</p>
        </details>
        <details class="gwv3-faq__item">
          <summary><h3>Do my clients need an account to view timelines and layouts?</h3><span class="gwv3-faq__icon" aria-hidden="true"></span></summary>
          <p>Your couples get their own client portal — but there's no password to set up or remember. You send them a secure <strong style="color: var(--gw-ink); font-weight: 600">magic link</strong>, they tap it, and they're in. It's the same idea as the "email me a login link" button you've used on other sites: one tap, no password to forget. Inside, they can follow timelines and layouts, comment on tasks, and share files. And if you only need someone to <em>see</em> a timeline or layout — a vendor or a venue contact — you can export and send it, with no login at all.</p>
        </details>
        <details class="gwv3-faq__item">
          <summary><h3>Is there a mobile app?</h3><span class="gwv3-faq__icon" aria-hidden="true"></span></summary>
          <p>Yes. On iPhone, download it <a href="${APPSTORE}" ${EXT}>on the App Store</a> — real-time notifications, client messages, and your event information with you on the floor. It's the day-of companion to the full app, not a replacement for it. There's an Android version too — email <a href="mailto:support@gatherwise.io">support@gatherwise.io</a> and we'll get you set up.</p>
        </details>
        <details class="gwv3-faq__item">
          <summary><h3>What happens in my slow season — can I change plans?</h3><span class="gwv3-faq__icon" aria-hidden="true"></span></summary>
          <p>Move up or down between plans as your load changes, and cancel any month. Billing is a flat monthly rate, so a heavy May doesn't cost more than a quiet January — and your past events stay where you left them.</p>
        </details>
      </div>
    </div>
  </section>

  <!-- founders with planners at WeddingMBA -->
  <section id="weddingmba" class="gw-mba">
    <div class="gw-mba__inner">
      <div class="gw-mba__copy">
        <p class="gwv3-one__eyebrow">WeddingMBA 2026 &middot; Las Vegas</p>
        <h2 class="gwv3-feat__title">Built with planners, not just for them</h2>
        <p class="gw-mba__text">Our founders, Alex and Stephanie, spend their time with planners, on the floor at WeddingMBA in Las Vegas and in conversations all year, and turn what they hear into the features we build next. A lot of what&rsquo;s in Gatherwise today started as a planner saying &ldquo;I wish it could&hellip;&rdquo;</p>
      </div>
      <div class="gw-mba__photos">
        <div class="gw-mba__grid">
          <img class="gw-mba__team" loading="lazy" decoding="async" src="/index_v2/weddingmba/team.webp" width="1600" height="1031" alt="Alex and Stephanie with planners at the Gatherwise booth at WeddingMBA 2026 in Las Vegas.">
          <img loading="lazy" decoding="async" src="/index_v2/weddingmba/booth-demo.webp" width="900" height="900" alt="Alex giving planners a Gatherwise demo at the WeddingMBA 2026 booth.">
          <img loading="lazy" decoding="async" src="/index_v2/weddingmba/booth-chat.webp" width="900" height="900" alt="Stephanie talking with a planner beside a Gatherwise demo screen at WeddingMBA 2026.">
          <img class="gw-mba__founders" loading="lazy" decoding="async" src="/index_v2/weddingmba/founders.webp" width="1000" height="895" alt="Gatherwise founders Alex Lee and Stephanie Chang in front of the WeddingMBA 2026 backdrop, wearing exhibitor badges.">
        </div>
      </div>
    </div>
  </section>

  <!-- closing CTA (v4): echoes the hero, centred, with the same trial form -->
  <section class="gwv4-close" aria-labelledby="gwv4-close-title">
    <div class="gwv4-close__inner">
      <p class="gwv3-one__eyebrow">Start your trial</p>
      <h2 id="gwv4-close-title" class="gwv4-close__title">Trusted by planners across North America and Europe</h2>
      <p class="gwv4-close__text">Join the planners who trust Gatherwise to impress clients, stay organized, and save hours.</p>
      <div class="gwv3-hero__form gwv4-close__form" data-trial-form="">
        <input type="email" placeholder="you@yourstudio.com" autocomplete="email" aria-label="Work email">
        <a href="${SIGNUP}">Start free trial</a>
      </div>
      <p class="gwv4-close__note">14-day free trial &middot; No credit card required<span class="gwv4-sep"> &middot; </span><a href="${DEMO}" ${EXT}>Book a demo</a></p>
    </div>
  </section>

</main>

<!-- footer -->
<footer class="gw-site-footer gwv3-foot">
  <div class="gw-site-footer__inner">
    <div class="gw-site-footer__brand">
      <img loading="lazy" src="${LOGO}" alt="Gatherwise" width="1500" height="178" style="width: 184px; max-width: none; height: auto; display: block; filter: brightness(0) invert(1); opacity: 0.9">
      <p style="font-size: 15px; line-height: 1.65; color: rgb(var(--gw-parchment-rgb) / 0.6); margin: 18px 0 0; max-width: 26em">Event planning software and CRM for planners — solo or with a team. Timelines, seating, guests, vendors, budgets and billing in one place.</p>
    </div>
    <nav aria-label="Product" class="gw-site-footer__nav">
      <h2 class="gwv3-foot__h">Product</h2>
      <a class="gwv2-footlink" href="#timelines" style="font-size: 14.5px; color: rgb(var(--gw-parchment-rgb) / 0.7); text-decoration: none">Smart timelines</a>
      <a class="gwv2-footlink" href="#main" style="font-size: 14.5px; color: rgb(var(--gw-parchment-rgb) / 0.7); text-decoration: none">Seating &amp; layouts</a>
      <a class="gwv2-footlink" href="#sales" style="font-size: 14.5px; color: rgb(var(--gw-parchment-rgb) / 0.7); text-decoration: none">Proposals &amp; invoicing</a>
      <a class="gwv2-footlink" href="#everything" style="font-size: 14.5px; color: rgb(var(--gw-parchment-rgb) / 0.7); text-decoration: none">All features</a>
      <a class="gwv2-footlink" href="#mobile" style="font-size: 14.5px; color: rgb(var(--gw-parchment-rgb) / 0.7); text-decoration: none">Mobile app</a>
    </nav>
    <nav aria-label="Resources" class="gw-site-footer__nav">
      <h2 class="gwv3-foot__h">Resources</h2>
      <a class="gwv2-footlink" href="#pricing" style="font-size: 14.5px; color: rgb(var(--gw-parchment-rgb) / 0.7); text-decoration: none">Pricing</a>
      <a class="gwv2-footlink" href="${SUPPORT_EMAIL}" style="font-size: 14.5px; color: rgb(var(--gw-parchment-rgb) / 0.7); text-decoration: none">Support</a>
      <a class="gwv2-footlink" href="#faq" style="font-size: 14.5px; color: rgb(var(--gw-parchment-rgb) / 0.7); text-decoration: none">FAQ</a>
      <a class="gwv2-footlink" href="/compare" style="font-size: 14.5px; color: rgb(var(--gw-parchment-rgb) / 0.7); text-decoration: none">Compare alternatives</a>
      <a class="gwv2-footlink" href="${DEMO}" ${EXT} style="font-size: 14.5px; color: rgb(var(--gw-parchment-rgb) / 0.7); text-decoration: none">Book a demo</a>
    </nav>
    <nav aria-label="Compare" class="gw-site-footer__nav">
      <h2 class="gwv3-foot__h">Compare</h2>
      <a class="gwv2-footlink" href="/compare/honeybook" style="font-size: 14.5px; color: rgb(var(--gw-parchment-rgb) / 0.7); text-decoration: none">HoneyBook alternative</a>
      <a class="gwv2-footlink" href="/compare/aisle-planner" style="font-size: 14.5px; color: rgb(var(--gw-parchment-rgb) / 0.7); text-decoration: none">Aisle Planner alternative</a>
      <a class="gwv2-footlink" href="/compare/planning-pod" style="font-size: 14.5px; color: rgb(var(--gw-parchment-rgb) / 0.7); text-decoration: none">Planning Pod alternative</a>
      <a class="gwv2-footlink" href="/compare/timeline-genius" style="font-size: 14.5px; color: rgb(var(--gw-parchment-rgb) / 0.7); text-decoration: none">Timeline Genius alternative</a>
      <a class="gwv2-footlink" href="/compare/harpsen" style="font-size: 14.5px; color: rgb(var(--gw-parchment-rgb) / 0.7); text-decoration: none">Harpsen alternative</a>
      <a class="gwv2-footlink" href="/compare/rock-paper-coin" style="font-size: 14.5px; color: rgb(var(--gw-parchment-rgb) / 0.7); text-decoration: none">Rock Paper Coin alternative</a>
    </nav>
    <nav aria-label="Company" class="gw-site-footer__nav">
      <h2 class="gwv3-foot__h">Company</h2>
      <a class="gwv2-footlink" href="${CONTACT_EMAIL}" style="font-size: 14.5px; color: rgb(var(--gw-parchment-rgb) / 0.7); text-decoration: none">Contact</a>
      <a class="gwv2-footlink" href="${LOGIN}" style="font-size: 14.5px; color: rgb(var(--gw-parchment-rgb) / 0.7); text-decoration: none">Log In</a>
      <a class="gwv2-footlink" href="${SIGNUP}" style="font-size: 14.5px; color: rgb(var(--gw-parchment-rgb) / 0.7); text-decoration: none">Start free trial</a>
    </nav>
    <nav aria-label="Legal" class="gw-site-footer__nav">
      <h2 class="gwv3-foot__h">Legal</h2>
      <a class="gwv2-footlink" href="${PRIVACY}" ${EXT} style="font-size: 14.5px; color: rgb(var(--gw-parchment-rgb) / 0.7); text-decoration: none">Privacy</a>
      <a class="gwv2-footlink" href="${TERMS}" ${EXT} style="font-size: 14.5px; color: rgb(var(--gw-parchment-rgb) / 0.7); text-decoration: none">Terms</a>
      <a class="gwv2-footlink" href="/cookies" style="font-size: 14.5px; color: rgb(var(--gw-parchment-rgb) / 0.7); text-decoration: none">Cookie policy</a>
      <a class="gwv2-footlink" href="#cookie-settings" style="font-size: 14.5px; color: rgb(var(--gw-parchment-rgb) / 0.7); text-decoration: none">Cookie settings</a>
    </nav>
  </div>
  <div class="gw-footer">
    <span>© <span data-current-year="">${new Date().getFullYear()}</span> Gatherwise, Inc.</span>
    <div class="gw-footer__end">
      <span>Built for event and wedding planners.</span>
      <span class="gw-social">
        <a class="gwv2-social" href="${INSTAGRAM}" ${EXT} aria-label="Gatherwise on Instagram">${IG_ICON}</a>
        <a class="gwv2-social" href="${FACEBOOK}" ${EXT} aria-label="Gatherwise on Facebook">${FB_ICON}</a>
      </span>
    </div>
  </div>
</footer>
`;

export default function IndexNewPage() {
  return (
    <>
      <div
        className={`${cormorant.variable} ${dmSans.variable} ${playfair.variable} gwv2 gwv4`}
        dangerouslySetInnerHTML={{ __html: PAGE_HTML }}
      />
      <HeroTrialEnhancer />
      <TrialForms />
      <CurrentYear />
      <HeroSettings />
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
