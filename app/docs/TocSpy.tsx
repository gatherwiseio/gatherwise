"use client";

import { useEffect } from "react";

// Highlights the "On this page" link for the section currently in view.
// Works on the server-rendered TOC links ([data-toc] a[href^="#"]), so the
// rail stays plain HTML and this only toggles a class while scrolling.
export default function TocSpy({ activeClass }: { activeClass: string }) {
  useEffect(() => {
    const links = [...document.querySelectorAll<HTMLAnchorElement>('[data-toc] a[href^="#"]')];
    const ids = [...new Set(links.map((a) => decodeURIComponent(a.hash.slice(1))))];
    const targets = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el);
    if (!targets.length) return;

    let frame = 0;
    // A clicked link stays highlighted (even when its section is too near the
    // bottom of the page to reach the top) until the reader scrolls by hand.
    let pinned: string | null = null;
    const onClick = (e: Event) => {
      const a = (e.target as Element).closest?.<HTMLAnchorElement>('[data-toc] a[href^="#"]');
      if (a) {
        pinned = decodeURIComponent(a.hash.slice(1));
        update();
      }
    };
    const unpin = () => {
      pinned = null;
    };
    const update = () => {
      frame = 0;
      const line = 140;
      let current = targets[0].id;
      for (const t of targets) {
        if (t.getBoundingClientRect().top - line <= 0) current = t.id;
        else break;
      }
      // At the very bottom, the last section wins even if it is short.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = targets[targets.length - 1].id;
      }
      if (pinned && targets.some((t) => t.id === pinned)) current = pinned;
      for (const a of links) {
        const on = decodeURIComponent(a.hash.slice(1)) === current;
        a.classList.toggle(activeClass, on);
        if (on) a.setAttribute("aria-current", "location");
        else a.removeAttribute("aria-current");
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    document.addEventListener("click", onClick);
    for (const ev of ["wheel", "touchstart", "keydown"]) window.addEventListener(ev, unpin, { passive: true });
    return () => {
      document.removeEventListener("click", onClick);
      for (const ev of ["wheel", "touchstart", "keydown"]) window.removeEventListener(ev, unpin);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [activeClass]);

  return null;
}
