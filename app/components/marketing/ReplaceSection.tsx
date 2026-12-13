// "Replace all that software": a list of old tool → Gatherwise feature swaps
// beside an animation. OnePlatformReveal starts the animation via
// [data-one-platform] .gw-stack.
import type { ReactNode } from "react";
import { ArrowRight, CheckCircle } from "./icons";
import { Eyebrow } from "./primitives";

export type ReplaceSectionProps = {
  id: string;
  eyebrow: string;
  title: ReactNode;
  lede: string;
  swapsLabel: string;
  swaps: { from: string; to: string }[];
  /** The animation's HTML and its description for screen readers. */
  media: { html: string; label: string };
};

export default function ReplaceSection({ id, eyebrow, title, lede, swapsLabel, swaps, media }: ReplaceSectionProps) {
  return (
    <section id={id} className="gwv3-one" data-one-platform="">
      <div className="gwv3-one__inner">
        <header className="gwv3-one__head">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="gwv3-one__title">{title}</h2>
          <p className="gwv3-one__lede">{lede}</p>
        </header>
        <div className="gwv3-one__grid">
          <div className="gwv3-one__copy">
            <ul className="gwv3-swap" aria-label={swapsLabel}>
              {swaps.map((s, k) => (
                <li key={s.from} style={{ ["--k" as string]: k }}>
                  <span className="gwv3-swap__from">{s.from}</span>
                  <ArrowRight className="gwv3-swap__arrow" />
                  <span className="gwv3-swap__to">
                    <CheckCircle className="gwv3-swap__check" />
                    {s.to}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <figure className="gw-stack gwv3-one__stack" role="img" aria-label={media.label} dangerouslySetInnerHTML={{ __html: media.html }} />
        </div>
      </div>
    </section>
  );
}
