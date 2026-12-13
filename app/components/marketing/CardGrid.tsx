import Link from "next/link";
import type { ReactNode } from "react";
import { Ph } from "./icons";
import s from "./CardGrid.module.css";

export type CardGridItem = {
  href: string;
  /** Small label at the top, e.g. the competitor's category. */
  label?: string;
  /** A Phosphor icon (path markup, from PH) above the title. */
  icon?: string;
  title: ReactNode;
  text: string;
  /** The link words at the foot of the card, e.g. "HoneyBook alternative". */
  cta: string;
};

// Grid of link cards in the homepage feature-card style (white card, hairline
// border, 14px corners). The title is the link and stretches over the whole
// card, so the card is clickable but a screen reader hears just the title.
// Used by the /compare hub.
export function CardGrid({ items, headingLevel = 2 }: { items: CardGridItem[]; headingLevel?: 2 | 3 }) {
  const H = `h${headingLevel}` as "h2" | "h3";
  return (
    <ul className={s.grid}>
      {items.map((it) => (
        <li key={it.href} className={s.item}>
          <article className={s.card}>
            {it.icon && (
              <span className={s.ico}>
                <Ph paths={it.icon} />
              </span>
            )}
            {it.label && <span className={s.label}>{it.label}</span>}
            <H className={s.title}>
              <Link href={it.href} className={s.link}>
                {it.title}
              </Link>
            </H>
            <span className={s.text}>{it.text}</span>
            <span className={s.cta} aria-hidden="true">
              {it.cta}
            </span>
          </article>
        </li>
      ))}
    </ul>
  );
}
