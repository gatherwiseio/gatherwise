// Grouped grid of feature cards: a label column per group, cards beside it.
import { Ph } from "./icons";
import { A, Eyebrow, type Link } from "./primitives";

export type FeatureCard = { icon: string; title: string; text: string; doc: string };

export type FeatureGridProps = {
  id: string;
  eyebrow: string;
  title: string;
  allLink: Link;
  groups: { title: string; lede: string; items: FeatureCard[] }[];
  /** icon name → Phosphor path markup */
  icons: Record<string, string>;
};

export default function FeatureGrid({ id, eyebrow, title, allLink, groups, icons }: FeatureGridProps) {
  return (
    <section id={id} className="gwv3-feat">
      <div className="gwv3-feat__wrap">
        <div className="gwv3-feat__head">
          <div>
            <Eyebrow>{eyebrow}</Eyebrow>
            <h2 className="gwv3-feat__title">{title}</h2>
          </div>
          <A link={allLink} className="gwv3-feat__all" />
        </div>
        {groups.map((g) => (
          <div key={g.title} className="gwv3-feat__group">
            <div className="gwv3-feat__label">
              <h3>{g.title}</h3>
              <p>{g.lede}</p>
            </div>
            <ul className="gwv3-feat__grid">
              {g.items.map((f) => (
                <li key={f.title}>
                  <div className="gwv3-feat__card" data-doc={f.doc}>
                    <span className="gwv3-feat__ico">
                      <Ph paths={icons[f.icon]} />
                    </span>
                    <b>{f.title}</b>
                    <span className="gwv3-feat__d">{f.text}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
