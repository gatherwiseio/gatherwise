import GatherwiseLogo from "../GatherwiseLogo";
import Link from "next/link";
import { Cormorant_Garamond, Playfair_Display } from "next/font/google";
import { SECTIONS, type DocArticle } from "./docs-data";
import styles from "./docs.module.css";
import HelpDialog from "./HelpDialog";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["500"],
  display: "swap",
});

// Header + sidebar shared by /docs and /docs/[slug]. A server component that
// takes the active slug (rather than a layout reading the pathname) so the
// whole page, nav included, is plain HTML with no client JS.
export default function DocsShell({
  articles,
  activeSlug,
  children,
}: {
  articles: DocArticle[];
  activeSlug?: string;
  children: React.ReactNode;
}) {
  const nav = SECTIONS.map((s) => ({
    ...s,
    items: articles.filter((a) => a.section === s.key),
  })).filter((s) => s.items.length > 0);

  const navList = (
    <nav aria-label="Docs">
      {nav.map((s) => (
        <div key={s.key} className={styles.navGroup}>
          <div className={styles.navLabel}>{s.label}</div>
          <ul>
            {s.items.map((a) => (
              <li key={a.slug}>
                <Link
                  href={`/docs/${a.slug}`}
                  className={a.slug === activeSlug ? styles.navActive : undefined}
                  aria-current={a.slug === activeSlug ? "page" : undefined}
                >
                  {a.navTitle}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );

  return (
    <div className={`${cormorant.variable} ${playfair.variable} ${styles.page}`}>
      <aside className={styles.sidebar}>
        <div className={styles.brand}>
          <GatherwiseLogo className={styles.brandLogo} />
          <Link href="/docs" className={styles.brandDocs}>
            Docs
          </Link>
        </div>
        <details className={styles.navMobile}>
          <summary>Browse all docs</summary>
          {navList}
        </details>
        <div className={styles.navDesktop}>{navList}</div>
        <div className={styles.sideFoot}>
          <HelpDialog />
          <a href="https://app.gatherwise.io/login" className={styles.backLink}>
            &larr; Log in to Gatherwise
          </a>
        </div>
      </aside>

      <div className={styles.main}>
        <div className={styles.topbar}>
          <div className={styles.topbarIn}>
          <Link href="/#pricing" className={styles.headerLink}>
            Pricing
          </Link>
          <a href="https://app.gatherwise.io/login" className={styles.headerLink}>
            Log in
          </a>
          <a href="https://app.gatherwise.io/login?m=signup" className={styles.btnPrimary}>
            Start free trial
          </a>
          </div>
        </div>
        {children}
      </div>
    </div>
  );
}
