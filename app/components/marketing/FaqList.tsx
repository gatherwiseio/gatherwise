import { FaqJsonLd, type Faq } from "../../compare/jsonld";
import s from "./FaqList.module.css";

// Every answer open, as ruled rows. Renders the matching FAQPage JSON-LD from
// the same array, so the structured data always matches the page.
export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <>
      <div className={s.list}>
        {faqs.map((f) => (
          <div key={f.question} className={s.item}>
            <h3 className={s.q}>{f.question}</h3>
            <p className={s.a}>{f.answer}</p>
          </div>
        ))}
      </div>
      <FaqJsonLd faqs={faqs} />
    </>
  );
}
