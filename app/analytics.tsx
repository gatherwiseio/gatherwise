"use client";

import { useEffect } from "react";

// Site-wide analytics, gated behind cookie consent.
//
// Loads the shared consent script (public/consent/gw-consent.js, the same
// file app.gatherwise.io loads) and then only starts each vendor once the
// visitor's choice allows it:
//
//   analytics  -> GA4 (via gtag) and PostHog
//   marketing  -> Google Ads (via gtag), Meta Pixel, Pinterest tag and the
//                 OpenAI (ChatGPT Ads) Measurement Pixel
//
// In the opt-in regime (EU/EEA/UK/CH/CA) nothing loads until the visitor
// accepts. In the notice regime (US and elsewhere) the script reports consent
// as soon as the notice is acknowledged, or treats a prior choice as given.
// Global Privacy Control is handled inside the consent script: it keeps
// marketing off, which here means no Google Ads config, no Meta Pixel, no
// Pinterest tag and no OpenAI pixel.
//
// Google runs in Consent Mode v2: the gtag defaults are set to denied before
// the library loads and updated from the consent state, so even once loaded
// it respects a partial choice (analytics yes, advertising no).
//
// If a visitor later withdraws consent, the page reloads. Third-party tags
// cannot be reliably unloaded in place, and a reload is the honest way to
// stop them.

const GA4_ID = "G-NMZZR1RQSF";
const ADS_ID = "AW-16809052619";
const META_PIXEL_ID = "1140353341133768";
const PINTEREST_TAG_ID = "2612464051590";
// ChatGPT Ads (ads.openai.com) > Conversions > Data source "gatherwise.io pixel".
const OPENAI_PIXEL_ID = "TZKbfsDyLsPzShjzm9jzcE";
const POSTHOG_KEY = "phc_L4ZLdnUxdhDfrgkQZFOIo4HvGDzt79BwYamAlURKXOm";
const POSTHOG_HOST = "https://us.i.posthog.com";

type ConsentState = GwConsentState;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: ((...args: unknown[]) => void) & { queue?: unknown[]; loaded?: boolean };
    _fbq?: unknown;
    pintrk?: ((...args: unknown[]) => void) & { queue?: unknown[]; version?: string };
    oaiq?: ((...args: unknown[]) => void) & { q?: unknown[] };
    posthog?: { init: (key: string, opts: Record<string, unknown>) => void; __loaded?: boolean };
  }
}

function addScript(src: string, id: string, onload?: () => void) {
  if (document.getElementById(id)) return;
  const s = document.createElement("script");
  s.id = id;
  s.src = src;
  s.async = true;
  if (onload) s.onload = onload;
  document.head.appendChild(s);
}

function addInline(code: string, id: string) {
  if (document.getElementById(id)) return;
  const s = document.createElement("script");
  s.id = id;
  s.text = code;
  document.head.appendChild(s);
}

let gtagReady = false;
let metaLoaded = false;
let pinterestLoaded = false;
let openaiLoaded = false;
let posthogLoaded = false;

function consentModeValue(granted: boolean) {
  return granted ? "granted" : "denied";
}

function startGoogle(s: NonNullable<ConsentState>) {
  if (!gtagReady) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments);
    };
    window.gtag("consent", "default", {
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
      analytics_storage: "denied",
      wait_for_update: 500,
    });
    window.gtag("js", new Date());
    gtagReady = true;
    addScript(`https://www.googletagmanager.com/gtag/js?id=${ADS_ID}`, "gtag-src");
  }
  window.gtag!("consent", "update", {
    ad_storage: consentModeValue(s.marketing),
    ad_user_data: consentModeValue(s.marketing),
    ad_personalization: consentModeValue(s.marketing),
    analytics_storage: consentModeValue(s.analytics),
  });
  if (s.analytics) window.gtag!("config", GA4_ID);
  if (s.marketing) window.gtag!("config", ADS_ID);
}

function startMeta() {
  if (metaLoaded) return;
  metaLoaded = true;
  addInline(
    `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${META_PIXEL_ID}');fbq('track','PageView');`,
    "meta-pixel",
  );
}

function startPinterest() {
  if (pinterestLoaded) return;
  pinterestLoaded = true;
  addInline(
    `!function(e){if(!window.pintrk){window.pintrk=function(){window.pintrk.queue.push(Array.prototype.slice.call(arguments))};var n=window.pintrk;n.queue=[],n.version="3.0";var t=document.createElement("script");t.async=!0,t.src=e;var r=document.getElementsByTagName("script")[0];r.parentNode.insertBefore(t,r)}}("https://s.pinimg.com/ct/core.js");pintrk('load','${PINTEREST_TAG_ID}');pintrk('page');`,
    "pinterest-tag",
  );
}

// OpenAI Measurement Pixel (https://developers.openai.com/ads/measurement-pixel).
// It reads the `oppref` click ID from the landing URL and keeps it in a
// first-party __oppref cookie, so a later trial click can be credited to the ad.
function startOpenAI() {
  if (openaiLoaded) return;
  openaiLoaded = true;
  addInline(
    `(function(w,d,s,u){if(w.oaiq)return;var q=function(){q.q.push(arguments)};q.q=[];w.oaiq=q;var js=d.createElement(s);js.async=true;js.src=u;var f=d.getElementsByTagName(s)[0];f.parentNode.insertBefore(js,f)})(window,document,'script','https://bzrcdn.openai.com/sdk/oaiq.min.js');oaiq('init',{pixelId:'${OPENAI_PIXEL_ID}'});`,
    "openai-pixel",
  );
}

function startPostHog() {
  if (posthogLoaded) return;
  posthogLoaded = true;
  addInline(
    `!function(t,e){var o,n,p,r;e.__SV||(window.posthog && window.posthog.__loaded)||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],u.toString=function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e},u.people.toString=function(){return u.toString(1)+".people (stub)"},o="init capture register register_once unregister identify alias reset set_config opt_in_capturing opt_out_capturing has_opted_in_capturing has_opted_out_capturing get_distinct_id startSessionRecording stopSessionRecording".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);posthog.init('${POSTHOG_KEY}',{api_host:'${POSTHOG_HOST}',defaults:'2025-05-24',person_profiles:'identified_only'});`,
    "posthog",
  );
}

function apply(s: ConsentState, previous: ConsentState) {
  // `s` already encodes the regime: undecided in opt-in means both false,
  // undecided in notice means allowed by default (minus GPC).
  if (!s) return;

  // Withdrawal: a vendor that was running must stop. Reload to drop it.
  if (
    previous &&
    ((previous.analytics && !s.analytics) || (previous.marketing && !s.marketing))
  ) {
    window.location.reload();
    return;
  }

  if (s.analytics || s.marketing) startGoogle(s);
  if (s.marketing) startMeta();
  if (s.marketing) startPinterest();
  if (s.marketing) startOpenAI();
  if (s.analytics) startPostHog();
}

// Ad click IDs and UTMs to carry from a landing page through to the app's
// signup link (same list public/lp/lp.js uses, plus gclid). Stored for the
// browser session so they survive moving between pages before signing up.
const PASSTHROUGH = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "fbclid", "gclid", "epik"];
const PASSTHROUGH_KEY = "gw_ad_params";

function rememberAdParams() {
  try {
    const incoming = new URLSearchParams(window.location.search);
    const found: Record<string, string> = {};
    PASSTHROUGH.forEach((k) => {
      const v = incoming.get(k);
      if (v) found[k] = v;
    });
    if (Object.keys(found).length) sessionStorage.setItem(PASSTHROUGH_KEY, JSON.stringify(found));
  } catch {}
}

function storedAdParams(): Record<string, string> {
  try {
    return JSON.parse(sessionStorage.getItem(PASSTHROUGH_KEY) || "{}");
  } catch {
    return {};
  }
}

// "Book a demo" links (Calendly, or the Gatherwise booking page at
// app.gatherwise.io/book). A click counts as an OpenAI appointment_scheduled
// conversion ("Demo call click" in Ads Manager). The booking itself happens on
// the booking page, so this measures intent, not a confirmed call.
function isDemoLink(a: HTMLAnchorElement) {
  try {
    const u = new URL(a.href);
    return (
      u.hostname.endsWith("calendly.com") ||
      (u.hostname === "app.gatherwise.io" && u.pathname.startsWith("/book"))
    );
  } catch {
    return false;
  }
}

function onDemoClick(e: MouseEvent) {
  const a = (e.target as Element | null)?.closest?.("a") as HTMLAnchorElement | null;
  if (!a || !isDemoLink(a)) return;
  if (window.oaiq) {
    window.oaiq("measure", "appointment_scheduled", { type: "customer_action" });
  }
}

function isSignupLink(a: HTMLAnchorElement) {
  try {
    const u = new URL(a.href);
    return u.hostname === "app.gatherwise.io" && u.pathname.startsWith("/login") && u.searchParams.get("m") === "signup";
  } catch {
    return false;
  }
}

// On any "Start free trial" link to the app: forward the ad params, and record
// a Pinterest lead (the event Pinterest campaigns optimize for) and an OpenAI
// lead_created conversion (/lp/ pages do the same in lp.js). pintrk and oaiq
// only exist once marketing consent allowed them.
function onSignupClick(e: MouseEvent) {
  const a = (e.target as Element | null)?.closest?.("a") as HTMLAnchorElement | null;
  if (!a || !isSignupLink(a)) return;
  try {
    const u = new URL(a.href);
    Object.entries(storedAdParams()).forEach(([k, v]) => {
      if (!u.searchParams.get(k)) u.searchParams.set(k, v);
    });
    a.href = u.toString();
  } catch {}
  if (window.pintrk) {
    window.pintrk("track", "lead", {
      lead_type: "start_trial_click",
      line_items: [{ product_name: window.location.pathname }],
    });
  }
  if (window.oaiq) {
    window.oaiq("measure", "lead_created", { type: "customer_action" });
  }
}

export default function Analytics() {
  useEffect(() => {
    window.gwConsentConfig = window.gwConsentConfig || {
      mode: "site",
      endpoint: `${window.location.origin}/api/consent`,
      policyUrl: "/cookies",
    };

    let last: ConsentState = null;
    const wire = () => {
      const c = window.gwConsent;
      if (!c) return;
      c.ready((s) => {
        apply(s, null);
        last = s;
      });
      c.onChange((s) => {
        apply(s, last);
        last = s;
      });
    };

    if (window.gwConsent) {
      wire();
    } else {
      addScript("/consent/gw-consent.js", "gw-consent", wire);
    }

    rememberAdParams();
    // Capture phase so the href is updated before the browser follows it.
    document.addEventListener("click", onSignupClick, true);
    document.addEventListener("click", onDemoClick, true);
    return () => {
      document.removeEventListener("click", onSignupClick, true);
      document.removeEventListener("click", onDemoClick, true);
    };
  }, []);

  return null;
}
