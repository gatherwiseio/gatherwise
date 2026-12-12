"use client";

import { useEffect } from "react";

/**
 * The page HTML is rendered at build time, so the footer's year would freeze at
 * the build date. This sets every [data-current-year] to the visitor's current
 * year on load, so the copyright rolls over to 2027 without a redeploy.
 */
export default function CurrentYear() {
  useEffect(() => {
    const year = String(new Date().getFullYear());
    document.querySelectorAll<HTMLElement>("[data-current-year]").forEach((el) => {
      if (el.textContent !== year) el.textContent = year;
    });
  }, []);
  return null;
}
