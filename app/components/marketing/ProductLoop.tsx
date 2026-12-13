import s from "./ProductLoop.module.css";

// The homepage product animation (public/index_v2/hero-loop/hero.html) in a
// framed window, sized to the app's 1512 × 860 screen. `bleed`: the right edge
// is left open, for a hero where it runs off the page.
export function ProductLoop({ src, title, bleed = false }: { src: string; title: string; bleed?: boolean }) {
  return (
    <div className={bleed ? `${s.shot} ${s.bleed}` : s.shot} data-bleed={bleed ? "" : undefined}>
      <iframe src={src} title={title} loading="eager" scrolling="no" tabIndex={-1} className={s.frame} />
    </div>
  );
}
