"use client";

import { useEffect, useState } from "react";

type Theme = "light" | "dark";
type Layout = "centered" | "split";

/**
 * Review panel for the hero, shown only with ?settings=yes in the URL.
 * It sets data-theme and data-hero on the page wrapper (.gwv4); the CSS in
 * index_new.css draws the four combinations. ?theme=dark and ?hero=split can
 * also be put in the URL directly to share one combination. Without any of
 * these parameters the page is the default: light, centred.
 */
export default function HeroSettings() {
  const [show, setShow] = useState(false);
  const [theme, setTheme] = useState<Theme>("light");
  const [layout, setLayout] = useState<Layout>("centered");

  // read the URL once on load
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    setShow(q.get("settings") === "yes");
    if (q.get("theme") === "dark") setTheme("dark");
    if (q.get("hero") === "split") setLayout("split");
  }, []);

  // apply to the page, and keep the URL in step so a reload or a shared link
  // shows the same combination
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".gwv4");
    if (!root) return;
    root.setAttribute("data-theme", theme);
    root.setAttribute("data-hero", layout);
    // the header picks its tone on scroll/resize; nudge it now
    window.dispatchEvent(new Event("resize"));
    if (!show) return;
    const url = new URL(window.location.href);
    url.searchParams.set("theme", theme);
    url.searchParams.set("hero", layout);
    window.history.replaceState(null, "", url);
  }, [theme, layout, show]);

  // "Features" in the header: centred hero → bring the screen tabs and the
  // product under the header; split hero → back to the top of the hero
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
      const split =
        document.querySelector(".gwv4")?.getAttribute("data-hero") === "split" &&
        window.innerWidth >= 1100;
      const top = split
        ? 0
        : tabs.getBoundingClientRect().top + window.scrollY - (header?.offsetHeight ?? 64) - 16;
      window.scrollTo({ top: Math.max(0, top), behavior: smooth ? "smooth" : "auto" });
      history.replaceState(null, "", window.location.pathname + window.location.search);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  if (!show) return null;

  return (
    <div className="gwv4-settings" role="group" aria-label="Hero settings">
      <div className="gwv4-settings__row">
        <span className="gwv4-settings__label">Theme</span>
        <div className="gwv4-settings__seg">
          {(["light", "dark"] as const).map((t) => (
            <button key={t} type="button" aria-pressed={theme === t} onClick={() => setTheme(t)}>
              {t === "light" ? "Light" : "Dark"}
            </button>
          ))}
        </div>
      </div>
      <div className="gwv4-settings__row">
        <span className="gwv4-settings__label">Hero</span>
        <div className="gwv4-settings__seg">
          {(["centered", "split"] as const).map((l) => (
            <button key={l} type="button" aria-pressed={layout === l} onClick={() => setLayout(l)}>
              {l === "centered" ? "Centered" : "Split"}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
