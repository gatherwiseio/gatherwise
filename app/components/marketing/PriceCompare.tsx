import s from "./PriceCompare.module.css";

export type PricePlan = {
  plan: string;
  price: string;
  unit: string;
  items: { label: string; included: boolean }[];
  foot: string;
};

const TICK =
  "M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z";

// Two plans for one scenario, "lit and dimmed": ours a white card with gold
// ticks and a gold rule, theirs an outline only with its missing areas faded
// and struck through. Keep the two item lists in the same order so the rows
// line up across the cards.
export function PriceCompare({ scenario, us, them, note }: { scenario: string; us: PricePlan; them: PricePlan; note: string }) {
  return (
    <>
      <h3 className={s.scenario}>{scenario}</h3>
      <div className={s.cards}>
        {[us, them].map((p, i) => (
          <div key={p.plan} className={i === 0 ? `${s.card} ${s.us}` : s.card}>
            <div className={s.head}>
              <span className={s.plan}>{p.plan}</span>
              <span className={s.price}>
                {p.price}
                <span className={s.unit}>{p.unit}</span>
              </span>
            </div>
            <ul className={s.items}>
              {p.items.map((it) => (
                <li key={it.label} className={it.included ? s.item : `${s.item} ${s.out}`}>
                  {it.included ? (
                    <span className={`${s.mark} ${s.yes}`} aria-hidden="true">
                      <svg viewBox="0 0 256 256" width="12" height="12" fill="currentColor" focusable="false">
                        <path d={TICK} />
                      </svg>
                    </span>
                  ) : (
                    <span className={`${s.mark} ${s.no}`} aria-hidden="true">
                      —
                    </span>
                  )}
                  <span className={s.label}>{it.label}</span>
                </li>
              ))}
            </ul>
            <p className={s.foot}>{p.foot}</p>
          </div>
        ))}
      </div>
      <p className={s.note}>{note}</p>
    </>
  );
}
