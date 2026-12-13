import s from "./CompareTable.module.css";

export type CompareCell =
  | { kind: "yes"; note?: string }
  | { kind: "no"; note?: string }
  | { kind: "price"; lead: string; amount: string; trail: string; tone: "muted" | "soft" };

export type CompareTableGroup = {
  title: string;
  rows: { capability: string; detail?: string; us: CompareCell; them: CompareCell }[];
};

const TICK =
  "M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z";

function Cell({ cell, them }: { cell: CompareCell; them?: boolean }) {
  if (cell.kind === "price") {
    return (
      <td className={`${s.cell} ${s.price} ${them ? s.colThem : s.colUs}`}>
        {cell.lead}
        <b>{cell.amount}</b>
        {cell.trail}
      </td>
    );
  }
  const yes = cell.kind === "yes";
  return (
    <td className={yes ? `${s.cell} ${them ? s.colThem : s.colUs}` : `${s.cell} ${s.absent}`}>
      <span className={s.value}>
        {yes ? (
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
        <span className={s.sr}>{yes ? "Included" : "Not included"}</span>
        {cell.note && <span className={s.note}>{cell.note}</span>}
      </span>
    </td>
  );
}

// one cell of the phone list: the same mark and note as the table
function PhoneCell({ cell }: { cell: CompareCell }) {
  if (cell.kind === "price") {
    return (
      <span className={s.pPrice}>
        {cell.lead}
        <b>{cell.amount}</b>
        {cell.trail}
      </span>
    );
  }
  const yes = cell.kind === "yes";
  return (
    <span className={yes ? s.pCell : `${s.pCell} ${s.pAbsent}`}>
      <span className={`${s.mark} ${yes ? s.yes : s.no}`} aria-hidden="true">
        {yes ? (
          <svg viewBox="0 0 256 256" width="12" height="12" fill="currentColor" focusable="false">
            <path d={TICK} />
          </svg>
        ) : (
          "—"
        )}
      </span>
      <span className={s.sr}>{yes ? "Included" : "Not included"}</span>
      {cell.note && <span className={s.pNote}>{cell.note}</span>}
    </span>
  );
}

// Feature-by-feature table, grouped by area. Wide screens get a real <table>;
// phones get the same rows in one card (the product names once at the top,
// then each group's band), each row the feature with two narrow mark columns.
export function CompareTable({
  caption,
  columns,
  groups,
  inlineNotes = false,
}: {
  caption: string;
  columns: { us: string; them: string };
  groups: CompareTableGroup[];
  /** Wider product columns, with each note kept beside its mark (not wrapped below it). */
  inlineNotes?: boolean;
}) {
  return (
    <>
    <div className={inlineNotes ? `${s.frame} ${s.inline}` : s.frame}>
      <table className={s.table}>
        <caption className={s.sr}>{caption}</caption>
        <colgroup>
          <col className={s.colFeature} />
          <col className={s.colProduct} />
          <col className={s.colProduct} />
        </colgroup>
        <thead>
          <tr>
            <th scope="col" className={s.headFeature}>
              Capability
            </th>
            <th scope="col" className={`${s.headProduct} ${s.headUs} ${s.colUs}`}>
              {columns.us}
            </th>
            <th scope="col" className={`${s.headProduct} ${s.colThem}`}>
              {columns.them}
            </th>
          </tr>
        </thead>
        {groups.map((g) => (
          <tbody key={g.title}>
            <tr>
              <th scope="colgroup" colSpan={3} className={s.group}>
                {g.title}
              </th>
            </tr>
            {g.rows.map((r) => (
              <tr key={r.capability} className={s.row}>
                <th scope="row" className={s.feature}>
                  {r.capability}
                  {r.detail && <span className={s.detail}>{r.detail}</span>}
                </th>
                <Cell cell={r.us} />
                <Cell cell={r.them} them />
              </tr>
            ))}
          </tbody>
        ))}
      </table>
    </div>
    <div className={s.phone}>
      <div className={s.pCols} aria-hidden="true">
        <span />
        <span>{columns.us}</span>
        <span>{columns.them}</span>
      </div>
      {groups.map((g) => (
        <div key={g.title} role="group" aria-label={g.title}>
          <p className={s.pSummary}>{g.title}</p>
          <ul className={s.pRows}>
            {g.rows.map((r) => {
              const price = r.us.kind === "price" || r.them.kind === "price";
              return (
                <li key={r.capability} className={price ? `${s.pRow} ${s.pRowPrice}` : s.pRow}>
                  <span className={s.pFeature}>
                    {r.capability}
                    {r.detail && <span className={s.pDetail}>{r.detail}</span>}
                  </span>
                  {price ? (
                    <>
                      <span className={s.pPriceLine}><span className={s.pWho}>{columns.us}</span><PhoneCell cell={r.us} /></span>
                      <span className={s.pPriceLine}><span className={s.pWho}>{columns.them}</span><PhoneCell cell={r.them} /></span>
                    </>
                  ) : (
                    <>
                      <span><span className={s.sr}>{columns.us}: </span><PhoneCell cell={r.us} /></span>
                      <span><span className={s.sr}>{columns.them}: </span><PhoneCell cell={r.them} /></span>
                    </>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
    </>
  );
}
