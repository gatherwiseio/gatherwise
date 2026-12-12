"use client";

import { useEffect } from "react";

// Keep in sync with SIGNUP in page.tsx.
const SIGNUP = "https://app.gatherwise.io/login?m=signup";

/**
 * Wires every extra trial form ([data-trial-form]: an email input plus a
 * "Start free trial" link) the same way the hero's form works: the typed email
 * rides along to signup as `email=`. Enter in the field follows the link.
 */
export default function TrialForms() {
  useEffect(() => {
    const cleanups: Array<() => void> = [];
    document.querySelectorAll<HTMLElement>("[data-trial-form]").forEach((form) => {
      const input = form.querySelector<HTMLInputElement>("input[type=email]");
      const btn = form.querySelector<HTMLAnchorElement>("a");
      if (!input || !btn) return;
      const sync = () => {
        const email = input.value.trim();
        btn.href = email ? `${SIGNUP}&email=${encodeURIComponent(email)}` : SIGNUP;
      };
      const onKey = (e: KeyboardEvent) => {
        if (e.key === "Enter") {
          sync();
          btn.click();
        }
      };
      input.addEventListener("input", sync);
      input.addEventListener("keydown", onKey);
      btn.addEventListener("click", sync);
      sync();
      cleanups.push(() => {
        input.removeEventListener("input", sync);
        input.removeEventListener("keydown", onKey);
        btn.removeEventListener("click", sync);
      });
    });
    return () => cleanups.forEach((fn) => fn());
  }, []);
  return null;
}
