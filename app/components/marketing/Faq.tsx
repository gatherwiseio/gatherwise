// Heading on the left, expandable questions on the right (native <details>).
import type { ReactNode } from "react";
import { Eyebrow } from "./primitives";

export type FaqProps = { id: string; eyebrow: string; title: string; items: { q: string; a: ReactNode }[] };

export default function Faq({ id, eyebrow, title, items }: FaqProps) {
  return (
    <section id={id} className="gwv3-faq">
      <div className="gwv3-faq__in">
        <div className="gwv3-faq__head">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="gwv3-feat__title">{title}</h2>
        </div>
        <div className="gwv3-faq__list">
          {items.map((it) => (
            <details key={it.q} className="gwv3-faq__item">
              <summary>
                <h3>{it.q}</h3>
                <span className="gwv3-faq__icon" aria-hidden="true" />
              </summary>
              <p>{it.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
