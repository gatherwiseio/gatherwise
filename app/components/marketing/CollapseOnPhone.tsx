"use client";
import { useEffect, useRef } from "react";

// For the <details> in the surrounding <section> (an FAQ). The server renders
// them open, so wide screens (and no-JS) read every answer. Wide screens keep
// them open: the questions are not toggles there. Below `query` they close
// once after load, so a phone gets a compact list of questions to tap open.
export function CollapseOnPhone({ query = "(max-width: 900px)" }: { query?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const section = ref.current?.closest("section");
    if (!section) return;
    const mq = window.matchMedia(query);
    if (mq.matches) section.querySelectorAll("details[open]").forEach((d) => d.removeAttribute("open"));
    // wide: a click (or Enter/Space) on a question does not fold its answer away
    const hold = (e: Event) => {
      if (!mq.matches && (e.target as Element | null)?.closest?.("summary")) e.preventDefault();
    };
    // grown past the breakpoint: open everything again
    const grow = () => {
      if (!mq.matches) section.querySelectorAll("details:not([open])").forEach((d) => d.setAttribute("open", ""));
    };
    section.addEventListener("click", hold);
    mq.addEventListener("change", grow);
    return () => {
      section.removeEventListener("click", hold);
      mq.removeEventListener("change", grow);
    };
  }, [query]);
  return <span ref={ref} hidden />;
}
