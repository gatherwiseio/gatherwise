import { Ph } from "./icons";
import s from "./IconCards.module.css";

// Two-column cards, each with an outline icon tile, a serif title and a line
// of text (the homepage feature-card look). tone="dark" for a dark band.
export function IconCards({
  items,
  tone = "light",
  columns = 2,
}: {
  items: { icon: string; title: string; text: string }[];
  tone?: "light" | "dark";
  /** 3: one row of three on wide screens (a /features page's three details) */
  columns?: 2 | 3;
}) {
  const cls = [s.grid, tone === "dark" && s.dark, columns === 3 && s.three].filter(Boolean).join(" ");
  return (
    <ul className={cls}>
      {items.map((it) => (
        <li key={it.title} className={s.card}>
          <span className={s.ico}>
            <Ph paths={it.icon} />
          </span>
          <div>
            <h3 className={s.title}>{it.title}</h3>
            <p className={s.text}>{it.text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
