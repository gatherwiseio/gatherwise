import type { ReactNode } from "react";
import s from "./Section.module.css";

// A page section on the design system: one of the three grounds (white, linen,
// dark band), a content width, and an optional heading block (label, h2, lede).
// Secondary pages build from this so every section shares one rhythm.
export function Section({
  id,
  tone = "white",
  width = "wide",
  align = "start",
  eyebrow,
  title,
  lede,
  children,
}: {
  id?: string;
  tone?: "white" | "linen" | "dark";
  width?: "wide" | "narrow";
  /** "center" sets the content as one narrower centred column; text stays left-aligned. */
  align?: "start" | "center";
  eyebrow?: string;
  title?: ReactNode;
  lede?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section id={id} className={`${s.section} ${s[tone]}`}>
      <div className={`${s.inner} ${s[width]}${align === "center" ? ` ${s.center}` : ""}`}>
        {(eyebrow || title || lede) && (
          <div className={s.head}>
            {eyebrow && <p className={s.eyebrow}>{eyebrow}</p>}
            {title && <h2 className={s.title}>{title}</h2>}
            {lede && <p className={s.lede}>{lede}</p>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
