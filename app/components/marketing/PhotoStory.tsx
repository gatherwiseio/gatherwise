// Copy beside a four-photo grid (one wide photo, two squares, one tall).
import { Eyebrow } from "./primitives";

export type Photo = { src: string; width: number; height: number; alt: string; role?: "team" | "founders" };

export type PhotoStoryProps = { id: string; eyebrow: string; title: string; text: string; photos: Photo[] };

export default function PhotoStory({ id, eyebrow, title, text, photos }: PhotoStoryProps) {
  return (
    <section id={id} className="gw-mba">
      <div className="gw-mba__inner">
        <div className="gw-mba__copy">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="gwv3-feat__title">{title}</h2>
          <p className="gw-mba__text">{text}</p>
        </div>
        <div className="gw-mba__photos">
          <div className="gw-mba__grid">
            {photos.map((p) => (
              <img
                key={p.src}
                className={p.role ? `gw-mba__${p.role}` : undefined}
                loading="lazy"
                decoding="async"
                src={p.src}
                width={p.width}
                height={p.height}
                alt={p.alt}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
