import type { MetadataRoute } from "next";
import { readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { getAllArticles } from "./docs/docs-data";

// Canonical marketing domain (apex, served by Vercel). The Bubble app on
// app.gatherwise.io is a separate property with its own sitemap.
const BASE_URL = "https://gatherwise.io";

// Root of the App Router pages. Walked at build time to discover routes, so
// new pages appear in the sitemap automatically — no need to edit this file.
const APP_DIR = join(process.cwd(), "app");

// Real routes that should NOT be listed:
//  - /hello-world : scratch/test page
//  - /index_v2    : the homepage design source; the canonical homepage is "/"
//  - /index_new   : the next homepage design, in review (noindex)
const EXCLUDED_ROUTES = new Set(["/hello-world", "/index_new", "/index_old"]);

// A file named page.* is what turns a folder into a routable page.
const PAGE_FILE = /^page\.(tsx|ts|jsx|js|mdx)$/;

// Recursively collect { route, lastModified } for every page under app/,
// skipping segments that never produce a plain, crawlable URL:
//   ( ) route groups, @ parallel routes, _ private folders,
//   [ ] dynamic segments (can't be enumerated without data).
function collectRoutes(dir: string): { route: string; lastModified: Date }[] {
  const out: { route: string; lastModified: Date }[] = [];

  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (/^[([@_]/.test(entry.name)) continue;
      out.push(...collectRoutes(join(dir, entry.name)));
    } else if (PAGE_FILE.test(entry.name)) {
      const rel = relative(APP_DIR, dir);
      const route = rel === "" ? "/" : "/" + rel.split(sep).join("/");
      if (EXCLUDED_ROUTES.has(route)) continue;
      out.push({ route, lastModified: statSync(join(dir, entry.name)).mtime });
    }
  }

  return out;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages: MetadataRoute.Sitemap = collectRoutes(APP_DIR).map(({ route, lastModified }) => ({
    url: `${BASE_URL}${route}`,
    lastModified,
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : 0.8,
  }));

  // /docs/[slug] is a dynamic segment, so collectRoutes skips it; list the
  // articles from the same source the pages render from.
  const docs: MetadataRoute.Sitemap = (await getAllArticles()).map((a) => ({
    url: `${BASE_URL}/docs/${a.slug}`,
    lastModified: a.modified,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...pages, ...docs].sort((a, b) => a.url.localeCompare(b.url));
}
