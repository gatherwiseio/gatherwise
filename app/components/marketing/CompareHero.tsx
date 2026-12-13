import type { ReactNode } from "react";
import type { Link as L } from "./primitives";
import { Ph } from "./icons";
import s from "./CompareHero.module.css";

/** icon: Phosphor path markup (from index_new/featureIcons PH), drawn outline-only */
export type EventCardRow = { label: string; meta: string; icon: string; done?: boolean };
/** a day-of timeline entry: time, what happens, who; `moving` = being dragged */
export type TimelineCardRow = { time: string; label: string; meta: string; moving?: boolean };

// Split hero for a comparison page: the claim on the left, a small product
// card on the right showing one event held in one place. A /features page
// passes `media` (a ProductLoop) in place of the card, which runs off the
// right edge on wide screens like the homepage hero, and tone="linen" for the
// beige ground (the header matches it while the hero is under it).
export function CompareHero({
  eyebrow,
  title,
  lede,
  action,
  secondary,
  tagline,
  card,
  media,
  tone = "surface",
  points,
}: {
  eyebrow: string;
  title: ReactNode;
  lede: string;
  action: L;
  secondary?: L;
  tagline?: string;
  /** rows: the event record; entries: a day-of timeline instead */
  card?: { title: string; tag: string; rows?: EventCardRow[]; entries?: TimelineCardRow[]; chips: string[] };
  /** replaces the card: the product itself, bleeding off the right edge on wide screens */
  media?: ReactNode;
  tone?: "surface" | "linen";
  /** a row of short points across the foot of the hero */
  points?: { title: string; text: string }[];
}) {
  const cls = [s.hero, tone === "linen" && s.linen, media && s.withMedia].filter(Boolean).join(" ");
  return (
    <section
      className={cls}
      data-hero-ground={tone === "linen" ? "linen" : undefined}
    >
      <div className={s.inner}>
        <div className={s.copy}>
          <p className={s.eyebrow}>{eyebrow}</p>
          <h1 className={s.title}>{title}</h1>
          <p className={s.lede}>{lede}</p>
          <div className={s.actions}>
            <a href={action.href} className={s.primary}>
              {action.label}
            </a>
            {secondary && (
              <a href={secondary.href} className={s.secondary}>
                {secondary.label}
              </a>
            )}
          </div>
          {tagline && <p className={s.tagline}>{tagline}</p>}
        </div>

        {media && <div className={s.media}>{media}</div>}

        {/* the homepage "Sales features" record card: a white record on a sunken frame */}
        {card && (
        <div className={s.frame}>
          <div className={s.card} aria-label={card.title} role="group">
            <div className={s.cardHead}>
              <span className={s.cardTitle}>{card.title}</span>
              <span className={s.cardTag}>{card.tag}</span>
            </div>
            {card.rows && (
              <ul className={s.rows}>
                {card.rows.map((r) => (
                  <li key={r.label} className={s.row}>
                    <span className={s.ico}>
                      <Ph paths={r.icon} />
                    </span>
                    <span className={s.rowLabel}>{r.label}</span>
                    <span className={r.done ? `${s.rowMeta} ${s.rowDone}` : s.rowMeta}>{r.meta}</span>
                  </li>
                ))}
              </ul>
            )}
            {card.entries && (
              <ol className={s.rows}>
                {card.entries.map((e) => (
                  <li key={e.time} className={e.moving ? `${s.entry} ${s.entryMoving}` : s.entry}>
                    <span className={s.entryTime}>{e.time}</span>
                    <span className={s.entryBody}>
                      <span className={s.rowLabel}>{e.label}</span>
                      <span className={e.moving ? `${s.entryMeta} ${s.rowDone}` : s.entryMeta}>{e.meta}</span>
                    </span>
                  </li>
                ))}
              </ol>
            )}
            <div className={s.chips}>
              {card.chips.map((c, i) => (
                <span key={c} className={i === card.chips.length - 1 ? `${s.chip} ${s.chipSolid}` : s.chip}>
                  {c}
                </span>
              ))}
            </div>
          </div>
        </div>
        )}

        {points && (
          <ul className={s.points}>
            {points.map((p) => (
              <li key={p.title} className={s.point}>
                <h2 className={s.pointTitle}>{p.title}</h2>
                <p className={s.pointText}>{p.text}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
