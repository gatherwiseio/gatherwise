// Plan cards (what differs per plan), an enterprise strip, and one list of
// what every plan includes.
import type { ReactNode } from "react";
import { CheckCircle, Info } from "./icons";
import { A, Eyebrow, type Link } from "./primitives";

export type PlanFeature = string | { text: string; tip: { label: string; text: string } };

export type Plan = {
  name: string;
  blurb: string;
  price: string;
  period: string;
  cta: Link;
  features: PlanFeature[];
  /** the highlighted plan, with its chip text */
  popular?: { wide: string; short: string };
};

export type PricingProps = {
  id: string;
  eyebrow: string;
  title: string;
  lede: ReactNode;
  plans: Plan[];
  enterprise: { name: string; price: string; text: string; cta: Link };
  included: { title: string; items: string[] };
};

/** Phosphor "Info" with a hover/focus tooltip (.gw-info). */
export function InfoTip({ label, text }: { label: string; text: string }) {
  return (
    <span className="gw-info" tabIndex={0} role="button" aria-label={label}>
      <Info />
      <span className="gw-info__tip" role="tooltip">
        {text}
      </span>
    </span>
  );
}

function Feature({ f }: { f: PlanFeature }) {
  if (typeof f === "string") return <span>{f}</span>;
  // keep the last word and the tip on one line
  const at = f.text.lastIndexOf(" ");
  return (
    <span>
      {f.text.slice(0, at + 1)}
      <span className="gwv3-nw">
        {f.text.slice(at + 1)} <InfoTip label={f.tip.label} text={f.tip.text} />
      </span>
    </span>
  );
}

export default function Pricing({ id, eyebrow, title, lede, plans, enterprise, included }: PricingProps) {
  return (
    <section id={id} className="gwv3-price">
      <div className="gwv3-price__in">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="gwv3-feat__title">{title}</h2>
        <p className="gwv3-price__lede">{lede}</p>
        <div className="gwv3-price__plans">
          {plans.map((p) => (
            <article key={p.name} className={`gwv3-plan${p.popular ? " is-pop" : ""}`}>
              <div className="gwv3-plan__top">
                <h3>{p.name}</h3>
                {p.popular && (
                  <span className="gwv3-plan__chip">
                    <span className="gwv4-wide">{p.popular.wide}</span>
                    {p.popular.short}
                  </span>
                )}
              </div>
              <p className="gwv3-plan__blurb">{p.blurb}</p>
              <p className="gwv3-plan__price">
                <b>{p.price}</b>
                <span>{p.period}</span>
              </p>
              <A link={p.cta} className={`gwv3-plan__btn${p.popular ? "" : " gwv3-plan__btn--line"}`} />
              <ul>
                {p.features.map((f) => (
                  <li key={typeof f === "string" ? f : f.text}>
                    <CheckCircle sized />
                    <Feature f={f} />
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className="gwv3-price__ent">
          <div>
            <p className="gwv3-price__ent-h">
              <b>{enterprise.name}</b>
              <span>{enterprise.price}</span>
            </p>
            <p>{enterprise.text}</p>
          </div>
          <A link={enterprise.cta} className="gwv3-plan__btn gwv3-plan__btn--line" />
        </div>
        <div className="gwv3-price__every">
          <Eyebrow>{included.title}</Eyebrow>
          <ul>
            {included.items.map((t) => (
              <li key={t}>
                <CheckCircle sized />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
