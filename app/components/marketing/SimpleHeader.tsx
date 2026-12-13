import Link from "next/link";
import GatherwiseLogo from "../../GatherwiseLogo";
import type { Link as L } from "./primitives";
import { HeaderMenu } from "./HeaderMenu";
import { HeaderGround } from "./HeaderGround";
import s from "./SimpleHeader.module.css";

// The plain header for secondary pages (compare, features, legal): logo, an
// optional section name beside it, a few text links, an optional "Log In" and
// one primary action. No dropdowns; below 820px the links and the action move
// into a burger menu (as on the homepage). Without links the action simply
// stays. It is sticky, and its bottom rule only appears once the page is
// scrolled; with `ground`, it takes the hero's background while the
// hero is under it and the usual white once the hero has scrolled past (the
// homepage header does the same over its dark hero).
export function SimpleHeader({
  section,
  links = [],
  login,
  action,
  ground,
}: {
  section?: string;
  links?: L[];
  login?: L;
  action: L;
  /** the hero's background, matched while the hero is under the header */
  ground?: "linen";
}) {
  const menuLinks = login ? [...links, login] : links;
  return (
    <header className={s.header} data-ground={ground}>
      <div className={s.inner}>
        <div className={s.brand}>
          <GatherwiseLogo className={s.logo} width={184} />
          {section && <span className={s.section}>{section}</span>}
        </div>
        <nav className={menuLinks.length ? `${s.nav} ${s.navWide}` : s.nav} aria-label="Primary">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={s.link}>
              {l.label}
            </Link>
          ))}
          {login && (
            <a href={login.href} className={`${s.link} ${s.login}`}>
              {login.label}
            </a>
          )}
          <a href={action.href} className={s.action}>
            {action.label}
          </a>
        </nav>
        {menuLinks.length > 0 && <HeaderMenu links={menuLinks} action={action} />}
      </div>
      <HeaderGround />
    </header>
  );
}
