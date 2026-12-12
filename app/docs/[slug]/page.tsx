import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import DocsShell from "../DocsShell";
import TocSpy from "../TocSpy";
import { getAllArticles, getArticle } from "../docs-data";
import styles from "../docs.module.css";

// ISR: re-pull from Bubble at most hourly (keep in sync with REVALIDATE in
// docs-data.ts — segment config must be a literal). New Bubble articles not
// known at build time render on first request (dynamicParams defaults true).
export const revalidate = 3600;

const SITE = "https://gatherwise.io";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getAllArticles()).map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = await getArticle(slug);
  if (!a) return {};
  const title = `${a.heading} | Gatherwise Docs`;
  const description = a.summary || `${a.navTitle} — Gatherwise help center.`;
  return {
    title,
    description,
    alternates: { canonical: `/docs/${a.slug}` },
    openGraph: {
      type: "article",
      url: `${SITE}/docs/${a.slug}`,
      title: a.heading,
      description,
      siteName: "Gatherwise",
      modifiedTime: a.modified.toISOString(),
    },
    twitter: { card: "summary", title: a.heading, description },
  };
}

function JsonLd({ payload }: { payload: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(payload).replace(/</g, "\\u003c") }}
    />
  );
}

export default async function DocPage({ params }: Props) {
  const { slug } = await params;
  const articles = await getAllArticles();
  const a = articles.find((x) => x.slug === slug);
  if (!a) notFound();

  const url = `${SITE}/docs/${a.slug}`;
  const updated = a.modified.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "America/Los_Angeles",
  });

  const toc =
    a.toc.length > 0 ? (
      <ul className={styles.toc}>
        {a.toc.map((t) => (
          <li key={t.id}>
            <a href={`#${t.id}`}>{t.label}</a>
          </li>
        ))}
      </ul>
    ) : null;

  return (
    <DocsShell articles={articles} activeSlug={a.slug}>
      <JsonLd
        payload={{
          "@context": "https://schema.org",
          "@type": "TechArticle",
          headline: a.heading,
          description: a.summary || undefined,
          url,
          mainEntityOfPage: url,
          datePublished: a.created.toISOString(),
          dateModified: a.modified.toISOString(),
          articleSection: a.sectionLabel,
          inLanguage: "en-US",
          about: { "@type": "SoftwareApplication", "@id": `${SITE}/#software`, name: "Gatherwise" },
          author: { "@type": "Organization", name: "Gatherwise", url: SITE },
          publisher: { "@type": "Organization", name: "Gatherwise", url: SITE },
        }}
      />
      <JsonLd
        payload={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Docs", item: `${SITE}/docs` },
            { "@type": "ListItem", position: 2, name: a.sectionLabel, item: `${SITE}/docs#${a.section}` },
            { "@type": "ListItem", position: 3, name: a.navTitle, item: url },
          ],
        }}
      />

      <div className={styles.articleGrid}>
        <main className={styles.article}>
          <p className={styles.crumb}>
            <Link href="/docs">Docs</Link> &rsaquo;{" "}
            <Link href={`/docs#${a.section}`}>{a.sectionLabel}</Link> &rsaquo; {a.navTitle}
          </p>
          <h1 className={styles.title}>{a.heading}</h1>
          {a.summary && <p className={styles.summary}>{a.summary}</p>}
          <p className={styles.updated}>
            Updated <time dateTime={a.modified.toISOString()}>{updated}</time>
          </p>

          {toc && (
            <nav className={styles.tocInline} aria-label="On this page (inline)">
              <div className={styles.railLabel}>On this page</div>
              {toc}
            </nav>
          )}

          <article className={styles.prose} dangerouslySetInnerHTML={{ __html: a.html }} />

          <div className={styles.footerCta}>
            <strong>Still have a question?</strong>
            Email{" "}
            <a href="mailto:support@gatherwise.io">support@gatherwise.io</a> and a real person on
            the Gatherwise team will help. New here?{" "}
            <a href="https://app.gatherwise.io/login?m=signup">Start a free trial</a>.
          </div>
        </main>

        {toc && (
          <aside className={styles.rail} aria-label="On this page" data-toc="">
            <div className={styles.railLabel}>On this page</div>
            {toc}
          </aside>
        )}
      </div>
      {toc && <TocSpy activeClass={styles.tocOn} />}
    </DocsShell>
  );
}
