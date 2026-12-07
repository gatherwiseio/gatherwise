"use client";

/**
 * Plays the seating section's 2D-to-3D floor plan loop (index_v2.css,
 * .gw-layout-swap), which the stylesheet holds paused on the 2D frame until
 * this adds .is-playing.
 *
 * Same gate as the other motion pieces (watchActivation): it starts once half
 * the figure is on screen, parks while it is off screen or the tab is hidden,
 * and each time it scrolls back into view it rewinds to the 2D plan so the
 * switch to 3D is seen from the start.
 *
 * Renders nothing. The markup is server-rendered inside PAGE_HTML.
 */

import { useEffect } from "react";

import { watchActivation } from "./scrollActivation";

export default function LayoutSwapTrigger() {
  useEffect(() => {
    const box = document.querySelector<HTMLElement>("[data-layout-swap]");
    if (!box) return;
    const img3d = box.querySelector<HTMLImageElement>(".gw-layout-swap__3d");

    // The 3D shot starts fully off to the side, which browsers treat as not
    // visible, so loading="lazy" alone would never fetch it. Ask for it once
    // the figure is within 800px, and don't play the wipe until it has decoded.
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
            if (!disposed) box.classList.toggle("is-playing", wantPlay);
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
      box.classList.toggle("is-playing", active && ready);
    });

    return () => {
      disposed = true;
      near.disconnect();
      unwatch();
    };
  }, []);

  return null;
}
