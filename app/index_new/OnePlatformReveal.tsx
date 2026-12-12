"use client";

import { useEffect } from "react";
import { bindLive } from "../index_v2/bindLive";
import { watchActivation } from "../index_v2/scrollActivation";

/**
 * index_v3 "One platform" section:
 * the tabs animation starts as soon as a sliver of it scrolls into view
 * (index_v2 waits for half of it), rewinding when it has fully left.
 */
export default function OnePlatformReveal() {
  useEffect(
    () =>
      bindLive(
        () => document.querySelector<HTMLElement>("[data-one-platform] .gw-stack"),
        (stack) =>
          watchActivation(
            stack,
            (active, fresh) => {
              if (fresh) for (const a of stack.getAnimations({ subtree: true })) a.currentTime = 0;
              stack.classList.toggle("is-playing", active);
            },
            0.12,
          ),
      ),
    [],
  );

  return null;
}
