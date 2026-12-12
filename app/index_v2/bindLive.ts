/**
 * Keep a page script attached to the element it drives.
 *
 * These pages render their markup as one HTML string, and that markup can be
 * swapped for a fresh copy after the script has started (back/forward
 * navigation, a re-render, a dev reload). A script holding the element it found
 * at start-up then drives a detached copy: the visible animation never starts,
 * or stops part-way. bindLive finds the element again whenever the DOM changes
 * or the page is shown, tears the old setup down and runs `setup` on the new
 * element.
 */
export function bindLive<T extends Element>(
  find: () => T | null,
  setup: (el: T) => void | (() => void),
): () => void {
  let cur: T | null = null;
  let undo: void | (() => void);
  let raf = 0;

  const check = () => {
    raf = 0;
    const el = find();
    if (el === cur) return;
    if (undo) undo();
    undo = undefined;
    cur = el;
    if (el) undo = setup(el);
  };
  const schedule = () => {
    if (!raf) raf = requestAnimationFrame(check);
  };

  check();
  const mo = new MutationObserver(schedule);
  mo.observe(document.body, { childList: true, subtree: true });
  window.addEventListener("pageshow", check);

  return () => {
    if (raf) cancelAnimationFrame(raf);
    mo.disconnect();
    window.removeEventListener("pageshow", check);
    if (undo) undo();
  };
}
