"use client";

import { useEffect } from "react";

/**
 * Keeps every footer copyright year current. Pages render the year they were
 * built in (`<span data-current-year>`), which is right for search engines and
 * visitors without JavaScript; this swaps in the visitor's current year, so a
 * page built in December still says the new year in January without a
 * redeploy. Mounted once in the root layout; renders nothing.
 */
export default function CurrentYear() {
  useEffect(() => {
    const year = String(new Date().getFullYear());
    for (const el of document.querySelectorAll("[data-current-year]")) {
      if (el.textContent !== year) el.textContent = year;
    }
  }, []);
  return null;
}
