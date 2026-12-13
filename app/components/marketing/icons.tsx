// Phosphor icons (MIT) used by the marketing sections, as small components so
// a section can say <CheckCircle /> instead of pasting SVG paths. All colour
// comes from currentColor, which the section's CSS sets from tokens.
import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;
const base = { viewBox: "0 0 256 256", "aria-hidden": true, focusable: "false" } as const;

const CHECK_CIRCLE =
  "M173.66,98.34a8,8,0,0,1,0,11.32l-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35A8,8,0,0,1,173.66,98.34ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z";
const TICK =
  "M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z";

/** Circle check (regular). `sized` adds the 20px size and fill the pricing lists use. */
export function CheckCircle({ sized, ...p }: P & { sized?: boolean }) {
  return sized ? (
    <svg className="gw-check" {...base} width="20" height="20" fill="currentColor" {...p}>
      <path d={CHECK_CIRCLE} />
    </svg>
  ) : (
    <svg {...base} {...p}>
      <path d={CHECK_CIRCLE} />
    </svg>
  );
}

/** Plain tick (bold). */
export function Tick(p: P) {
  return (
    <svg {...base} {...p}>
      <path d={TICK} />
    </svg>
  );
}

export function LinkSimple(p: P) {
  return (
    <svg {...base} {...p}>
      <path d="M165.66,90.34a8,8,0,0,1,0,11.32l-64,64a8,8,0,0,1-11.32-11.32l64-64A8,8,0,0,1,165.66,90.34ZM215.15,40.85a52,52,0,0,0-73.54,0L111.5,71A8,8,0,0,0,122.81,82.3l30.11-30.12a36,36,0,0,1,50.91,50.91L173.71,133.2A8,8,0,0,0,185,144.51l30.12-30.11A52,52,0,0,0,215.15,40.85ZM133.19,173.69l-30.11,30.12A36,36,0,0,1,52.17,152.9L82.29,122.8A8,8,0,0,0,71,111.49L40.85,141.6a52,52,0,0,0,73.54,73.55l30.12-30.12a8,8,0,0,0-11.32-11.31Z" />
    </svg>
  );
}

export function ArrowRight(p: P) {
  return (
    <svg {...base} {...p}>
      <path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z" />
    </svg>
  );
}

const sized18 = { width: "18", height: "18", fill: "currentColor" };

export function CaretLeft() {
  return (
    <svg {...base} {...sized18}>
      <path d="M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z" />
    </svg>
  );
}

export function CaretRight() {
  return (
    <svg {...base} {...sized18}>
      <path d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z" />
    </svg>
  );
}

export function Close() {
  return (
    <svg {...base} {...sized18}>
      <path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z" />
    </svg>
  );
}

export function Instagram() {
  return (
    <svg {...base} {...sized18}>
      <path d="M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160ZM176,24H80A56.06,56.06,0,0,0,24,80v96a56.06,56.06,0,0,0,56,56h96a56.06,56.06,0,0,0,56-56V80A56.06,56.06,0,0,0,176,24Zm40,152a40,40,0,0,1-40,40H80a40,40,0,0,1-40-40V80A40,40,0,0,1,80,40h96a40,40,0,0,1,40,40ZM192,76a12,12,0,1,1-12-12A12,12,0,0,1,192,76Z" />
    </svg>
  );
}

export function Facebook() {
  return (
    <svg {...base} {...sized18}>
      <path d="M128,24A104,104,0,0,0,112,231.37V152H88a8,8,0,0,1,0-16h24V112a40,40,0,0,1,40-40h16a8,8,0,0,1,0,16H152a24,24,0,0,0-24,24v24h32a8,8,0,0,1,0,16H128v79.37A104,104,0,0,0,128,24Z" />
    </svg>
  );
}

export function Info() {
  return (
    <svg {...base} width="14" height="14" fill="currentColor">
      <path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm16-40a8,8,0,0,1-8,8,16,16,0,0,1-16-16V128a8,8,0,0,1,0-16,16,16,0,0,1,16,16v40A8,8,0,0,1,144,176ZM112,84a12,12,0,1,1,12,12A12,12,0,0,1,112,84Z" />
    </svg>
  );
}

/** A two-tone Phosphor icon from the PH path map (feature cards, timeline wins). */
export function Ph({ paths }: { paths: string }) {
  return <svg {...base} dangerouslySetInnerHTML={{ __html: paths }} />;
}

/** Gold "yes" circle and grey "no" dash used in comparison tables. */
export function MarkYes() {
  return (
    <span className="gw-mark gw-mark--yes" aria-label="Yes">
      <svg {...base} width="14" height="14" fill="currentColor">
        <path d={TICK} />
      </svg>
    </span>
  );
}

export function MarkNo() {
  return (
    <span className="gw-mark gw-mark--no" aria-label="No">
      —
    </span>
  );
}
