/**
 * Shared scroll/visibility gate for the index_v2 motion pieces.
 *
 * Every animation on the page wants the same things: stay parked until the
 * viewer has actually reached it, so the sequence is caught from its opening
 * beat rather than somewhere in the middle; start over from that opening beat
 * every time the viewer scrolls away and comes back; and cost nothing while it
 * is off screen or the tab is in the background.
 *
 * The geometry is read live from getBoundingClientRect() on scroll, resize,
 * visibilitychange and pageshow (a bfcache restore replays no effects and may
 * fire no visibilitychange), with an IntersectionObserver as an extra nudge for
 * movement no scroll event reports, like images above the fold settling.
 * Trusting an observer entry alone has a hole: its callback fires only when a
 * threshold is crossed, so a viewer who stops scrolling between thresholds
 * leaves the piece evaluated once, stale, for the rest of the visit.
 *
 * The scroll listener stays attached for the life of the page (passive, and
 * coalesced to one rAF), because arming is no longer one-way: once the element
 * is fully off screen it disarms, so the next visit waits for the same reveal
 * line again and starts fresh. Leaving and coming back resumes nothing.
 *
 * `onChange(active, fresh)` is called only when `active` flips. `fresh` is true
 * on the first activation after arming (play from the start) and false when it
 * is only coming back from a hidden tab (carry on where it was).
 */

export function watchActivation(
  el: Element,
  onChange: (active: boolean, fresh: boolean) => void,
  // how far down the element the viewport's bottom edge has to reach before it
  // counts as reached. Rect maths rather than an intersectionRatio threshold,
  // which an element taller than the viewport could never hit.
  reveal = 0.5,
): () => void {
  let armed = false;
  let fresh = false;
  let active: boolean | null = null;
  let raf = 0;

  function emit() {
    const r = el.getBoundingClientRect();
    const onScreen =
      r.height > 0 && r.width > 0 && r.bottom > 0 && r.top < window.innerHeight;

    if (!onScreen) {
      // fully gone: the next visit has to reach the reveal line again
      armed = false;
    } else if (!armed && r.top + r.height * reveal <= window.innerHeight) {
      armed = true;
      fresh = true;
    }

    const next = armed && onScreen && !document.hidden;
    if (next === active) return;
    active = next;
    onChange(next, next && fresh);
    if (next) fresh = false;
  }

  function schedule() {
    if (raf) return;
    raf = requestAnimationFrame(() => {
      raf = 0;
      emit();
    });
  }

  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  // after a back/forward visit the browser restores the scroll position a
  // little after pageshow, sometimes without a scroll event: look again
  let later: number[] = [];
  const onShow = () => {
    emit();
    later.forEach((t) => window.clearTimeout(t));
    later = [150, 500, 1200].map((ms) => window.setTimeout(emit, ms));
  };
  window.addEventListener("pageshow", onShow);
  window.addEventListener("load", onShow);
  document.addEventListener("visibilitychange", emit);

  const io = new IntersectionObserver(schedule, {
    threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
  });
  io.observe(el);

  onShow();

  return () => {
    if (raf) cancelAnimationFrame(raf);
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", schedule);
    window.removeEventListener("pageshow", onShow);
    window.removeEventListener("load", onShow);
    later.forEach((t) => window.clearTimeout(t));
    document.removeEventListener("visibilitychange", emit);
    io.disconnect();
  };
}
