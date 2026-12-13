// Sticky site header: logo, primary links, log in, trial button, and a
// <details> menu on narrow screens. HeroTrialEnhancer and HeroLoopTabs look it
// up by header[data-nav].
import { A, type Link } from "./primitives";

export type SiteHeaderProps = {
  logo: { src: string; alt: string; href: string };
  links: (Link & { features?: boolean })[];
  login: Link;
  cta: Link;
  /** Start dark (the page opens on a dark hero), so the first paint already
   *  matches it instead of flashing white until HeroLoopTabs runs. */
  dark?: boolean;
};

export default function SiteHeader({ logo, links, login, cta, dark = false }: SiteHeaderProps) {
  const feat = (l: Link & { features?: boolean }) => (l.features ? { "data-features-link": "" } : {});
  return (
    <>
      <a href="#main" className="gwv2-skip gw-skip">
        Skip to content
      </a>
      <header data-nav="" className={dark ? "gwv3-header gw-hdr is-dark" : "gwv3-header gw-hdr"}>
        <div className="gw-hdr__in">
          <a href={logo.href} className="gw-hdr__logo">
            <img src={logo.src} alt={logo.alt} width="1500" height="178" />
          </a>
          <nav data-desktop-nav="" aria-label="Primary" className="gw-hdr__nav">
            <div className="gw-hdr__links">
              {links.map((l) => (
                <A key={l.label} link={l} className="gwv2-navlink" {...feat(l)} />
              ))}
            </div>
            <div className="gw-hdr__actions">
              <A link={login} className="gw-hdr__login" />
              <A link={cta} className="gw-btn gw-btn--primary" />
            </div>
          </nav>
          <details className="gwv2-menu">
            <summary aria-label="Menu" className="gw-hdr__burger">
              <span>
                <span />
                <span />
                <span />
              </span>
            </summary>
            <nav data-mobile-nav="" aria-label="Primary mobile" className="gwv2-menu__panel">
              {[...links, login].map((l) => (
                <A key={l.label} link={l} className="gwv2-menu__link" {...feat(l)} />
              ))}
              <A link={cta} className="gw-btn gw-btn--large" />
            </nav>
          </details>
        </div>
      </header>
    </>
  );
}
