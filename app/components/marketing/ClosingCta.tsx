// Closing call to action: echoes the hero, centred, with the same trial form.
import { Eyebrow, TrialForm, TrialNote, type Link, type Trial } from "./primitives";

export type ClosingCtaProps = {
  eyebrow: string;
  title: string;
  text: string;
  trial: Trial;
  notes: string[];
  noteLink: Link;
};

export default function ClosingCta({ eyebrow, title, text, trial, notes, noteLink }: ClosingCtaProps) {
  return (
    <section className="gwv4-close" aria-labelledby="gwv4-close-title">
      <div className="gwv4-close__inner">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 id="gwv4-close-title" className="gwv4-close__title">
          {title}
        </h2>
        <p className="gwv4-close__text">{text}</p>
        <TrialForm trial={trial} className="gwv4-close__form" />
        <TrialNote className="gwv4-close__note" notes={notes} link={noteLink} />
      </div>
    </section>
  );
}
