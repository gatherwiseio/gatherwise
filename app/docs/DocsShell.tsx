import Image from "next/image";
import Link from "next/link";
import { Cormorant_Garamond } from "next/font/google";
import { SECTIONS, type DocArticle } from "./docs-data";
import styles from "./docs.module.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600"],
  display: "swap",
});

// Same wordmark the homepage header uses (app/index_v2/page.tsx).
const LOGO =
  "https://5e364458276059f98e6f71fb28ad5255.cdn.bubble.io/f1715799780276x587257126953273300/logo-no-background.png";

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
    <div className={`${cormorant.variable} ${styles.page}`}>
      <header className={styles.header}>
        <div className={styles.brand}>
          <Link href="/" className={styles.brandLogo}>
            <Image src={LOGO} alt="Gatherwise" width={1500} height={178} priority />
          </Link>
          <Link href="/docs" className={styles.brandDocs}>
            Docs
          </Link>
        </div>
        <div className={styles.headerLinks}>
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
      </header>

      <div className={styles.shell}>
        <aside className={styles.sidebar}>
          <details className={styles.navMobile}>
            <summary>Browse all docs</summary>
            {navList}
          </details>
          <div className={styles.navDesktop}>{navList}</div>
          <div className={styles.helpCard}>
            <strong>Get help</strong>
            <span>Can&apos;t find an answer?</span>
            <a href="mailto:support@gatherwise.io">support@gatherwise.io</a>
          </div>
        </aside>

        {children}
      </div>
    </div>
  );
}
