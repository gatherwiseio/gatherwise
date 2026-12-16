// Everything the homepage says, in one place. The section components in
// app/components/marketing render it; change words here, not in the markup.
import { RecLine, RecQA, RecSign } from "../components/marketing/ScrollStory";
import { Highlight, type Link } from "../components/marketing/primitives";
import type { Review } from "../components/marketing/Testimonials";
import { STACK_ANIMATION_HTML } from "../index_v2/stackAnimation";

// ---- Links -------------------------------------------------------------------
export const SIGNUP = "https://app.gatherwise.io/login?m=signup";
export const LOGIN = "https://app.gatherwise.io/login";
// Shared by the compare and feature pages; the homepage uses HOME_DEMO.
export const DEMO = "https://calendly.com/alex-gatherwise/30min";
const HOME_DEMO = "https://app.gatherwise.io/book?host=alex&type=gatherwise-demo";
// Legal pages will live on the app subdomain.
const PRIVACY = "https://app.gatherwise.io/legal?tab=privacy";
const TERMS = "https://app.gatherwise.io/legal?tab=terms";
const APPSTORE = "https://apps.apple.com/us/app/gatherwise/id6755325275";
const LOGO = "https://5e364458276059f98e6f71fb28ad5255.cdn.bubble.io/f1715799780276x587257126953273300/logo-no-background.png";

const demo = (label: string): Link => ({ label, href: HOME_DEMO, external: true });
const signup = (label: string): Link => ({ label, href: SIGNUP });

// ---- Header ------------------------------------------------------------------
export const header = {
  logo: { src: LOGO, alt: "Gatherwise", href: "#main" },
  links: [
    { label: "Features", href: "#product", features: true },
    { label: "Pricing", href: "#pricing" },
    { label: "Compare", href: "/compare" },
    demo("Book Demo"),
  ],
  login: { label: "Log In", href: LOGIN },
  cta: signup("Start free trial"),
};

// ---- Hero --------------------------------------------------------------------
const trial = { placeholder: "you@yourstudio.com", label: "Start free trial", href: SIGNUP };
const trialNotes = ["14-day free trial", "No credit card required"];

export const hero = {
  eyebrow: "Event planning software for event pros",
  title: (
    <>
      <Highlight>Effortless</Highlight> event planning <br />
      starts here
    </>
  ),
  lede: "From inquiry to layout, all in one tool.",
  trial,
  notes: trialNotes,
  noteLink: demo("Talk to a human first"),
  loop: {
    src: "/index_v2/hero-loop/hero.html?tabs=off&all=1&hover=off&first=floor&seat=new",
    title: "Gatherwise in action: floor plans in 3D, leads, proposals, contracts, timelines, budgets, guests and seating",
  },
};

// ---- One platform ----------------------------------------------------------
// The tabs animation shows Cvent in place of the original Prismm tab.
const STACK_HTML = STACK_ANIMATION_HTML.replace("/index_v2/stack/prismm.webp", "/index_v2/stack/cvent.png")
  .replace(">Prismm</span>", ">Cvent</span>")
  .replace("Prismm · Floor plan", "Cvent · Floor plan")
  // the closing "One tab. One event. One login." caption sits a little lower
  .replace("bottom:0;animation:gws_kick2A", "bottom:-16px;animation:gws_kick2A");

export const onePlatform = {
  id: "one-platform",
  eyebrow: "One platform, not twelve tabs",
  title: (
    <>
      Replace all that software with <span>one platform</span>
    </>
  ),
  lede: "The PDFs, spreadsheets, docs, forms and one-off planning apps you juggle for every event — all replaced by a single place built for planners.",
  swapsLabel: "What Gatherwise replaces",
  swaps: [
    { from: "Gmail threads", to: "Leads & CRM" },
    { from: "HoneyBook, Dubsado", to: "Proposals, contracts & invoices" },
    { from: "Word", to: "Notes" },
    { from: "Google Forms", to: "Questionnaires" },
    { from: "Canva", to: "Moodboards" },
    { from: "Excel, Google Sheets", to: "Budgets & guest lists" },
    { from: "Aisle Planner", to: "Checklists & vendors" },
    { from: "Timeline Genius", to: "Timelines" },
    { from: "Cvent", to: "Floor plans & layouts" },
    { from: "PDF packets", to: "One shareable event" },
    { from: "Google Drive", to: "Files for every event" },
  ],
  media: {
    html: STACK_HTML,
    label:
      "Twelve browser tabs — Gmail, HoneyBook, Dubsado, Word, Google Forms, Canva, Google Sheets, Aisle Planner, Timeline Genius, Cvent, a PDF packet and Google Drive — closing one by one, until a single Gatherwise tab is left showing the whole event.",
  },
};

// ---- Sales story -------------------------------------------------------------
export const sales = {
  id: "sales",
  eyebrow: "Sales features",
  title: (
    <>
      From lead to booked to paid, <br className="gwv3-br" />
      without leaving the file
    </>
  ),
  lede: "The inquiry that lands on your site becomes the questionnaire, the proposal, the contract and the invoice — all attached to the same couple. Start from an event template so the fifteenth wedding doesn't get built like the first.",
  steps: [
    { title: "Lead inquiry form", text: "Put a form on your site. Inquiries arrive as real leads, not another email to triage." },
    { title: "Questionnaire", text: "Ask the discovery questions once, in writing. Answers land on the couple's record." },
    { title: "Proposal", text: "Send the scope and the price from the same place the work will live." },
    { title: "Contract", text: "Signed and stored against the event, not in a folder you'll search for in June." },
    { title: "Invoice & paid", text: "Send invoices, auto-remind clients, take payment. Deposits and balances tracked per event." },
  ],
  cta: signup("Try it free"),
  record: {
    title: "Nguyen × Whitmore",
    sub: "Sept 12 · The Glasshouse",
    badge: "One record",
    rows: [
      {
        label: "Inquiry received",
        meta: "Lead form · Mar 4",
        detail: (
          <>
            <RecQA q="Name" a="Mia Nguyen" />
            <RecQA q="Event date" a="Sept 12" />
            <RecQA q="Guests" a="140" />
            <RecQA q="Venue" a="The Glasshouse" />
          </>
        ),
        carried: "New lead in Leads & CRM",
      },
      {
        label: "Questionnaire returned",
        meta: "Mar 6",
        detail: (
          <>
            <RecQA q="Must-haves" a="Live band, late-night snack" />
            <RecQA q="Budget" a="$45–55k" />
          </>
        ),
        carried: "Name, date & guests already filled in",
      },
      {
        label: "Proposal sent",
        meta: "From template · Mar 7",
        detail: (
          <>
            <RecLine label="Full-service planning" value="$8,500" />
            <RecLine label="Rehearsal + day-of team" value="$1,350" />
            <RecLine label="Total" value="$9,850" total />
          </>
        ),
        carried: "Client details pulled from the record",
      },
      { label: "Contract signed", meta: "Mar 9", detail: <RecSign name="Mia Nguyen · signed online" />, carried: "Scope & total carried over from the proposal" },
      {
        label: "Deposit invoice paid",
        meta: "Paid",
        detail: (
          <>
            <RecLine label="Deposit" value="$2,955 · Paid" />
            <RecLine label="Balance" value="$6,895 · due Aug 12" />
          </>
        ),
        carried: "Amounts from the contract · auto-reminder on",
      },
    ],
    tags: ["One record", "Timeline linked", "Budget linked"],
    solidTag: "No re-typing",
  },
};

// ---- Testimonials ------------------------------------------------------------
const reviews: Review[] = [
  {
    id: "review-culver",
    name: "Gretchen Culver",
    role: "Experience Creator & Owner",
    co: "Rocket Science Events",
    site: "https://rocketscience.events/",
    img: "/index_v2/gretchen-culver.webp",
    alt: "Gretchen Culver of Rocket Science Events smiling in a plaid blazer.",
    pos: "50% 10%",
    logo: "/index_v2/rocket-science-events.png",
    logoBg: "#fff",
    quote: "The planning tool I've been waiting for my whole life. All the elements work seamlessly together — I no longer have my floorplan in a different software than my timeline.",
    full: {
      lede: "Simply put, I'm in love with Gatherwise.",
      paragraphs: [
        "Simply put, I'm in love with Gatherwise. It is the planning tool I've been waiting for my whole life! I love how easy it is to use, how good it looks, and all of the thoughtful details that make my job so much easier.",
        "You can tell that people who know events are behind Gatherwise because everything makes sense. All the elements work seamlessly together - I no longer have to have my floorplan in a different software than my timeline. Each event contains all the information my team and I need to plan and design effectively.",
        "My clients love it too! They actually use it, which I think is the highest compliment that could be paid to an app these days. Finally, I love that every day a new feature is added, making Gatherwise more robust and helpful. This will be the last planning software I ever use.",
      ],
    },
  },
  {
    id: "review-kelly",
    name: "Candace Kelly",
    role: "Owner & Lead Planner/Designer",
    co: "Overjoyed Weddings & Events",
    site: "https://www.overjoyedweddingsandevents.com/",
    img: "/index_v2/candace-kelly.webp",
    alt: "Candace Kelly of Overjoyed Weddings & Events seated outdoors with an album of her work.",
    pos: "50% 38%",
    logo: "/index_v2/overjoyed.png",
    quote: "We switched to Gatherwise in the middle of one of our most complex weddings: a three-day celebration built from an open field. Every vendor, document, and timeline lived in one place.",
    full: {
      lede: "Gatherwise has become such a meaningful part of how I organize our events and thoughtfully guide our couples through the planning process. Having both our event-planning system and website created through Gatherwise has helped everything feel more cohesive and aligned with the elevated experience we want to provide.",
      paragraphs: [
        "We switched to Gatherwise in the middle of one of our most complex weddings: Molly and Peter's three-day celebration in Cashiers. The brand-new venue they had booked wasn't finished in time, so we built the entire wedding from the ground up on a property that meant a great deal to their family. We turned an open field into a full event, with multiple tents, rentals, and a long list of vendors. In the end, it made the weekend even more special.",
        "Around that time, we dropped all of our other planning software and moved everything into Gatherwise. It was the perfect fit for the kind of weddings we plan. Every vendor detail, document, and timeline lived in one place, which kept a multi-day build-out organized from start to finish.",
        "It made a difference for our couple, too. With their plans changing so close to the wedding, the last thing they needed was to juggle several different apps. Gatherwise gave them one clear, visual place to see their documents and timeline, so they always knew where things stood.",
        "For a boutique, full-service planning studio like ours, Gatherwise has become exactly what we needed.",
      ],
    },
    gallery: {
      id: "gallery-kelly",
      openLabel: "See the wedding",
      label: "Molly and Peter's wedding, planned by Overjoyed Weddings & Events in Gatherwise",
      title: "Molly & Peter's wedding · Planned by Overjoyed Weddings & Events in Gatherwise",
      photos: [
        { src: "/index_v2/overjoyed-molly-peter-0-tents.webp", width: 1024, height: 1536, alt: "Aerial view of the clear and sailcloth tents set up in an open field, with the couple walking across the lawn.", credit: "Photo credit: Kelsey Nelson" },
        { src: "/index_v2/overjoyed-molly-peter-1-ceremony.webp", width: 1024, height: 1535, alt: "Molly and Peter kiss in the aisle under a clear ceremony tent as guests cheer.", credit: "Photo credit: Kelsey Nelson" },
        { src: "/index_v2/overjoyed-molly-peter-2-reception.webp", width: 1024, height: 1535, alt: "Reception tables with green linens, gold chairs and greenery-wrapped tent poles.", credit: "Photo credit: Kelsey Nelson" },
        { src: "/index_v2/overjoyed-molly-peter-3-first-dance.webp", width: 1024, height: 1535, alt: "Peter lifts Molly during their first dance under the sailcloth tent's chandeliers.", credit: "Photo credit: Kelsey Nelson" },
      ],
    },
  },
  {
    id: "review-martin",
    name: "Shelby Martin",
    role: "Co-Owner & Lead Planner",
    co: "Martin & Co",
    site: "https://www.martinco-events.com/",
    img: "/index_v2/shelby-martin.png",
    alt: "Shelby Martin of Martin & Co. Premier Event Planning.",
    pos: "50% 15%",
    logo: "/index_v2/martin-and-co.jpg",
    logoBg: "#000",
    logoAlt: "Martin & Co. Premier Event Planning",
    quote: "Our clients love having everything for their event in one place. What sets Gatherwise apart is the team — they listen to feedback and turn it into updates we can see.",
    full: {
      lede: "Our clients love having everything for their event in one place.",
      paragraphs: [
        "We have had such a positive experience using Gatherwise at Martin & Co. It has significantly improved the way we manage our planning process and has helped us create a more streamlined, organized experience for both our team and our clients. Our clients especially love having everything related to their event in one centralized place, which has made communication, organization, and collaboration so much easier throughout the planning process.",
        "One of the things that truly sets Gatherwise apart, though, is the team behind the platform. They are incredibly responsive whenever we have questions, need assistance, or want to provide feedback. On multiple occasions, I've shared general feedback or suggestions about the platform and have later been able to directly see those ideas incorporated into updates and new features. It is refreshing to work with a company that not only asks for feedback, but genuinely listens to its users and acts on it.",
        "Their customer support also feels incredibly personal. When I've had questions about certain features, the team has even gone out of their way to create personalized screen-share videos walking me through exactly how something works. That level of service and attention is rare and makes us feel like we are working with a true partner rather than simply using another software platform.",
        "I also love that Gatherwise is constantly evolving. They are regularly introducing new features and improvements based on user feedback and industry trends, and it has been exciting to watch the platform continue to grow.",
        "I would highly recommend Gatherwise to any event planner looking to improve their internal processes, elevate their services, and provide an even better experience for their clients. It has become an invaluable part of how we operate at Martin & Co., and we are excited to continue growing alongside the platform.",
      ],
    },
  },
  {
    id: "review-hirata-sung",
    name: "Mona L. Hirata-Sung",
    role: "Owner & Lead Planner",
    co: "neu events",
    site: "https://www.neuevents.com/",
    img: "/index_v2/mona-hirata-sung.webp",
    alt: "Mona L. Hirata-Sung of neu events smiling in a sheer polka-dot blouse.",
    pos: "50% 14%",
    logo: "/index_v2/neu-events.png",
    logoBg: "#fff",
    quote: "Its reusable templates help streamline our processes, save time, and keep things organized and efficient, and they help me look more professional in front of clients.",
    full: {
      lede: "They help me look more professional in front of clients.",
      paragraphs: [
        "I use Gatherwise to manage my clients’ events, create timelines, keep everyone organized and on the same page, and identify tasks. Its reusable templates help streamline our processes, save time, and keep things organized and efficient, and they help me look more professional in front of clients.",
        "What I like most is the team behind Gatherwise. They’re extremely responsive and supportive, hear me, and take my requests and suggestions into consideration. I appreciate that they develop the software in a way that meets my needs and meets me where I’m at.",
      ],
    },
  },
  {
    id: "review-farkas",
    name: "Paige Farkas",
    role: "Owner & Lead Planner",
    co: "Farkas Events",
    site: "https://farkasevents.com/",
    img: "/index_v2/paige-farkas.webp",
    alt: "Paige Farkas of Farkas Events walking with a planning clipboard.",
    pos: "50% 18%",
    logo: "https://5e364458276059f98e6f71fb28ad5255.cdn.bubble.io/f1776888406327x121972771338876960/farkas.png",
    quote: "An absolute game changer as a solo planner managing multiple couples. Budgets, tasks and vendors finally link together — and the drag-and-drop timeline is the standout.",
    full: {
      lede: "An absolute game changer as a solo planner managing multiple couples.",
      paragraphs: [
        "As a solo planner managing multiple couples at once, Gatherwise has been an absolute game changer. Everything I used to keep in three different places now lives on one event — the budget, the task list, the vendors — and they link to each other, so I'm not reconciling a spreadsheet against my notes the week of.",
        "My clients can log in and collaborate without the usual back-and-forth, which alone has saved me hours every week. And the drag-and-drop timeline is the standout — I build it once, move things when the day changes, and everyone gets the version that's actually current.",
      ],
    },
  },
];

export const testimonials = { id: "testimonials", eyebrow: "Customer stories", title: "From planners who made the switch", reviews };

// ---- Feature grid: one card per docs guide -------------------------------------
export const features = {
  id: "everything",
  eyebrow: "All-in-one event management",
  title: "Everything a planner needs, in one place",
  allLink: { label: "Browse all guides", href: "/docs", external: true },
  groups: [
    {
      title: "Win the work",
      lede: "From first inquiry to signed and paid.",
      items: [
        { icon: "tray", title: "Lead forms", text: "Inquiries from your website land straight in your leads pipeline, not your inbox.", doc: "client-lead-forms" },
        { icon: "calendar-check", title: "Scheduling", text: "A booking page that only offers times you're free, synced with Google Calendar.", doc: "scheduling" },
        { icon: "sparkle", title: "AI proposal websites", text: "Chat with AI to build a branded proposal page clients can accept online.", doc: "ai-proposals" },
        { icon: "signature", title: "Contracts & proposals", text: "Polished client documents with payment plans and online signatures.", doc: "contracts-and-proposals" },
        { icon: "receipt", title: "Invoicing & payments", text: "Invoice clients and get paid by card or ACH, with payment plans built in.", doc: "payments-setup" },
        { icon: "clipboard-text", title: "Questionnaires", text: "Collect client details at every stage, from onboarding to final logistics.", doc: "creating-questionnaires" },
      ],
    },
    {
      title: "Plan every event",
      lede: "Everything for the event, in the event.",
      items: [
        { icon: "clock-countdown", title: "Timelines", text: "A multi-day run of show with times, places and who's responsible for each moment.", doc: "building-event-timelines" },
        { icon: "list-checks", title: "Tasks & checklists", text: "Sections, owners, due dates and comments — @mention a client or teammate.", doc: "task-checklist" },
        { icon: "wallet", title: "Budgets", text: "Estimates, vendor quotes and payments, with totals that update as plans change.", doc: "event-budget-overview" },
        { icon: "chair", title: "Guests, seating & floor plans", text: "Your guest list, seating chart and room layout, all connected.", doc: "layouts" },
        { icon: "megaphone", title: "Guest communications", text: "Email announcements, reminders and schedule changes to every guest.", doc: "guest-communications-add-on" },
        { icon: "address-book", title: "Vendor contacts", text: "Your preferred vendors in one list — import it with AI, add them to any event.", doc: "vendor-contacts" },
        { icon: "palette", title: "Moodboards", text: "Lay out the look of an event slide by slide: images, palettes and notes.", doc: "moodboards" },
        { icon: "note-pencil", title: "Notes", text: "Meeting recaps and decisions kept with the event, shared only if you choose.", doc: "notes-tab" },
        { icon: "folder-open", title: "Files", text: "Contracts, floor plans and invoices for each event, organized in folders.", doc: "files-tab-overview" },
      ],
    },
    {
      title: "Run your business",
      lede: "Clients, team and the business around them.",
      items: [
        { icon: "key", title: "Client portal", text: "Clients sign in with a magic link — no passwords — and see what you share.", doc: "client-access" },
        { icon: "lock-key", title: "Roles & permissions", text: "Choose which parts of an event each teammate and client can see or change.", doc: "tabs-and-permissions" },
        { icon: "file-pdf", title: "PDF & live-link sharing", text: "Send a styled PDF or a link that stays current, filtered for each recipient.", doc: "share-events-as-pdfs" },
        { icon: "copy", title: "Templates", text: "Build checklists, timelines, budgets and documents once; reuse them on every event.", doc: "creating-and-importing-templates" },
        { icon: "calendar-dots", title: "Events calendar", text: "Every event as a list or a monthly calendar showing which planners are booked.", doc: "events-list-and-calendar-views" },
        { icon: "paint-brush", title: "Branded login", text: "A sign-in page with your own logo, colors and business name.", doc: "custom-branded-login" },
      ],
    },
  ],
};

// ---- Timelines -----------------------------------------------------------------
export const timelines = {
  id: "timelines",
  eyebrow: "Event timelines",
  title: "The day-of timeline, drag and drop",
  lede: "Share it the way each person needs it — a clean PDF, or a live link that updates itself as you tweak, so you're never re-sending. Filter the timeline so each vendor sees only their part, and invite clients and vendors to collaborate across as many versions as the event calls for.",
  cta: signup("Try it free"),
  // Vimeo in background mode (muted, looping, no controls); dnt=1 keeps Vimeo
  // from setting tracking cookies. The older screencast is still in
  // public/index_v2/timeline.mp4.
  video: {
    src: "https://player.vimeo.com/video/1253230178?background=1&dnt=1&autopause=0",
    title: "Gatherwise timeline walkthrough: building a multi-day event timeline with times, locations and assigned vendors, guests and client team",
  },
  wins: [
    { icon: "share-network", title: "Share a live link or a PDF", text: "Export any timeline as a PDF, or share it as a live link. Tweak the run of show and the link updates itself — so you're not re-sending a new file every time something moves." },
    { icon: "funnel-simple", title: "A custom version per vendor", text: "Filter the timeline to each vendor and export their own version — the caterer sees catering, the band sees the band. No one wades through the parts that aren't theirs." },
    { icon: "users-three", title: "Invite, collaborate, version freely", text: "Invite clients and vendors to view and collaborate on the timeline — and create as many versions as you want, for different days, parties or what-ifs." },
  ],
};

// ---- Comparison ----------------------------------------------------------------
export const comparison = {
  id: "why",
  eyebrow: "Not a generic CRM",
  title: "Built for the way planners actually work",
  lede: "Generic client-management tools are good at pipelines and bad at events. They have no seating, no floor plans, no guest lists, no day-of timeline — so that half of the job ends up back in spreadsheets and documents.",
  columns: { feature: "What running an event actually takes", us: "Gatherwise", them: "A generic CRM" },
  rows: [
    { feature: "Drag-and-drop day-of timelines, exported per vendor", them: false as const },
    { feature: "Seating charts and floor plans drawn to the room", them: false as const },
    { feature: "Guest lists, RSVPs and meal choices", them: false as const },
    { feature: "Budgets, invoices and payments per event", them: { note: "Spreadsheet", phone: "In a generic CRM: a spreadsheet" } },
    { feature: "A client portal your couples actually use", them: { note: "Emailed files", phone: "In a generic CRM: emailed files" } },
    { feature: "Leads, proposals, contracts and a pipeline", them: true as const },
  ],
  phone: { onlyUs: "Only in Gatherwise", both: "In both", missing: "Not in a generic CRM" },
};

// ---- Mobile app ----------------------------------------------------------------
export const mobileApp = {
  id: "mobile",
  eyebrow: "Mobile app",
  title: "On the day, it's in your hand",
  lede: "Real-time notifications, client messages, and the timeline, guest list and vendor contacts with you on the floor.",
  badge: { href: APPSTORE, src: "/index_v2/app-store-badge.svg", alt: "Download Gatherwise on the App Store", width: 135, height: 40 },
  image: {
    src: "https://5e364458276059f98e6f71fb28ad5255.cdn.bubble.io/f1763628803505x608196859878909200/mobile-screens.png",
    alt: "Two Gatherwise phone screens showing day-of notifications and a client message thread.",
  },
};

// ---- Pricing -------------------------------------------------------------------
const seatTip = { label: "Additional seats: about $10/mo each", text: "Need more seats? Additional seats are ~$10/mo each." };

export const pricing = {
  id: "pricing",
  eyebrow: "Pricing",
  title: "Simple, transparent pricing",
  lede: (
    <>
      Choose the best plan for your team. Pay by the month and cancel at any time. <br />
      Every plan includes the full feature set. The tiers change how much you can run at once — and Elite adds per-tab permissions for clients and team members.
    </>
  ),
  plans: [
    {
      name: "Starter",
      blurb: "For a solo planner with a full but finite season.",
      price: "$29",
      period: "/month",
      cta: signup("Sign up"),
      features: ["15 active projects", "1 admin + 1 team member", "Shared access for clients and team"],
    },
    {
      name: "Professional",
      blurb: "For a small studio running several couples at once.",
      price: "$59",
      period: "/month",
      cta: signup("Sign up"),
      popular: { wide: "Most ", short: "popular" },
      features: ["40 active projects", { text: "2 admins + 2 team members", tip: seatTip }, "Shared access for clients and team"],
    },
    {
      name: "Elite",
      blurb: "For a team with no ceiling on the season.",
      price: "$149",
      period: "/month",
      cta: signup("Sign up"),
      features: ["Unlimited projects", { text: "2 admins + 2 team members", tip: seatTip }, "View-only or edit access, per tab"],
    },
  ],
  enterprise: {
    name: "Enterprise",
    price: "Custom pricing",
    text: "For larger firms that need it built around them — everything in Elite, plus custom features and workflows and dedicated support and onboarding. Reach out and we'll put together a quote.",
    cta: demo("Contact us"),
  },
  included: {
    title: "Included in every plan",
    items: [
      "Client lead inquiry form",
      "Client questionnaires",
      "Unlimited clients",
      "Timeline creation",
      "Task checklists",
      "Vendor management",
      "Client invoicing",
      "Payment processing",
      "Event templates",
      "Guest management",
      "Seating and layout",
      "Moodboards",
    ],
  },
};

// ---- FAQ -----------------------------------------------------------------------
export const faq = {
  id: "faq",
  eyebrow: "Questions",
  title: "Before you start",
  items: [
    {
      q: "Is this only for wedding planners?",
      a: "It's built for event and wedding planners. Weddings are a core use case — which is why it has day-of timelines, seating and floor plans, and guest lists rather than a generic pipeline — but the same tools fit corporate events, galas, showers and social events just as well. Most wedding planners run those too, and it's one place for all of them.",
    },
    {
      q: "How does the 14-day free trial work?",
      a: "Fourteen days on Professional. Build a real event in it — that's the only way to know. There's no free tier after the trial, so if it isn't earning its keep you simply don't continue.",
    },
    {
      q: "What counts toward my project limit?",
      a: (
        <>
          Only <em>active</em> events. Once an event is over you archive it — it stops counting toward your limit but stays fully intact, so last season's timelines, layouts and invoices are still there to look up or copy from. In practice the limit is how many events you're running at once, not how many you've ever run.
        </>
      ),
    },
    {
      q: "Can I import my existing clients and vendors?",
      a: "Bring your list and we'll help you get it in during the trial — send it over in whatever shape it's currently in. If you'd rather not hand it off, most solo planners add clients as each event starts and are current within a week.",
    },
    {
      q: "Do my clients need an account to view timelines and layouts?",
      a: (
        <>
          Your couples get their own client portal — but there's no password to set up or remember. You send them a secure <strong className="gw-faq-strong">magic link</strong>, they tap it, and they're in. It's the same idea as the "email me a login link" button you've used on other sites: one tap, no password to forget. Inside, they can follow timelines and layouts, comment on tasks, and share files. And if you only need someone to <em>see</em> a timeline or layout — a vendor or a venue contact — you can export and send it, with no login at all.
        </>
      ),
    },
    {
      q: "Is there a mobile app?",
      a: (
        <>
          Yes. On iPhone, download it{" "}
          <a href={APPSTORE} target="_blank" rel="noopener noreferrer">
            on the App Store
          </a>{" "}
          — real-time notifications, client messages, and your event information with you on the floor. It's the day-of companion to the full app, not a replacement for it. There's an Android version too — email <a href="mailto:support@gatherwise.io">support@gatherwise.io</a> and we'll get you set up.
        </>
      ),
    },
    {
      q: "What happens in my slow season — can I change plans?",
      a: "Move up or down between plans as your load changes, and cancel any month. Billing is a flat monthly rate, so a heavy May doesn't cost more than a quiet January — and your past events stay where you left them.",
    },
  ],
};

// ---- WeddingMBA ----------------------------------------------------------------
export const weddingMba = {
  id: "weddingmba",
  eyebrow: "WeddingMBA 2026 · Las Vegas",
  title: "Built with planners, not just for them",
  text: "Our founders, Alex and Stephanie, spend their time with planners, on the floor at WeddingMBA in Las Vegas and in conversations all year, and turn what they hear into the features we build next. We take customer feedback seriously. We actively ask for input, and we often build requested features into Gatherwise within days.",
  photos: [
    { src: "/index_v2/weddingmba/team.webp", width: 1600, height: 1031, role: "team" as const, alt: "Alex and Stephanie with planners at the Gatherwise booth at WeddingMBA 2026 in Las Vegas." },
    { src: "/index_v2/weddingmba/booth-demo.webp", width: 900, height: 900, alt: "Alex giving planners a Gatherwise demo at the WeddingMBA 2026 booth." },
    { src: "/index_v2/weddingmba/booth-chat.webp", width: 900, height: 900, alt: "Stephanie talking with a planner beside a Gatherwise demo screen at WeddingMBA 2026." },
    { src: "/index_v2/weddingmba/founders.webp", width: 1000, height: 895, role: "founders" as const, alt: "Gatherwise founders Alex Lee and Stephanie Chang in front of the WeddingMBA 2026 backdrop, wearing exhibitor badges." },
  ],
};

// ---- Closing call to action ------------------------------------------------------
export const closing = {
  eyebrow: "Start your trial",
  title: "Trusted by planners across North America and Europe",
  text: "Join the planners who trust Gatherwise to impress clients, stay organized, and save hours.",
  trial,
  notes: trialNotes,
  noteLink: demo("Book a demo"),
};

// ---- Footer --------------------------------------------------------------------
export const footer = {
  logo: { src: LOGO, alt: "Gatherwise" },
  blurb: "Event planning software and CRM for planners — solo or with a team. Timelines, seating, guests, vendors, budgets and billing in one place.",
  columns: [
    {
      title: "Product",
      links: [
        // Real links, not section anchors: these are the feature pages' only
        // inbound links from outside /features, and Google won't crawl them without.
        { label: "Smart timelines", href: "/features/timeline" },
        { label: "Seating & layouts", href: "/features/seating" },
        { label: "Tasks & reminders", href: "/features/tasks" },
        { label: "Invoicing", href: "/features/invoicing" },
        { label: "Budgets", href: "/features/budget" },
        { label: "Vendor management", href: "/features/vendors" },
        { label: "PDFs & live pages", href: "/features/exports" },
        { label: "All features", href: "#everything" },
        { label: "Mobile app", href: "#mobile" },
      ],
    },
    {
      title: "Resources",
      links: [
        { label: "Pricing", href: "#pricing" },
        { label: "Support", href: "mailto:support@gatherwise.io", dialog: "support" as const },
        { label: "FAQ", href: "#faq" },
        { label: "Help docs", href: "/docs" },
        { label: "Compare alternatives", href: "/compare" },
        demo("Book a demo"),
      ],
    },
    {
      title: "Compare",
      links: [
        { label: "HoneyBook alternative", href: "/compare/honeybook" },
        { label: "Aisle Planner alternative", href: "/compare/aisle-planner" },
        { label: "Planning Pod alternative", href: "/compare/planning-pod" },
        { label: "Timeline Genius alternative", href: "/compare/timeline-genius" },
        { label: "Harpsen alternative", href: "/compare/harpsen" },
        { label: "Rock Paper Coin alternative", href: "/compare/rock-paper-coin" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "Contact", href: "mailto:hello@gatherwise.io", dialog: "contact" as const },
        { label: "Log In", href: LOGIN },
        signup("Start free trial"),
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Privacy", href: PRIVACY, external: true },
        { label: "Terms", href: TERMS, external: true },
        { label: "Cookie policy", href: "/cookies" },
        { label: "Cookie settings", href: "#cookie-settings" },
      ],
    },
  ],
  company: "Gatherwise, Inc.",
  tagline: "Built for event and wedding planners.",
  social: { instagram: "https://www.instagram.com/gatherwiseio/", facebook: "https://www.facebook.com/people/Gatherwise-Inc/61583507273024/" },
};
