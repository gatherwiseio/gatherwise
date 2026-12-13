import s from "./NumberedPoints.module.css";

// Numbered reasons in columns, for a dark band (Section tone="dark").
export function NumberedPoints({ items }: { items: { title: string; text: string }[] }) {
  return (
    <ol className={s.list}>
      {items.map((it, i) => (
        <li key={it.title} className={s.item}>
          <span className={s.num} aria-hidden="true">
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3 className={s.title}>{it.title}</h3>
          <p className={s.text}>{it.text}</p>
        </li>
      ))}
    </ol>
  );
}
