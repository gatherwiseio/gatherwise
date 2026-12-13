import type { Link as L } from "./primitives";
import s from "./SimpleFooter.module.css";

// Dark footer for secondary pages: the copyright owner, an optional fine-print
// line under it, and small links plus the tagline on the other side. Sits flush
// under a dark CtaBand. `noteInline`: a short note sits beside the copyright
// on the same line instead of under it (a /features page's availability date).
export function SimpleFooter({
  owner,
  note,
  links = [],
  tagline,
  noteInline = false,
}: {
  owner: string;
  note?: string;
  links?: L[];
  tagline?: string;
  noteInline?: boolean;
}) {
  return (
    <footer className={s.footer}>
      <div className={s.inner}>
        <div className={noteInline ? `${s.legal} ${s.inline}` : s.legal}>
          <p className={s.owner}>
            © <span data-current-year="">{new Date().getFullYear()}</span> {owner}
          </p>
          {note && <p className={s.note}>{note}</p>}
        </div>
        <p className={s.meta}>
          {links.map((l) => (
            <a key={l.href} href={l.href} className={s.link}>
              {l.label}
            </a>
          ))}
          {tagline && <span>{tagline}</span>}
        </p>
      </div>
    </footer>
  );
}
