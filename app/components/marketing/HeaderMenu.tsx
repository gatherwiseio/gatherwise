"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import type { Link as L } from "./primitives";
import s from "./SimpleHeader.module.css";

// The phone menu for SimpleHeader: a <details> burger (as on the homepage)
// whose panel drops under the header. Closes on a link tap, Escape or a tap
// outside, so in-page links (#comparison) don't leave it hanging open.
export function HeaderMenu({ links, action }: { links: L[]; action: L }) {
  const ref = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    const close = () => d.removeAttribute("open");
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && d.open) {
        close();
        d.querySelector("summary")?.focus();
      }
    };
    const onDown = (e: PointerEvent) => {
      if (d.open && !d.contains(e.target as Node)) close();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, []);
  const close = () => ref.current?.removeAttribute("open");
  return (
    <details ref={ref} className={s.menu}>
      <summary aria-label="Menu" className={s.burger}>
        <span aria-hidden="true" />
        <span aria-hidden="true" />
        <span aria-hidden="true" />
      </summary>
      <nav aria-label="Primary mobile" className={s.panel}>
        {links.map((l) => (
          <Link key={l.href} href={l.href} className={s.panelLink} onClick={close}>
            {l.label}
          </Link>
        ))}
        <a href={action.href} className={`${s.action} ${s.panelAction}`} onClick={close}>
          {action.label}
        </a>
      </nav>
    </details>
  );
}
