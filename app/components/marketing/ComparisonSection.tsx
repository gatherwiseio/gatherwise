// "Us vs. them" table. Wide screens get a real table; phones get the same rows
// as two plain lists ("Only in …" and "In both"), so it reads without a grid.
import { MarkNo, MarkYes } from "./icons";
import { Eyebrow } from "./primitives";

export type ComparisonRow = {
  feature: string;
  /** true = they have it too; otherwise a short note shown under the dash */
  them: true | false | { note: string; phone: string };
};

export type ComparisonSectionProps = {
  id: string;
  eyebrow: string;
  title: string;
  lede: string;
  columns: { feature: string; us: string; them: string };
  rows: ComparisonRow[];
  phone: { onlyUs: string; both: string; missing: string };
};

export default function ComparisonSection({ id, eyebrow, title, lede, columns, rows, phone }: ComparisonSectionProps) {
  const onlyUs = rows.filter((r) => r.them !== true);
  const both = rows.filter((r) => r.them === true);
  return (
    <section id={id} className="gw-cmp-sec">
      <div className="gw-cmp-sec__in">
        <div className="gw-cmp-sec__intro">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="gwv3-feat__title">{title}</h2>
          <p className="gw-cmp-sec__lede">{lede}</p>
        </div>
        <div className="gwv4-cmp-wrap">
          <table className="gw-cmp">
            <thead>
              <tr>
                <th scope="col" className="gw-cmp__feature">
                  {columns.feature}
                </th>
                <th scope="col" className="gw-cmp__col gw-cmp__col--gw">
                  {columns.us}
                </th>
                <th scope="col" className="gw-cmp__col">
                  {columns.them}
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.feature}>
                  <th scope="row" className="gw-cmp__feature">
                    {r.feature}
                  </th>
                  <td className="gw-cmp__cell" data-col={columns.us}>
                    <MarkYes />
                  </td>
                  <td className="gw-cmp__cell" data-col={columns.them}>
                    {r.them === true ? <MarkYes /> : <MarkNo />}
                    {typeof r.them === "object" && <span className="gw-mark__note">{r.them.note}</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="gwv4-cmp-m">
          <p className="gwv4-cmp-m__h">{phone.onlyUs}</p>
          <ul>
            {onlyUs.map((r) => (
              <li key={r.feature}>
                <MarkYes />
                <div>
                  <b>{r.feature}</b>
                  <span>{typeof r.them === "object" ? r.them.phone : phone.missing}</span>
                </div>
              </li>
            ))}
          </ul>
          <p className="gwv4-cmp-m__h">{phone.both}</p>
          <ul>
            {both.map((r) => (
              <li key={r.feature}>
                <MarkYes />
                <div>
                  <b>{r.feature}</b>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
