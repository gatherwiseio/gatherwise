import type { Link as L } from "./primitives";
import s from "./CtaBand.module.css";

// Dark closing band: a heading, a sentence, one gold button and a small note.
// Pair with SimpleFooter, which continues the same dark ground below it.
export function CtaBand({ title, text, action, secondary, note }: { title: string; text: string; action: L; secondary?: L; note?: string }) {
  return (
    <section className={s.band} aria-labelledby="cta-band-title">
      <div className={s.inner}>
        <h2 id="cta-band-title" className={s.title}>{title}</h2>
        <p className={s.text}>{text}</p>
        <div className={s.actions}>
          <a href={action.href} className={s.action}>{action.label}</a>
          {secondary && (
            <a href={secondary.href} className={s.secondary}>
              {secondary.label}
            </a>
          )}
        </div>
        {note && <p className={s.note}>{note}</p>}
      </div>
    </section>
  );
}
