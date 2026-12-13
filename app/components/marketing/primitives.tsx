// Small building blocks shared by the marketing sections.
import type { ReactNode } from "react";

export type Link = { label: string; href: string; external?: boolean };

/** target/rel for links that leave the site. */
export const ext = (external?: boolean) =>
  external ? { target: "_blank", rel: "noopener noreferrer" } : {};

export function A({ link, className, children, ...rest }: { link: Link; className?: string; children?: ReactNode } & Record<string, unknown>) {
  return (
    <a className={className} href={link.href} {...ext(link.external)} {...rest}>
      {children ?? link.label}
    </a>
  );
}

/** The small uppercase label above a section heading. */
export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="gwv3-one__eyebrow">{children}</p>;
}

/** Gold word with the hand-drawn double underline (the hero's "Effortless"). */
export function Highlight({ children }: { children: ReactNode }) {
  return (
    <span className="gwv3-hl">
      {children}
      <svg className="gwv3-hl__mark" viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d="M4 15 C 60 7, 118 6, 176 9 S 266 15, 296 8" />
        <path d="M28 20 C 90 15, 160 14, 226 17" />
      </svg>
    </span>
  );
}

export type Trial = { placeholder: string; label: string; href: string };

/**
 * Email field + "Start free trial" button. `primary` is the hero's copy (it
 * carries the ids HeroTrialEnhancer looks for); other copies are wired by
 * TrialForms through data-trial-form.
 */
export function TrialForm({ trial, primary, className = "" }: { trial: Trial; primary?: boolean; className?: string }) {
  return (
    <div className={`gwv3-hero__form${className ? ` ${className}` : ""}`} {...(primary ? {} : { "data-trial-form": "" })}>
      <input id={primary ? "hero-email" : undefined} type="email" placeholder={trial.placeholder} autoComplete="email" aria-label="Work email" />
      <a id={primary ? "hero-trial-btn" : undefined} href={trial.href}>
        {trial.label}
      </a>
    </div>
  );
}

/** "14-day free trial · No credit card required · <link>" under a trial form. */
export function TrialNote({ className, notes, link }: { className: string; notes: string[]; link: Link }) {
  return (
    <p className={className}>
      {notes.join(" · ")}
      <span className="gwv4-sep"> · </span>
      <A link={link} />
    </p>
  );
}
