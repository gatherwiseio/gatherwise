// Dark hero: eyebrow, headline, trial form, then a product loop (an iframe)
// with its tab row, which HeroLoopTabs draws into [data-loop-tabs].
// data-hero-tone="dark" tells HeroLoopTabs to darken the header over it.
import type { ReactNode } from "react";
import { TrialForm, TrialNote, type Link, type Trial } from "./primitives";

export type HeroProps = {
  eyebrow: string;
  title: ReactNode;
  lede: string;
  trial: Trial;
  notes: string[];
  noteLink: Link;
  loop: { src: string; title: string };
};

export default function Hero({ eyebrow, title, lede, trial, notes, noteLink, loop }: HeroProps) {
  return (
    <section className="gwv3-hero gwv4-hero" data-hero-tone="dark">
      <div className="gwv3-hero__copy">
        <p className="gwv3-hero__eyebrow">{eyebrow}</p>
        <h1 className="gwv3-hero__title">{title}</h1>
        <p className="gwv3-hero__lede">{lede}</p>
        <TrialForm trial={trial} primary />
        <TrialNote className="gwv3-hero__note" notes={notes} link={noteLink} />
        <div className="gwv3-tabs" id="product" role="tablist" aria-label="Product screens" data-loop-tabs="">
          <span className="gwv3-tabs__ind" aria-hidden="true" />
        </div>
      </div>
      <div className="gwv3-stage" data-loop-zone="">
        <div className="gwv3-stage__shot">
          <iframe id="hero-loop" src={loop.src} title={loop.title} loading="eager" scrolling="no" tabIndex={-1} />
        </div>
      </div>
    </section>
  );
}
