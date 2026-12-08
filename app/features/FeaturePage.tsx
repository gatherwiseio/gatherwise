import Link from "next/link";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import styles from "./features-shared.module.css";
import OtherFeatures from "./OtherFeatures";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

export type FeatureDetail = {
  title: string;
  text: string;
};

export type FeaturePageProps = {
  slug: string;
  eyebrow: string;
  title: string;
  intro: string;
  screenshotSrc: string;
  screenshotAlt: string;
  /** Replaces the screenshot in the hero panel (e.g. an animation). */
  heroMedia?: React.ReactNode;
  details: FeatureDetail[];
};

// Shared body for every app/features/<slug>/page.tsx. Each route's page.tsx
// still owns its own `metadata` export (Next.js needs that at the page's own
// module scope) and just renders this with its content.
export default function FeaturePage({
  slug,
  eyebrow,
  title,
  intro,
  screenshotSrc,
  screenshotAlt,
  heroMedia,
  details,
}: FeaturePageProps) {
  return (
    <div className={`${cormorant.variable} ${dmSans.variable} ${styles.page}`}>
      <header className={styles.header}>
        <div className={styles.brand}>
          <Link href="/" className={styles.brandName}>
            Gather<span className={styles.brandAccent}>wise</span>
          </Link>
        </div>
        <nav className={styles.nav}>
          <Link href="/" className={`${styles.navLink} ${styles.navLinkActive}`}>
            Features
          </Link>
          <Link href="/#pricing" className={styles.navLink}>
            Pricing
          </Link>
          <Link href="/compare" className={styles.navLink}>
            Comparison
          </Link>
          <a
            href="https://app.gatherwise.io/login?m=signup"
            className={styles.btnPrimary}
          >
            Start free trial
          </a>
        </nav>
      </header>

      <main>
        <section className={styles.hero}>
          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <div className={styles.eyebrow}>{eyebrow}</div>
              <h1 className={styles.heroTitle}>{title}</h1>
              <p className={styles.heroLede}>{intro}</p>
              <div className={styles.heroActions}>
                <a
                  href="https://app.gatherwise.io/login?m=signup"
                  className={styles.btnPrimaryLarge}
                >
                  Start free trial
                </a>
                <a
                  href="https://calendly.com/alex-gatherwise/30min"
                  className={styles.btnGhost}
                  style={{ color: "var(--gw-ink)", borderColor: "rgb(var(--gw-ink-rgb) / 0.35)" }}
                >
                  Talk to a human first
                </a>
              </div>
            </div>
            <div className={styles.heroPanel}>
              {heroMedia ?? <img src={screenshotSrc} alt={screenshotAlt} />}
            </div>
          </div>
        </section>

        <section className={styles.details}>
          <div className={styles.wide}>
            <div className={styles.detailsGrid}>
              {details.map((d) => (
                <div key={d.title}>
                  <h3 className={styles.detailTitle}>{d.title}</h3>
                  <p className={styles.detailText}>{d.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <OtherFeatures slug={slug} />

        <section className={styles.cta}>
          <div className={styles.ctaInner}>
            <h2 className={styles.ctaTitle}>Start your free trial</h2>
            <p className={styles.ctaText}>
              Bring one live event over and see how it feels to run it in
              Gatherwise.
            </p>
            <div className={styles.ctaActions}>
              <a
                href="https://app.gatherwise.io/login?m=signup"
                className={styles.btnGold}
              >
                Start free trial
              </a>
              <a
                href="https://calendly.com/alex-gatherwise/30min"
                className={styles.btnGhost}
              >
                Talk to a human first
              </a>
            </div>
            <p className={styles.ctaFine}>Cancel anytime</p>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <span>© <span data-current-year="">{new Date().getFullYear()}</span> Gatherwise. Feature availability as of mid-2026.</span>
        <span>
          Effortless event planning starts here.{" "}
          <a href="#cookie-settings" style={{ color: "inherit", textDecoration: "underline", textUnderlineOffset: 3 }}>
            Cookie settings
          </a>
        </span>
      </footer>
    </div>
  );
}
