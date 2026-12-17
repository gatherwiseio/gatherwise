// Docs articles for /docs, sourced from the Bubble app.
//
// Articles are still written and edited in Bubble (data type
// "documentation_article"). This module pulls them from Bubble's page-data
// endpoint and turns each one into server-rendered HTML, so crawlers (Google,
// ChatGPT's OAI-SearchBot, Perplexity, etc.) receive the full article text in
// the initial response instead of an empty Bubble shell.
//
// Freshness: fetches are cached and re-checked every REVALIDATE seconds, so an
// edit in Bubble shows up here within the hour without a deploy. If Bubble is
// unreachable, the committed snapshot (docs-snapshot.json, refreshed with
// `npm run docs:sync`) is used instead, so a Bubble outage never breaks a build.

import { cache } from "react";
import snapshot from "./docs-snapshot.json";

export const REVALIDATE = 3600;

const APP = "https://app.gatherwise.io";

export type SectionKey = "welcome" | "event_page" | "dashboard" | "account";

export const SECTIONS: { key: SectionKey; label: string }[] = [
  { key: "welcome", label: "Welcome" },
  { key: "event_page", label: "Event Page" },
  { key: "dashboard", label: "Dashboard" },
  { key: "account", label: "Account" },
];

type RawArticle = {
  id: string;
  bubbleKey: string;
  slug: string | null;
  title: string;
  section: string;
  sort: number;
  created: number;
  modified: number;
  content: string;
};

export type TocItem = { id: string; label: string };

export type DocArticle = {
  id: string;
  slug: string;
  /** Path segment the article used on app.gatherwise.io/docs/, if different. */
  bubbleKey: string;
  /** Short name used in the sidebar and breadcrumb. */
  navTitle: string;
  /** The article's own H1. */
  heading: string;
  /** One-line summary under the H1; also the meta description. */
  summary: string;
  section: SectionKey;
  sectionLabel: string;
  sort: number;
  created: Date;
  modified: Date;
  toc: TocItem[];
  html: string;
};

// ------------------------------------------------------------------ fetch

async function fetchRawArticles(): Promise<RawArticle[]> {
  const sitemap = await fetch(`${APP}/sitemap-docs.xml`, {
    next: { revalidate: REVALIDATE },
  }).then((r) => {
    if (!r.ok) throw new Error(`sitemap-docs.xml HTTP ${r.status}`);
    return r.text();
  });
  const keys = [...sitemap.matchAll(/<loc>[^<]*\/docs\/([^<]+)<\/loc>/g)].map((m) => m[1]);
  if (keys.length === 0) throw new Error("no docs in sitemap-docs.xml");

  const rows = await Promise.all(
    keys.map(async (key) => {
      const url = `${APP}/api/1.1/init/data?location=${encodeURIComponent(`${APP}/docs/${key}`)}`;
      const res = await fetch(url, { next: { revalidate: REVALIDATE } });
      if (!res.ok) throw new Error(`init/data ${key} HTTP ${res.status}`);
      const data = (await res.json()) as { type: string; data: Record<string, unknown> }[];
      const row = data.find((x) => x.type === "custom.documentation_article");
      if (!row) return null;
      const d = row.data;
      return {
        id: String(d._id),
        bubbleKey: key,
        slug: (d.Slug as string | undefined) ?? null,
        title: String(d.title_text ?? ""),
        section: String(d.section_option_docs_section ?? ""),
        sort: Number(d.sort_number ?? 0),
        created: Number(d["Created Date"]),
        modified: Number(d["Modified Date"]),
        content: String(d.content_text ?? ""),
      } satisfies RawArticle;
    }),
  );
  return rows.filter((r): r is RawArticle => r !== null && r.content.length > 0);
}

// ------------------------------------------------------------ site edits

// Wording fixed on gatherwise.io only, without touching the Bubble articles.
// Scheduling moved from My account to Dashboard → Resources → Scheduling, so
// its three articles move to the Dashboard section and their directions say
// so. Each rule matches across the line breaks and spacing in Bubble's HTML.
const SCHEDULING_SLUGS = new Set(["scheduling", "google-calendar-integration", "zoom-integration"]);
const S = "\\s*";
const SCHEDULING_EDITS: [RegExp, string][] = [
  [
    new RegExp(`under your avatar menu${S}→${S}<strong>My account${S}→${S}Scheduling</strong>`, "g"),
    "on your <strong>Dashboard</strong>, under <strong>Resources → Scheduling</strong>",
  ],
  [
    new RegExp(`<strong>My account${S}→${S}Scheduling${S}→${S}Settings</strong>`, "g"),
    "<strong>Dashboard → Resources → Scheduling → Settings</strong>",
  ],
  [
    new RegExp(`open your account menu, choose${S}<strong>My account</strong>${S}and go to${S}<strong>Scheduling</strong>`, "g"),
    "open your <strong>Dashboard</strong> and go to <strong>Resources</strong> → <strong>Scheduling</strong>",
  ],
  [
    new RegExp(`<strong>My account</strong>${S}→${S}<strong>Scheduling</strong>`, "g"),
    "<strong>Dashboard</strong> → <strong>Resources</strong> → <strong>Scheduling</strong>",
  ],
];

function applySiteEdits(r: RawArticle): RawArticle {
  if (!SCHEDULING_SLUGS.has(r.slug ?? r.bubbleKey)) return r;
  let content = r.content;
  for (const [re, to] of SCHEDULING_EDITS) content = content.replace(re, to);
  return { ...r, section: "dashboard", content };
}

/** Every article, ordered by section then Bubble's sort number. Wrapped in
    React's cache() so one render (layout + page + metadata) parses once. */
export const getAllArticles = cache(loadArticles);

async function loadArticles(): Promise<DocArticle[]> {
  let raw: RawArticle[];
  try {
    raw = await fetchRawArticles();
  } catch (err) {
    console.warn(`[docs] Bubble fetch failed, using snapshot: ${String(err)}`);
    raw = snapshot as RawArticle[];
  }
  const order = new Map(SECTIONS.map((s, i) => [s.key, i]));
  return raw
    .map(applySiteEdits)
    .filter((r) => order.has(r.section as SectionKey))
    .map(toArticle)
    .sort(
      (a, b) =>
        order.get(a.section)! - order.get(b.section)! ||
        a.sort - b.sort ||
        a.navTitle.localeCompare(b.navTitle),
    );
}

export async function getArticle(slug: string): Promise<DocArticle | undefined> {
  return (await getAllArticles()).find((a) => a.slug === slug);
}

// -------------------------------------------------------------- transform

function slugify(s: string): string {
  return s
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function decodeEntities(s: string): string {
  return s
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&middot;/g, "·");
}

function textOf(html: string): string {
  return decodeEntities(html.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
}

function toArticle(r: RawArticle): DocArticle {
  let html = r.content;

  // Things that only made sense inside Bubble's HTML element: font links,
  // page-level <style>, comments, and scripts (React won't run injected
  // scripts anyway; the only one is a Vimeo end-screen tweak).
  html = html
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<link\b[^>]*>/gi, "")
    .replace(/<style\b[\s\S]*?<\/style>/gi, "")
    .replace(/<script\b[\s\S]*?<\/script>/gi, "")
    .replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*')/gi, "");

  // Header: pull out the H1 + subtitle; the page renders its own.
  let heading = r.title;
  let summary = "";
  html = html.replace(/<header\b[^>]*>([\s\S]*?)<\/header>/i, (_, inner: string) => {
    const h1 = inner.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i);
    const p = inner.match(/<p\b[^>]*>([\s\S]*?)<\/p>/i);
    if (h1) heading = textOf(h1[1]);
    if (p) summary = textOf(p[1]);
    return "";
  });

  // "Jump to:" strip: becomes the On-this-page list.
  let toc: TocItem[] = [];
  html = html.replace(
    /<div\b[^>]*>\s*(?:<hr\b[^>]*>\s*)?<p\b[^>]*>\s*Jump to:([\s\S]*?)<\/p>\s*(?:<hr\b[^>]*>\s*)?<\/div>/i,
    (_, links: string) => {
      toc = [...links.matchAll(/<a\b[^>]*href="#([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi)].map((m) => ({
        id: m[1],
        label: textOf(m[2]),
      }));
      return "";
    },
  );
  if (toc.length === 0) {
    toc = [...html.matchAll(/<section\b[^>]*id="([^"]+)"[^>]*>\s*<h3\b[^>]*>([\s\S]*?)<\/h3>/gi)].map(
      (m) => ({ id: m[1], label: textOf(m[2]).replace(/^\P{L}+/u, "") }),
    );
  }

  // Outer wrapper carried its own max-width/padding/font; the page owns those.
  html = html.replace(/<section\b[^>]*max-width:\s*900px[^>]*>/i, '<section class="gw-doc-root">');

  // Inline font stacks (Asap) fight the site typography; drop them.
  html = html.replace(/font-family:\s*[^;"]+;?/gi, "");

  // Heading levels: the articles go H1 → H3 → H4. Close the gap so the
  // outline is H1 → H2 → H3 (order matters: h3 first, then h4).
  html = html
    .replace(/<(\/?)h3\b/gi, "<$1h2")
    .replace(/<(\/?)h4\b/gi, "<$1h3");

  // Cross-links to other docs stay on this site.
  html = html.replace(
    /href="https?:\/\/(?:app\.|www\.)?gatherwise\.io\/docs\/?([^"]*)"/gi,
    (_, rest: string) => `href="/docs${rest ? "/" + rest : ""}"`,
  );

  // Lazy-load media below the fold.
  html = html
    .replace(/<img\b(?![^>]*\bloading=)/gi, '<img loading="lazy" decoding="async"')
    .replace(/<iframe\b(?![^>]*\bloading=)/gi, '<iframe loading="lazy"');

  const section = r.section as SectionKey;
  return {
    id: r.id,
    slug: r.slug ?? slugify(r.title),
    bubbleKey: r.bubbleKey,
    navTitle: r.title,
    heading,
    summary,
    section,
    sectionLabel: SECTIONS.find((s) => s.key === section)?.label ?? section,
    sort: r.sort,
    created: new Date(r.created),
    modified: new Date(r.modified),
    toc,
    html: html.trim(),
  };
}
