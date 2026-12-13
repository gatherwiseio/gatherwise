import { Facebook, Instagram } from "./icons";
import { A } from "./primitives";
import type { SiteFooterProps } from "./SiteFooter";
import s from "./FullFooter.module.css";

// The homepage's full footer (logo and blurb, five link columns, then the
// copyright bar with social links), on tokens and a CSS module so a secondary
// page can use it without the homepage stylesheet. Same props as SiteFooter,
// plus an optional fine-print `note` beside the copyright. Links with
// `dialog` open the SupportDialog pop-up when the page renders one.
export function FullFooter({ logo, blurb, columns, company, tagline, social, note }: SiteFooterProps & { note?: string }) {
  return (
    <footer className={s.footer}>
      <div className={s.inner}>
        <div className={s.brand}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img loading="lazy" src={logo.src} alt={logo.alt} width="1500" height="178" className={s.logo} />
          <p className={s.blurb}>{blurb}</p>
        </div>
        {columns.map((c) => (
          <nav key={c.title} aria-label={c.title} className={s.col}>
            <h2 className={s.heading}>{c.title}</h2>
            {c.links.map((l) => (
              <A
                key={l.label}
                link={l}
                className={s.link}
                {...(l.dialog ? { "data-support-link": l.dialog, "aria-haspopup": "dialog" } : {})}
              />
            ))}
          </nav>
        ))}
      </div>
      <div className={s.bar}>
        <span>
          © <span data-current-year="">{new Date().getFullYear()}</span> {company}
          {note && <span className={s.note}>{note}</span>}
        </span>
        <div className={s.end}>
          <span>{tagline}</span>
          <span className={s.social}>
            <a href={social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Gatherwise on Instagram">
              <Instagram />
            </a>
            <a href={social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Gatherwise on Facebook">
              <Facebook />
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
