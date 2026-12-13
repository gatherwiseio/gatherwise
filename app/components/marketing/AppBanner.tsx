// Compact dark banner with an app-store badge and a phone image breaking out
// of its top edge.
import { Eyebrow, ext } from "./primitives";

export type AppBannerProps = {
  id: string;
  eyebrow: string;
  title: string;
  lede: string;
  badge: { href: string; src: string; alt: string; width: number; height: number };
  image: { src: string; alt: string };
};

export default function AppBanner({ id, eyebrow, title, lede, badge, image }: AppBannerProps) {
  return (
    <section id={id} className="gwv3-mob">
      <div className="gwv3-mob__card">
        <div className="gwv3-mob__txt">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="gwv3-mob__title">{title}</h2>
          <p className="gwv3-mob__lede">{lede}</p>
          <a className="gwv3-mob__badge" href={badge.href} {...ext(true)}>
            <img loading="lazy" src={badge.src} width={badge.width} height={badge.height} alt={badge.alt} />
          </a>
        </div>
        <figure className="gwv3-mob__phones">
          <img loading="lazy" src={image.src} alt={image.alt} />
        </figure>
      </div>
    </section>
  );
}
