import s from "./PriceBars.module.css";

// Monthly price for one scenario as two horizontal bars, ours first. Bar
// length is the share of the larger price, so the gap reads at a glance.
export function PriceBars({
  scenario,
  bars,
  note,
}: {
  scenario: string;
  bars: { name: string; sub: string; price: string; amount: number; us?: boolean }[];
  note?: string;
}) {
  const max = Math.max(...bars.map((b) => b.amount));
  return (
    <div className={s.card}>
      <h3 className={s.scenario}>{scenario}</h3>
      <ul className={s.bars}>
        {bars.map((b) => (
          <li key={b.name} className={b.us ? `${s.bar} ${s.us}` : s.bar}>
            <span className={s.name}>
              {b.name}
              <span className={s.sub}>{b.sub}</span>
            </span>
            <span className={s.track} aria-hidden="true">
              <span className={s.fill} style={{ width: `${(b.amount / max) * 100}%` }} />
            </span>
            <span className={s.price}>{b.price}</span>
          </li>
        ))}
      </ul>
      {note && <p className={s.note}>{note}</p>}
    </div>
  );
}
