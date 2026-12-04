"use client";

import { useEffect } from "react";

/**
 * Behavior for the "From planners" reviews section, which is emitted
 * server-side via dangerouslySetInnerHTML in page.tsx. Renders nothing.
 *
 * Two jobs:
 *  - the horizontal carousel: reveal the prev/next arrows (hidden in the
 *    markup so they never show without JS) and keep them enabled/disabled
 *    against the track's scroll position. The track itself scrolls and snaps
 *    with plain CSS, so touch and trackpad work regardless.
 *  - "Read the full review": open the matching <dialog> as a modal, and lock
 *    the page behind it (showModal does not do that on its own).
 */
export default function ReviewsCarousel() {
  useEffect(() => {
    const track = document.querySelector<HTMLElement>("[data-review-track]");
    const cleanups: Array<() => void> = [];

    if (track) {
      const nav = document.querySelector<HTMLElement>("[data-review-nav]");
      const prev = document.querySelector<HTMLButtonElement>(
        "[data-review-prev]",
      );
      const next = document.querySelector<HTMLButtonElement>(
        "[data-review-next]",
      );

      // Only worth showing arrows when there is somewhere to scroll to.
      const overflows = () => track.scrollWidth - track.clientWidth > 1;

      const sync = () => {
        if (nav) nav.hidden = !overflows();
        const max = track.scrollWidth - track.clientWidth;
        if (prev) prev.disabled = track.scrollLeft <= 1;
        if (next) next.disabled = track.scrollLeft >= max - 1;
      };

      // One card + gap per press, measured off the first card so it stays
      // right if the breakpoint changes the card width.
      const step = () => {
        const card = track.firstElementChild as HTMLElement | null;
        if (!card) return track.clientWidth;
        const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
        return card.getBoundingClientRect().width + gap;
      };

      const goPrev = () => track.scrollBy({ left: -step() });
      const goNext = () => track.scrollBy({ left: step() });

      prev?.addEventListener("click", goPrev);
      next?.addEventListener("click", goNext);
      track.addEventListener("scroll", sync, { passive: true });

      const ro = new ResizeObserver(sync);
      ro.observe(track);
      sync();

      cleanups.push(() => {
        prev?.removeEventListener("click", goPrev);
        next?.removeEventListener("click", goNext);
        track.removeEventListener("scroll", sync);
        ro.disconnect();
      });
    }

    // --- full-review dialogs -------------------------------------------------
    // One delegated listener on the document instead of one per button, so it
    // keeps working if the section's HTML is re-rendered (dev hot reload
    // replaces those nodes, which used to leave the buttons dead).
    // The same listener drives the photo lightboxes ([data-gallery-open]):
    // full-screen, one photo at a time, arrows/keys/swipe to move.
    let opener: HTMLElement | null = null;
    const DIALOGS = "dialog.gw-modal, dialog.gw-lightbox";
    const anyOpen = () =>
      Array.from(document.querySelectorAll<HTMLDialogElement>(DIALOGS)).some((d) => d.open);

    const showSlide = (box: HTMLDialogElement, index: number) => {
      const slides = Array.from(box.querySelectorAll<HTMLElement>("[data-gallery-slide]"));
      if (!slides.length) return;
      const i = (index + slides.length) % slides.length;
      slides.forEach((s, n) => s.classList.toggle("is-active", n === i));
      box.dataset.index = String(i);
      const count = box.querySelector("[data-gallery-count]");
      if (count) count.textContent = `${i + 1} / ${slides.length}`;
      // fetch the next photo ahead of time so moving on feels instant
      const nextImg = slides[(i + 1) % slides.length].querySelector("img");
      if (nextImg) nextImg.loading = "eager";
    };
    const step = (box: HTMLDialogElement, delta: number) =>
      showSlide(box, Number(box.dataset.index ?? 0) + delta);

    const onClick = (e: MouseEvent) => {
      const target = e.target as Element | null;
      if (!target || !target.closest) return;

      const openBtn = target.closest<HTMLElement>("[data-review-open]");
      if (openBtn) {
        const dialog = document.getElementById(openBtn.dataset.reviewOpen ?? "");
        if (!(dialog instanceof HTMLDialogElement) || dialog.open) return;
        opener = openBtn;
        dialog.showModal();
        document.body.style.overflow = "hidden";
        return;
      }

      const galleryBtn = target.closest<HTMLElement>("[data-gallery-open]");
      if (galleryBtn) {
        const box = document.getElementById(galleryBtn.dataset.galleryOpen ?? "");
        if (!(box instanceof HTMLDialogElement) || box.open) return;
        // Opened from inside a review: close the review first, and hand focus
        // back to whatever opened that review once the lightbox closes.
        const fromDialog = galleryBtn.closest<HTMLDialogElement>(DIALOGS);
        if (fromDialog) fromDialog.close();
        else opener = galleryBtn;
        showSlide(box, 0);
        box.showModal();
        document.body.style.overflow = "hidden";
        return;
      }

      const box = target.closest<HTMLDialogElement>("dialog.gw-lightbox");
      if (box) {
        if (target.closest("[data-gallery-prev]")) step(box, -1);
        else if (target.closest("[data-gallery-next]")) step(box, 1);
        else if (target.closest("[data-gallery-close]")) box.close();
        // a click on the dark area around the photo closes, like a backdrop
        else if (!target.closest("img, figcaption, button")) box.close();
        return;
      }

      const dialog = target.closest<HTMLDialogElement>("dialog.gw-modal");
      if (!dialog) return;
      // Close button, or a click on the backdrop: that click lands on the
      // <dialog> itself only when it falls outside the panel.
      const panel = dialog.querySelector(".gw-modal__panel");
      if (target.closest("[data-review-close]") || (panel && !panel.contains(target))) {
        dialog.close();
      }
    };

    const openLightbox = () =>
      document.querySelector<HTMLDialogElement>("dialog.gw-lightbox[open]");

    const onKey = (e: KeyboardEvent) => {
      const box = openLightbox();
      if (!box) return;
      if (e.key === "ArrowLeft") { e.preventDefault(); step(box, -1); }
      if (e.key === "ArrowRight") { e.preventDefault(); step(box, 1); }
    };

    // swipe left/right on touch screens
    let touchX: number | null = null;
    const onTouchStart = (e: TouchEvent) => {
      touchX = openLightbox() ? e.touches[0].clientX : null;
    };
    const onTouchEnd = (e: TouchEvent) => {
      const box = openLightbox();
      if (!box || touchX === null) return;
      const dx = e.changedTouches[0].clientX - touchX;
      touchX = null;
      if (Math.abs(dx) > 40) step(box, dx < 0 ? 1 : -1);
    };

    // "close" doesn't bubble, so listen in the capture phase. Also covers Esc.
    // Going from a review to its lightbox closes one dialog while opening
    // another, so only unlock the page once nothing is open.
    const onClose = (e: Event) => {
      if (!(e.target instanceof HTMLDialogElement) || !e.target.matches(DIALOGS)) return;
      if (anyOpen()) return;
      document.body.style.overflow = "";
      opener?.focus();
      opener = null;
    };

    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    document.addEventListener("touchstart", onTouchStart, { passive: true });
    document.addEventListener("touchend", onTouchEnd, { passive: true });
    document.addEventListener("close", onClose, true);
    cleanups.push(() => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("touchstart", onTouchStart);
      document.removeEventListener("touchend", onTouchEnd);
      document.removeEventListener("close", onClose, true);
    });

    return () => {
      cleanups.forEach((fn) => fn());
      document.body.style.overflow = "";
    };
  }, []);

  return null;
}
