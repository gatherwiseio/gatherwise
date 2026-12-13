// Dark footer: logo and blurb, link columns, then the copyright bar with
// social links. Links with `dialog` open the SupportDialog pop-up.
import { Facebook, Instagram } from "./icons";
import { A, type Link } from "./primitives";

export type FooterLink = Link & { dialog?: "support" | "contact" };

export type SiteFooterProps = {
  logo: { src: string; alt: string };
  blurb: string;
  columns: { title: string; links: FooterLink[] }[];
  company: string;
  tagline: string;
  social: { instagram: string; facebook: string };
};

export default function SiteFooter({ logo, blurb, columns, company, tagline, social }: SiteFooterProps) {
  return (
    <footer className="gw-site-footer gwv3-foot">
      <div className="gw-site-footer__inner">
        <div className="gw-site-footer__brand">
          <img loading="lazy" src={logo.src} alt={logo.alt} width="1500" height="178" className="gw-foot__logo" />
          <p className="gw-foot__blurb">{blurb}</p>
        </div>
        {columns.map((c) => (
          <nav key={c.title} aria-label={c.title} className="gw-site-footer__nav">
            <h2 className="gwv3-foot__h">{c.title}</h2>
            {c.links.map((l) => (
              <A
                key={l.label}
                link={l}
                className="gwv2-footlink gw-foot__link"
                {...(l.dialog ? { "data-support-link": l.dialog, "aria-haspopup": "dialog" } : {})}
              />
            ))}
          </nav>
        ))}
      </div>
      <div className="gw-footer">
        <span>
          © <span data-current-year="">{new Date().getFullYear()}</span> {company}
        </span>
        <div className="gw-footer__end">
          <span>{tagline}</span>
          <span className="gw-social">
            <a className="gwv2-social" href={social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Gatherwise on Instagram">
              <Instagram />
            </a>
            <a className="gwv2-social" href={social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Gatherwise on Facebook">
              <Facebook />
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
