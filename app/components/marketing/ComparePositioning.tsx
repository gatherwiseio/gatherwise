import { CheckCircle } from "./icons";
import s from "./ComparePositioning.module.css";

export type PositionCard = { name: string; title: string; text: string; points: string[] };

// Two side-by-side cards: what each product is. Ours carries gold checks and
// a gold top rule; theirs plain dots on the linen ground.
export function ComparePositioning({ us, them }: { us: PositionCard; them: PositionCard }) {
  return (
    <div className={s.grid}>
      {[us, them].map((c, i) => (
        <article key={c.name} className={i === 0 ? `${s.card} ${s.us}` : s.card}>
          <p className={s.name}>{c.name}</p>
          <h3 className={s.title}>{c.title}</h3>
          <p className={s.text}>{c.text}</p>
          <ul className={s.points}>
            {c.points.map((pt) => (
              <li key={pt} className={s.point}>
                {i === 0 ? (
                  <CheckCircle className={s.check} width={20} height={20} fill="currentColor" />
                ) : (
                  <span className={s.dot} aria-hidden="true" />
                )}
                {pt}
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}
