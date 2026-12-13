"use client";
import { useEffect, useRef } from "react";

// SimpleHeader's scroll state.
// - data-scrolled: set once the page has scrolled at all, so the header's
//   bottom rule only shows after the user starts scrolling (past 8px, so a
//   stray pixel of scroll anchoring at the top does not count).
// - data-ground (with SimpleHeader's `ground`): kept while the hero
//   ([data-hero-ground]) is still under the header and dropped once it has
//   scrolled past, so the header goes from the hero's colour to the usual
//   white. The server renders data-ground set, so there is no flash.
export function HeaderGround() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const header = ref.current?.closest("header");
    if (!header) return;
    const ground = header.dataset.ground;
    const check = () => {
      if (window.scrollY > 8) header.dataset.scrolled = "";
      else delete header.dataset.scrolled;
      if (!ground) return;
      const hero = document.querySelector<HTMLElement>("[data-hero-ground]");
      const over = !!hero && hero.getBoundingClientRect().bottom > header.offsetHeight;
      if (over) header.dataset.ground = ground;
      else delete header.dataset.ground;
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, []);
  return <span ref={ref} hidden />;
}
