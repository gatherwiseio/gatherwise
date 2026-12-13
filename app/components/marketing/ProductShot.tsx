import s from "./ProductShot.module.css";

// A still product screenshot in the same frame as ProductLoop, for a /features
// page whose screen the homepage animation does not cover. Tall shots are
// held to a sensible height and centred on the frame's sunken ground.
export function ProductShot({ src, alt, width, height }: { src: string; alt: string; width: number; height: number }) {
  return (
    <div className={s.shot}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} width={width} height={height} loading="eager" className={s.img} />
    </div>
  );
}
