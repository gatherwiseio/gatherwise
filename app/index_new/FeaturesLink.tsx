"use client";

import { useEffect } from "react";

/**
 * "Features" in the header. On the split hero (1100px and up) the product
 * already sits beside the headline, so the link goes back to the top of the
 * hero; on narrower screens, where the hero stacks, it brings the screen
 * tabs and the product up under the header.
 */
export default function FeaturesLink() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[data-features-link]");
      if (!a) return;
      const tabs = document.getElementById("product");
      const header = document.querySelector<HTMLElement>("header[data-nav]");
      if (!tabs) return;
      e.preventDefault();
      a.closest("details")?.removeAttribute("open");
      const smooth = window.matchMedia("(prefers-reduced-motion: no-preference)").matches;
      const top =
        window.innerWidth >= 1100
          ? 0
          : tabs.getBoundingClientRect().top + window.scrollY - (header?.offsetHeight ?? 64) - 16;
      window.scrollTo({ top: Math.max(0, top), behavior: smooth ? "smooth" : "auto" });
      history.replaceState(null, "", window.location.pathname + window.location.search);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
