"use client";

/**
 * The homepage's 2D-to-3D floor plan wipe (app/index_v2, .gw-layout-swap),
 * as a standalone figure for feature pages. Same images, same 6s loop and the
 * same activation gate: held on the 2D plan until it is on screen, rewound to
 * 2D each time it scrolls back into view, parked while off screen or in a
 * background tab, and the 3D view held still for reduced-motion visitors.
 */

import { useEffect, useRef } from "react";

import { watchActivation } from "../index_v2/scrollActivation";
import styles from "./LayoutSwap.module.css";

export default function LayoutSwap({ eager = false }: { eager?: boolean }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const img3dRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const box = boxRef.current;
    const img3d = img3dRef.current;
    if (!box) return;
    const playing = styles.playing;

    // The 3D shot starts translated out of view, which lazy loading treats
    // as invisible, so request it once the figure is near and only play once
    // it has decoded.
    let ready = !img3d || img3d.complete;
    let wantPlay = false;
    let disposed = false;
    const near = new IntersectionObserver(
      (entries) => {
        if (!img3d || !entries.some((e) => e.isIntersecting)) return;
        near.disconnect();
        img3d.loading = "eager";
        img3d
          .decode()
          .catch(() => {})
          .then(() => {
            ready = true;
            if (!disposed) box.classList.toggle(playing, wantPlay);
          });
      },
      { rootMargin: "800px 0px" },
    );
    near.observe(box);

    const unwatch = watchActivation(box, (active, fresh) => {
      if (fresh) {
        for (const a of box.getAnimations({ subtree: true })) a.currentTime = 0;
      }
      wantPlay = active;
      box.classList.toggle(playing, active && ready);
    });

    return () => {
      disposed = true;
      near.disconnect();
      unwatch();
    };
  }, []);

  return (
    <div ref={boxRef} className={styles.swap}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className={styles.img}
        src="/index_v2/layout-2d.webp"
        width={2000}
        height={1086}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        alt="A Gatherwise floor plan in 2D: an uploaded venue plan with ceremony rows, round and serpentine guest tables, dance floor, bars and a food truck."
      />
      <div className={styles.mask}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={img3dRef}
          className={`${styles.img} ${styles.img3d}`}
          src="/index_v2/layout-3d.webp"
          width={2000}
          height={1086}
          loading="lazy"
          decoding="async"
          alt="The same event layout switched to 3D view: the venue, ceremony seating, tables, dance floor and tents shown as a 3D model."
        />
      </div>
      <span className={styles.line} aria-hidden="true" />
    </div>
  );
}
