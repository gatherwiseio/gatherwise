// One feature in depth: copy and a call to action beside a media frame, then a
// row of three numbered "wins" with icons. Used for timelines on the homepage.
import type { ReactNode } from "react";
import { Ph } from "./icons";
import { A, Eyebrow, type Link } from "./primitives";

export type FeatureShowcaseProps = {
  id: string;
  eyebrow: string;
  title: string;
  lede: string;
  cta: Link;
  media: ReactNode;
  wins: { icon: string; title: string; text: string }[];
  icons: Record<string, string>;
};

export default function FeatureShowcase({ id, eyebrow, title, lede, cta, media, wins, icons }: FeatureShowcaseProps) {
  return (
    <section id={id} className="gwv3-tl">
      <div className="gwv3-tl__in">
        <div className="gwv3-tl__grid">
          <div>
            <Eyebrow>{eyebrow}</Eyebrow>
            <h2 className="gwv3-feat__title">{title}</h2>
            <p className="gwv3-tl__lede">{lede}</p>
            <p className="gwv3-tl__cta gwv4-tl__cta">
              <A link={cta} className="gw-btn gw-btn--link" />
            </p>
          </div>
          <figure className="gwv3-tl__video">{media}</figure>
        </div>
        <ol className="gwv3-tl__wins">
          {wins.map((w) => (
            <li key={w.title}>
              <span className="gwv4-tl__ico">
                <Ph paths={icons[w.icon]} />
              </span>
              <div>
                <h3>{w.title}</h3>
                <p>{w.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Background-mode Vimeo player; TimelineVideoTrigger sets src when near view. */
export function VimeoLoop({ src, title }: { src: string; title: string }) {
  return (
    <div className="gw-timeline-frame gw-timeline-vimeo">
      <iframe
        className="gw-timeline-vimeo__player"
        data-vimeo-timeline=""
        data-src={src}
        title={title}
        allow="autoplay; fullscreen; picture-in-picture"
        referrerPolicy="strict-origin-when-cross-origin"
        tabIndex={-1}
      />
    </div>
  );
}
