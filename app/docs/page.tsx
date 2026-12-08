import type { Metadata } from "next";
import Link from "next/link";
import DocsShell from "./DocsShell";
import { SECTIONS, getAllArticles } from "./docs-data";
import styles from "./docs.module.css";
import index from "./docs-index.module.css";

export const revalidate = 3600;

const TITLE = "Gatherwise Docs & Help Center";
const DESCRIPTION =
  "Step-by-step guides for Gatherwise, the planning software and CRM for event and wedding planners: timelines, tasks, budgets, layouts, proposals, contracts, invoicing, client access and more.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/docs" },
  openGraph: {
    type: "website",
    url: "https://gatherwise.io/docs",
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Gatherwise",
  },
};

export default async function DocsIndex() {
  const articles = await getAllArticles();

  return (
    <DocsShell articles={articles}>
      <main className={index.main}>
        <h1 className={styles.title}>Gatherwise Docs</h1>
        <p className={styles.summary}>
          Guides for every part of Gatherwise, from your first event to invoicing, client access and
          integrations.
        </p>

        {SECTIONS.map((s) => {
          const items = articles.filter((a) => a.section === s.key);
          if (items.length === 0) return null;
          return (
            <section key={s.key} id={s.key} className={index.section}>
              <h2 className={index.sectionTitle}>{s.label}</h2>
              <ul className={index.cards}>
                {items.map((a) => (
                  <li key={a.slug}>
                    <Link href={`/docs/${a.slug}`} className={index.card}>
                      <span className={index.cardTitle}>{a.heading}</span>
                      {a.summary && <span className={index.cardSummary}>{a.summary}</span>}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </main>
    </DocsShell>
  );
}
