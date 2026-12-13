// Numbered steps on the left; a sticky "record" card on the right gains a row
// per step as the reader scrolls. SalesStory drives it via [data-sales-story].
import type { ReactNode } from "react";
import { LinkSimple, Tick } from "./icons";
import { Eyebrow, type Link } from "./primitives";

export type StoryRecordRow = { label: string; meta: string; detail: ReactNode; carried: string };

export type ScrollStoryProps = {
  id: string;
  eyebrow: string;
  title: ReactNode;
  lede: string;
  steps: { title: string; text: string }[];
  cta: Link;
  record: { title: string; sub: string; badge: string; rows: StoryRecordRow[]; tags: string[]; solidTag: string };
};

export default function ScrollStory({ id, eyebrow, title, lede, steps, cta, record }: ScrollStoryProps) {
  return (
    <section id={id} className="gwv3-sales" data-sales-story="" data-at="0">
      <div className="gwv3-sales__grid">
        <div className="gwv3-sales__head">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="gwv3-sales__title">{title}</h2>
        </div>
        <div className="gwv3-sales__steps">
          <p className="gwv3-sales__lede">{lede}</p>
          <ol>
            {steps.map((s, k) => (
              <li key={s.title} className="gwv3-sales__step" data-k={k}>
                <span className="gwv3-sales__n">{String(k + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="gwv3-sales__cta">
            <a href={cta.href}>
              {cta.label} <span aria-hidden="true">→</span>
            </a>
          </p>
        </div>
        <div className="gwv3-sales__stick" aria-hidden="true">
          <div className="gwv3-sales__frame">
            <div className="rec">
              <div className="rec-head">
                <div>
                  <b>{record.title}</b>
                  <span>{record.sub}</span>
                </div>
                <em>{record.badge}</em>
              </div>
              <ol className="rec-rows">
                {record.rows.map((r, k) => (
                  <li key={r.label} className="rec-row" data-k={k}>
                    <div className="rec-row__in">
                      <div className="rec-row__top">
                        <span className="rec-dot">
                          <Tick />
                        </span>
                        <b>{r.label}</b>
                        <span className="rec-meta">{r.meta}</span>
                      </div>
                      <div className="rec-row__more">
                        <div className="rec-row__more-in">
                          {r.detail}
                          <p className="rec-carry">
                            <LinkSimple />
                            {r.carried}
                          </p>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="rec-tags">
                {record.tags.map((t) => (
                  <span key={t}>{t}</span>
                ))}
                <span className="rec-tags__solid">{record.solidTag}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Helpers for record row details: a question/answer pair, a money line, a signature. */
export const RecQA = ({ q, a }: { q: string; a: string }) => (
  <div className="rec-qa">
    <span>{q}</span>
    <b>{a}</b>
  </div>
);
export const RecLine = ({ label, value, total }: { label: string; value: string; total?: boolean }) => (
  <div className={`rec-line${total ? " rec-line--total" : ""}`}>
    <span>{label}</span>
    <b>{value}</b>
  </div>
);
export const RecSign = ({ name }: { name: string }) => (
  <div className="rec-sign">
    <svg className="rec-sig" viewBox="0 0 180 48" aria-hidden="true" focusable="false">
      <path d="M6 34c10-18 18-26 22-20s-8 24-2 22 14-22 20-20-4 18 2 18 10-14 16-14 2 12 8 12 12-10 18-10 4 8 10 8 18-6 28-10 20-4 36-6" />
    </svg>
    <span>{name}</span>
  </div>
);
