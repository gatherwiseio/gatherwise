"use client";

import { useEffect } from "react";

/**
 * Hero animation: a to-scale floor plan that tilts and stands up into a 3D
 * room. Renders nothing itself.
 *
 * page.tsx ships a poster image of the flat plan (the LCP element, with the
 * alt text) inside #gw-hero-floorplan. Once the browser is idle this fetches
 * the room markup (~11 KB gzipped, pure CSS 3D, about 1,200 divs), lays it
 * over the poster at the identical first frame, hides the poster and starts
 * the loop. If the fetch fails, the poster simply stays.
 *
 * Every element's height is driven by one custom property, --p (0 = flat
 * plan, 1 = finished room), via the rules under .gw-fp__root in
 * index_v2.css; this file only advances --p and the camera.
 *
 * The loop pauses while the hero is off screen or the tab is hidden (and
 * starts over from the flat plan when scrolled back into view), and
 * visitors who ask for reduced motion get the finished room, still.
 */

const SRC = "/index_v2/floorplan/room.html";
const STAGE_W = 890;

// loop, in seconds: hold the plan, rise, hold the room, fold back
const HOLD0 = 1.1;
const RISE = 2.8;
const HOLD1 = 3;
const BACK = 1.4;
const TOTAL = HOLD0 + RISE + HOLD1 + BACK;

const clamp = (v: number) => Math.max(0, Math.min(1, v));
const ease = (v: number) => v * v * (3 - 2 * v);

function progressAt(t: number) {
  if (t < HOLD0) return 0;
  t -= HOLD0;
  if (t < RISE) return t / RISE;
  t -= RISE;
  if (t < HOLD1) return 1;
  t -= HOLD1;
  return 1 - ease(clamp(t / BACK));
}

export default function HeroFloorPlan() {
  useEffect(() => {
    const host = document.getElementById("gw-hero-floorplan");
    if (!host) return;

    const ctrl = new AbortController();
    let cleanup = () => {};

    const start = async () => {
      let html: string;
      try {
        const res = await fetch(SRC, { signal: ctrl.signal });
        if (!res.ok) return;
        html = await res.text();
      } catch {
        return;
      }
      if (ctrl.signal.aborted) return;

      const stage = document.createElement("div");
      stage.className = "gw-fp__stage";
      stage.setAttribute("aria-hidden", "true");
      stage.innerHTML = html;
      const scaler = stage.firstElementChild as HTMLElement | null;
      const root = stage.querySelector<HTMLElement>(".gw-fp__root");
      if (!scaler || !root) return;
      const fades = Array.from(stage.querySelectorAll<HTMLElement>(".gw-fp__fade"));

      const fit = () => {
        scaler.style.transform = `scale(${host.clientWidth / STAGE_W})`;
      };
      const ro = new ResizeObserver(fit);
      ro.observe(host);
      fit();

      const render = (p: number) => {
        const c = ease(clamp(p / 0.55)); // camera
        const s = 0.9 + 0.13 * c;
        root.style.setProperty("--p", p.toFixed(4));
        root.style.transform =
          `translateY(${(-12 * (1 - c)).toFixed(2)}px) scale3d(${s},${s},${s}) ` +
          `rotateX(${(55 * c).toFixed(3)}deg) rotateZ(${(-45 * c).toFixed(3)}deg)`;
        const o = (1 - ease(clamp(p / 0.2))).toFixed(3);
        for (const f of fades) f.style.opacity = o;
      };

      host.appendChild(stage);
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      render(reduce ? 1 : 0);
      // swap only after the live stage has painted, so there is no flash
      requestAnimationFrame(() =>
        requestAnimationFrame(() => host.classList.add("is-live")),
      );

      let raf = 0;
      let clock = 0;
      let visible = true;
      const io = new IntersectionObserver(([e]) => {
        // scrolled back up to it: start again from the flat plan
        if (e.isIntersecting && !visible && !reduce) {
          clock = 0;
          render(0);
        }
        visible = e.isIntersecting;
      });
      io.observe(host);

      let last: number | null = null;
      const frame = (now: number) => {
        if (last !== null && visible && !document.hidden) {
          // cap the step so a long pause doesn't jump the loop
          clock = (clock + Math.min(0.1, (now - last) / 1000)) % TOTAL;
          render(progressAt(clock));
        }
        last = now;
        raf = requestAnimationFrame(frame);
      };
      if (!reduce) raf = requestAnimationFrame(frame);

      cleanup = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        io.disconnect();
        host.classList.remove("is-live");
        stage.remove();
      };
    };

    // let the poster, text and fonts paint first
    // (Safari before 18 has no requestIdleCallback)
    const hasIdle = "requestIdleCallback" in window;
    const id = hasIdle
      ? window.requestIdleCallback(() => void start(), { timeout: 1500 })
      : window.setTimeout(() => void start(), 300);

    return () => {
      ctrl.abort();
      if (hasIdle) window.cancelIdleCallback(id);
      else window.clearTimeout(id);
      cleanup();
    };
  }, []);

  return null;
}
