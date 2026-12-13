import type { ReactNode } from "react";
import { FaqJsonLd, type Faq } from "../../compare/jsonld";
import { CollapseOnPhone } from "./CollapseOnPhone";
import s from "./FaqAside.module.css";

// FAQ with its heading in a left column that stays in view while the answers
// scroll on the right, in the homepage FAQ's style (sans questions, hairlines,
// a plus that turns into a minus). Wide screens show every answer, not
// collapsible; at 900px and below they start closed and tap open. Emits the FAQPage JSON-LD from
// the same array so the structured data matches the page.
export function FaqAside({
  id,
  eyebrow,
  title,
  lede,
  faqs,
  tone = "white",
}: {
  id?: string;
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
  faqs: Faq[];
  /** linen: the beige ground, when the section before it is white */
  tone?: "white" | "linen";
}) {
  return (
    <section id={id} className={tone === "linen" ? `${s.section} ${s.linen}` : s.section}>
      <div className={s.inner}>
        <div className={s.side}>
          <p className={s.eyebrow}>{eyebrow}</p>
          <h2 className={s.title}>{title}</h2>
          {lede && <p className={s.lede}>{lede}</p>}
        </div>
        <div className={s.list}>
          {faqs.map((f) => (
            <details key={f.question} className={s.item} open>
              <summary className={s.summary}>
                <h3 className={s.q}>{f.question}</h3>
                <span className={s.icon} aria-hidden="true" />
              </summary>
              <p className={s.a}>{f.answer}</p>
            </details>
          ))}
        </div>
      </div>
      <CollapseOnPhone />
      <FaqJsonLd faqs={faqs} />
    </section>
  );
}
