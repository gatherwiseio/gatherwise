// Refreshes app/docs/docs-snapshot.json from the Bubble app.
//
//   npm run docs:sync
//
// The docs articles are still written in Bubble (data type
// "documentation_article"). The live /docs pages fetch them from Bubble on a
// timer (see app/docs/docs-data.ts); this snapshot is only the fallback the
// site renders from if Bubble can't be reached at build or revalidate time.
// Re-run it now and then so the fallback doesn't drift too far.

import { writeFileSync } from "node:fs";
import { join } from "node:path";

const APP = "https://app.gatherwise.io";
const OUT = join(process.cwd(), "app", "docs", "docs-snapshot.json");

const sitemap = await fetch(`${APP}/sitemap-docs.xml`).then((r) => {
  if (!r.ok) throw new Error(`sitemap-docs.xml: HTTP ${r.status}`);
  return r.text();
});
const keys = [...sitemap.matchAll(/<loc>[^<]*\/docs\/([^<]+)<\/loc>/g)].map((m) => m[1]);
if (keys.length === 0) throw new Error("No docs URLs found in sitemap-docs.xml");

const articles = [];
for (const key of keys) {
  const url = `${APP}/api/1.1/init/data?location=${encodeURIComponent(`${APP}/docs/${key}`)}`;
  const data = await fetch(url).then((r) => r.json());
  const row = data.find((x) => x.type === "custom.documentation_article");
  if (!row) {
    console.warn(`skip ${key}: no article returned`);
    continue;
  }
  const d = row.data;
  articles.push({
    id: d._id,
    bubbleKey: key,
    slug: d.Slug ?? null,
    title: d.title_text,
    section: d.section_option_docs_section,
    sort: d.sort_number ?? 0,
    created: d["Created Date"],
    modified: d["Modified Date"],
    content: d.content_text,
  });
}

writeFileSync(OUT, JSON.stringify(articles, null, 1) + "\n");
console.log(`Wrote ${articles.length} articles to ${OUT}`);
