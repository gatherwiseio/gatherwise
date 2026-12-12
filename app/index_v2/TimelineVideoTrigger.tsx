"use client";

/**
 * Drives the timeline section's Vimeo video (an iframe in background mode:
 * muted, looping, no controls), server-rendered inside PAGE_HTML with its URL
 * in data-src.
 *
 *  - Loads it only when the section is within 600px of the viewport, so a
 *    visitor who never scrolls that far never downloads the player.
 *  - Plays it from the start each time the top third of it scrolls into view,
 *    and pauses it off screen or while the tab is hidden (watchActivation,
 *    shared with the other motion pieces — see scrollActivation.ts).
 *  - Under prefers-reduced-motion it loads but stays paused.
 *
 * Talks to the player with Vimeo's postMessage API directly, so player.js
 * isn't needed. Renders nothing.
 */

import { useEffect } from "react";

import { bindLive } from "./bindLive";
import { watchActivation } from "./scrollActivation";

const ORIGIN = "https://player.vimeo.com";
// how much of the video has to be showing, measured down from its top edge
const REVEAL = 1 / 3;

export default function TimelineVideoTrigger() {
  useEffect(
    () =>
      // re-attach if the page swaps in a fresh copy of the markup
      bindLive(
        () => document.querySelector<HTMLIFrameElement>("iframe[data-vimeo-timeline]"),
        (frame) => {
    const box = frame.closest<HTMLElement>(".gw-timeline-vimeo");
    if (!box) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let ready = false;
    let active = false;
    let restart = false;

    const send = (method: string, value?: unknown) =>
      frame.contentWindow?.postMessage(
        JSON.stringify(value === undefined ? { method } : { method, value }),
        ORIGIN,
      );

    const apply = () => {
      if (!ready) return;
      if (active && !reduce) {
        if (restart) {
          send("setCurrentTime", 0);
          restart = false;
        }
        send("play");
      } else {
        send("pause");
      }
    };

    const onMessage = (e: MessageEvent) => {
      if (e.origin !== ORIGIN || e.source !== frame.contentWindow) return;
      let data: { event?: string };
      try {
        data = typeof e.data === "string" ? JSON.parse(e.data) : e.data;
      } catch {
        return;
      }
      if (data.event === "ready") {
        ready = true;
        apply();
      }
    };
    window.addEventListener("message", onMessage);

    // load the player once the section is close
    const near = new IntersectionObserver(
      (entries) => {
        if (!entries.some((en) => en.isIntersecting)) return;
        near.disconnect();
        if (frame.dataset.src) frame.src = frame.dataset.src;
      },
      { rootMargin: "600px 0px" },
    );
    near.observe(box);

    const unwatch = watchActivation(
      box,
      (isActive, fresh) => {
        active = isActive;
        if (fresh) restart = true;
        apply();
      },
      REVEAL,
    );

    return () => {
      window.removeEventListener("message", onMessage);
      near.disconnect();
      unwatch();
    };
        },
      ),
    [],
  );

  return null;
}
