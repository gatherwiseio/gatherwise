"use client";

import { useEffect } from "react";

/**
 * index_v3 sales section: the step nearest the middle of the screen is the
 * active one, which ticks the client record along (all styling keyed off
 * data-at). Worked out from the scroll position on every scroll rather than
 * with an observer, and the elements are looked up fresh each time, so it
 * keeps working if the page markup is re-rendered (back navigation, a content
 * refresh) and never skips a step on a fast scroll.
 */
export default function SalesStory() {
  useEffect(() => {
    let queued = false;
    const update = () => {
      queued = false;
      const root = document.querySelector<HTMLElement>("[data-sales-story]");
      if (!root) return;
      const steps = root.querySelectorAll<HTMLElement>(".gwv3-sales__step");
      const line = window.innerHeight * 0.5;
      let at = "0";
      // the last step whose top has passed the middle of the screen
      steps.forEach((s) => {
        if (s.getBoundingClientRect().top < line) at = s.dataset.k ?? at;
      });
      // scrolled on past the last step: fold its detail too, so the whole
      // record, tags included, fits on screen ("done")
      const last = steps[steps.length - 1];
      if (last && last.getBoundingClientRect().bottom < window.innerHeight * 0.42) at = "done";
      if (root.dataset.at !== at) root.dataset.at = at;
    };
    const queue = () => {
      if (queued) return;
      queued = true;
      window.setTimeout(update, 0);
    };
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    window.addEventListener("pageshow", queue);
    // markup swapped underneath us: re-check
    const mo = new MutationObserver(queue);
    mo.observe(document.body, { childList: true, subtree: true });
    update();
    return () => {
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      window.removeEventListener("pageshow", queue);
      mo.disconnect();
    };
  }, []);

  return null;
}
