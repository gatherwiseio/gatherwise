"use client";

import { useEffect } from "react";
import { bindLive } from "../index_v2/bindLive";

/**
 * Screen switcher for the v3 hero. The product loop (an iframe of
 * /index_v2/hero-loop/hero.html?tabs=off) reports each screen change with
 * postMessage {gw:"step"}; this draws the tab buttons from that list, slides
 * the highlight to the active one, and sends {gw:"go"} on click. The loop
 * keeps playing under the pointer here (no hover pause).
 *
 * It also sets the header tone for this page: dark (class is-dark) while the
 * dark hero is under the sticky header, the usual light header after that.
 */
export default function HeroLoopTabs() {
  useEffect(() => {
    const tone = () => {
      const header = document.querySelector<HTMLElement>("header[data-nav]");
      const hero = document.querySelector<HTMLElement>(".gwv3-hero");
      if (!header || !hero) return;
      // The header goes dark only over the dark hero (the ?settings=yes
      // "Dark" option); the light hero keeps the light header.
      const isDarkHero = document.querySelector(".gwv4")?.getAttribute("data-theme") === "dark";
      const dark = isDarkHero && hero.getBoundingClientRect().bottom > header.offsetHeight;
      if (header.classList.contains("is-dark") !== dark) header.classList.toggle("is-dark", dark);
    };
    window.addEventListener("scroll", tone, { passive: true });
    window.addEventListener("pageshow", tone);
    window.addEventListener("load", tone);
    window.addEventListener("resize", tone);
    const mo = new MutationObserver(() => window.setTimeout(tone, 0));
    mo.observe(document.body, { childList: true, subtree: true });
    const settle = [0, 120, 400, 1000].map((ms) => window.setTimeout(tone, ms));
    tone();

    // The step tabs talk to the loop iframe. If the page swaps in a fresh copy
    // of the markup, re-attach to the new iframe and tab row.
    const unbind = bindLive(
      () => document.getElementById("hero-loop") as HTMLIFrameElement | null,
      (frame) => {
        const host = document.querySelector<HTMLElement>("[data-loop-tabs]");
        if (!host) return;
    const ind = host.querySelector<HTMLElement>(".gwv3-tabs__ind");
    const post = (msg: object) => frame.contentWindow?.postMessage(msg, window.location.origin);

    let buttons: HTMLButtonElement[] = [];
    let active: HTMLButtonElement | null = null;

    const place = () => {
      if (!ind || !active) return;
      ind.style.width = `${active.offsetWidth}px`;
      ind.style.transform = `translateX(${active.offsetLeft}px)`;
      if (host.scrollWidth > host.clientWidth) {
        const l = active.offsetLeft;
        const r = l + active.offsetWidth;
        if (l < host.scrollLeft) host.scrollLeft = l - 8;
        else if (r > host.scrollLeft + host.clientWidth) host.scrollLeft = r - host.clientWidth + 8;
      }
    };

    const onMessage = (e: MessageEvent) => {
      if (e.source !== frame.contentWindow || e.origin !== window.location.origin) return;
      const m = e.data as { gw?: string; i?: number; order?: number[]; names?: string[] };
      if (m?.gw !== "step" || !m.order || !m.names || typeof m.i !== "number") return;
      if (!buttons.length) {
        buttons = m.order.map((idx, k) => {
          const b = document.createElement("button");
          b.type = "button";
          b.setAttribute("role", "tab");
          b.dataset.i = String(idx);
          b.textContent = m.names![k];
          b.addEventListener("click", () => post({ gw: "go", i: idx }));
          host.append(b);
          return b;
        });
        if (ind) {
          ind.style.transition = "none";
          requestAnimationFrame(() => requestAnimationFrame(() => (ind.style.transition = "")));
        }
      }
      for (const b of buttons) {
        const on = Number(b.dataset.i) === m.i;
        b.classList.toggle("is-on", on);
        b.setAttribute("aria-selected", String(on));
        if (on) active = b;
      }
      place();
    };

    // Look the header and hero up on every check rather than once: when the
    // page markup is re-rendered (back/forward navigation, a refresh of the
    // page content) they are new elements, and a stale reference would leave
    // the new header stuck on its server default (dark).
        window.addEventListener("message", onMessage);
        window.addEventListener("resize", place);
        // The loop may have reported its first screen before this listener existed.
        post({ gw: "hello" });
        document.fonts?.ready.then(place);
        return () => {
          window.removeEventListener("message", onMessage);
          window.removeEventListener("resize", place);
        };
      },
    );

    return () => {
      unbind();
      window.removeEventListener("scroll", tone);
      window.removeEventListener("resize", tone);
      window.removeEventListener("pageshow", tone);
      window.removeEventListener("load", tone);
      settle.forEach((t) => window.clearTimeout(t));
      mo.disconnect();
    };
  }, []);

  return null;
}
