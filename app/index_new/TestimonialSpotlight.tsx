"use client";

import { useEffect } from "react";

const HOLD = 12000; // ms each review stays up

/**
 * index_v3 testimonials: one review at a time. Moves to the next planner every
 * 12s while the section is on screen; clicking a planner jumps to them and
 * restarts the wait. While a review or the wedding gallery is open the wait
 * (and its progress line) is paused, and picks up where it left off on close.
 */
export default function TestimonialSpotlight() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>("[data-tk]");
    if (!root) return;
    const people = [...root.querySelectorAll<HTMLButtonElement>(".gwv3-tk__person")];
    const slides = [...root.querySelectorAll<HTMLElement>(".gwv3-tk__slide")];
    const dialogs = [...document.querySelectorAll<HTMLDialogElement>("dialog")];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let at = 0;
    let timer = 0;
    let visible = false;
    let left = HOLD; // time remaining on the current review
    let since = 0; // when the current run of the clock started

    const restartBar = () => {
      const bar = people[at].querySelector<HTMLElement>(".gwv3-tk__bar");
      if (!bar) return;
      bar.style.animation = "none";
      void bar.offsetWidth;
      bar.style.animation = "";
    };
    const go = (k: number) => {
      at = (k + people.length) % people.length;
      people.forEach((p, i) => {
        p.classList.toggle("is-on", i === at);
        p.setAttribute("aria-selected", String(i === at));
      });
      slides.forEach((s, i) => {
        s.classList.toggle("is-on", i === at);
        if (i === at) s.removeAttribute("aria-hidden");
        else s.setAttribute("aria-hidden", "true");
      });
      left = HOLD;
      restartBar();
    };
    const paused = () => dialogs.some((d) => d.open);
    const stop = () => {
      if (timer) {
        window.clearTimeout(timer);
        timer = 0;
        left = Math.max(0, left - (performance.now() - since));
      }
    };
    const run = () => {
      stop();
      const auto = visible && !reduce;
      root.classList.toggle("is-auto", auto);
      root.classList.toggle("is-paused", auto && paused());
      if (!auto || paused()) return;
      since = performance.now();
      timer = window.setTimeout(() => {
        timer = 0;
        go(at + 1);
        run();
      }, left);
    };

    const onClick = (e: Event) => {
      stop();
      go(people.indexOf(e.currentTarget as HTMLButtonElement));
      run();
    };
    people.forEach((p) => p.addEventListener("click", onClick));
    const io = new IntersectionObserver(
      ([e]) => {
        const was = visible;
        visible = e.isIntersecting;
        if (visible && !was) {
          left = HOLD;
          restartBar();
        }
        run();
      },
      { threshold: 0.3 },
    );
    io.observe(root);
    // a dialog opening or closing pauses / resumes the clock
    const mo = new MutationObserver(run);
    dialogs.forEach((d) => mo.observe(d, { attributes: true, attributeFilter: ["open"] }));

    return () => {
      io.disconnect();
      mo.disconnect();
      stop();
      people.forEach((p) => p.removeEventListener("click", onClick));
    };
  }, []);

  return null;
}
