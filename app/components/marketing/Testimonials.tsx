// One review at a time with the planners as tabs underneath, plus a "full
// review" dialog per planner and an optional photo gallery. Driven by
// TestimonialSpotlight ([data-tk]) and ReviewsCarousel (the dialogs).
import { CaretLeft, CaretRight, Close } from "./icons";
import { Eyebrow, ext } from "./primitives";

export type Review = {
  id: string;
  name: string;
  role: string;
  co: string;
  site: string;
  img: string;
  alt: string;
  /** object-position for the portrait crop */
  pos: string;
  logo: string;
  logoBg?: string;
  /** alt text for the logo inside the dialog, when it differs from `co` */
  logoAlt?: string;
  quote: string;
  full: { lede: string; paragraphs: string[] };
  gallery?: Gallery;
};

export type Gallery = {
  id: string;
  label: string;
  title: string;
  openLabel: string;
  photos: { src: string; width: number; height: number; alt: string; credit: string }[];
};

export type TestimonialsProps = { id: string; eyebrow: string; title: string; reviews: Review[] };

export default function Testimonials({ id, eyebrow, title, reviews }: TestimonialsProps) {
  return (
    <section id={id} className="gwv3-tk" data-tk="">
      <div className="gwv3-tk__wrap">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="gwv3-tk__title">{title}</h2>
        <div className="gwv3-tk__stage">
          {reviews.map((r, k) => (
            <figure key={r.id} className={`gwv3-tk__slide${k === 0 ? " is-on" : ""}`} data-k={k} aria-hidden={k === 0 ? undefined : "true"}>
              <div className="gwv3-tk__photo">
                <img src={r.img} alt={r.alt} loading="lazy" style={{ objectPosition: r.pos }} />
              </div>
              <div className="gwv3-tk__body">
                <svg className="gwv3-tk__mark" viewBox="0 0 64 48" aria-hidden="true" focusable="false">
                  <path d="M0 48V29Q0 13 9 6T28 0v9q-8 1-12 6t-4 14h14v19H0Zm36 0V29q0-16 9-23t19-6v9q-8 1-12 6t-4 14h14v19H36Z" />
                </svg>
                <blockquote>
                  <p>“{r.quote}”</p>
                </blockquote>
                <figcaption className="gwv3-tk__who">
                  <img src={r.logo} alt={r.co} loading="lazy" style={r.logoBg ? { background: r.logoBg } : undefined} />
                  <span>
                    <b>{r.name}</b>
                    <br />
                    {r.role},{" "}
                    <a href={r.site} {...ext(true)}>
                      {r.co}
                    </a>
                  </span>
                </figcaption>
                <p className="gwv3-tk__links">
                  <button type="button" data-review-open={r.id} aria-haspopup="dialog">
                    Read the full review
                  </button>
                  {r.gallery && (
                    <button type="button" data-gallery-open={r.gallery.id} aria-haspopup="dialog">
                      {r.gallery.openLabel}
                    </button>
                  )}
                </p>
              </div>
            </figure>
          ))}
        </div>
        <div className="gwv3-tk__people" role="tablist" aria-label="Planner reviews">
          {reviews.map((r, k) => (
            <button key={r.id} type="button" role="tab" className={`gwv3-tk__person${k === 0 ? " is-on" : ""}`} data-k={k} aria-selected={k === 0}>
              <img src={r.img} alt="" style={{ objectPosition: r.pos }} />
              <span>
                <b>{r.name}</b>
                {r.co}
              </span>
              <i className="gwv3-tk__bar" aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>

      {reviews.map((r) => (
        <ReviewDialog key={r.id} review={r} />
      ))}
      {reviews.map((r) => r.gallery && <GalleryDialog key={r.gallery.id} gallery={r.gallery} />)}
    </section>
  );
}

export function ReviewDialog({ review: r }: { review: Review }) {
  return (
    <dialog className="gw-modal" id={r.id} aria-labelledby={`${r.id}-name`}>
      <div className="gw-modal__panel">
        <button type="button" className="gw-modal__close" data-review-close="" aria-label="Close">
          <Close />
        </button>
        <header className="gw-modal__head">
          <img className="gw-review__logo" loading="lazy" src={r.logo} alt={r.logoAlt ?? r.co} style={r.logoBg ? { background: r.logoBg } : undefined} />
          <span className="gw-modal__who">
            <strong id={`${r.id}-name`} className="gw-modal__name">
              {r.name}
            </strong>
            <br />
            {r.role},{" "}
            <a className="gw-review__site" href={r.site} {...ext(true)}>
              {r.co}
            </a>
          </span>
        </header>
        <div className="gw-modal__body">
          <p className="gw-modal__lede">“{r.full.lede}”</p>
          {r.full.paragraphs.map((t) => (
            <p key={t.slice(0, 40)} className="gw-modal__text">
              {t}
            </p>
          ))}
          {r.gallery && (
            <button type="button" className="gw-btn gw-btn--ghost gw-modal__cta" data-gallery-open={r.gallery.id} aria-haspopup="dialog">
              {r.gallery.openLabel}
            </button>
          )}
        </div>
      </div>
    </dialog>
  );
}

export function GalleryDialog({ gallery: g }: { gallery: Gallery }) {
  return (
    <dialog className="gw-lightbox" id={g.id} aria-label={g.label}>
      <button type="button" className="gw-lightbox__close" data-gallery-close="" aria-label="Close">
        <Close />
      </button>
      <p className="gw-lightbox__title">{g.title}</p>
      <div className="gw-lightbox__stage">
        {g.photos.map((p, k) => (
          <figure key={p.src} className={`gw-lightbox__slide${k === 0 ? " is-active" : ""}`} data-gallery-slide="">
            <img loading="lazy" src={p.src} width={p.width} height={p.height} alt={p.alt} />
            <figcaption className="gw-lightbox__credit">{p.credit}</figcaption>
          </figure>
        ))}
      </div>
      <button type="button" className="gw-lightbox__nav gw-lightbox__nav--prev" data-gallery-prev="" aria-label="Previous photo">
        <CaretLeft />
      </button>
      <button type="button" className="gw-lightbox__nav gw-lightbox__nav--next" data-gallery-next="" aria-label="Next photo">
        <CaretRight />
      </button>
      <p className="gw-lightbox__count" data-gallery-count="" aria-live="polite">
        1 / {g.photos.length}
      </p>
    </dialog>
  );
}
