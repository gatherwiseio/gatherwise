import Link from "next/link";
import { ArrowRight } from "./icons";
import s from "./LinkList.module.css";

export type LinkListItem = {
  href: string;
  /** Small label on the left, e.g. the competitor's category. */
  label: string;
  title: string;
  text: string;
  /** The words beside the arrow, e.g. "HoneyBook alternative". */
  cta: string;
};

// A ruled list of pages to go to next: label, title and summary per row, the
// whole row one link. Used by the /compare hub; fits any index of articles,
// guides or features.
export function LinkList({ items, headingLevel = 2 }: { items: LinkListItem[]; headingLevel?: 2 | 3 }) {
  const H = `h${headingLevel}` as "h2" | "h3";
  return (
    <ul className={s.list}>
      {items.map((it) => (
        <li key={it.href}>
          <Link href={it.href} className={s.row}>
            <span className={s.label}>{it.label}</span>
            <span className={s.body}>
              <H className={s.title}>{it.title}</H>
              <span className={s.text}>{it.text}</span>
            </span>
            <span className={s.cta}>
              {it.cta}
              <ArrowRight width={16} height={16} aria-hidden="true" />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
