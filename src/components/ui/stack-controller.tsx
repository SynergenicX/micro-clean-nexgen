"use client";

import { useEffect } from "react";

/**
 * Drives a "wallet" stack: sticky panels that the next panel slides up over.
 * As each panel is covered it receives `--stack-p` (0 → 1, how much of it is
 * covered) and CSS turns that into a slight shrink and dim.
 *
 * Renders nothing — the panels stay server-rendered. It picks its panels by
 * breakpoint: `[data-stack-row]` from lg up (rows of three), otherwise
 * `[data-stack-card]` (single cards). Writes one custom property per panel
 * inside a rAF, so React never re-renders on scroll. Off for reduced motion.
 */
const DESKTOP = "(min-width: 1024px)";
const REDUCED = "(prefers-reduced-motion: reduce)";

export function StackController({ targetId }: { targetId: string }) {
  useEffect(() => {
    const root = document.getElementById(targetId);
    if (!root) return;
    const desktop = window.matchMedia(DESKTOP);
    const reduced = window.matchMedia(REDUCED);
    let items: HTMLElement[] = [];
    let frame = 0;

    const update = () => {
      frame = 0;
      for (let i = 0; i < items.length - 1; i++) {
        const a = items[i].getBoundingClientRect();
        const b = items[i + 1].getBoundingClientRect();
        const covered = (a.bottom - b.top) / a.height;
        const p = Math.min(Math.max(covered, 0), 1);
        items[i].style.setProperty("--stack-p", p.toFixed(3));
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const reset = () => {
      for (const el of items) el.style.removeProperty("--stack-p");
    };
    const sync = () => {
      reset();
      window.removeEventListener("scroll", onScroll);
      if (reduced.matches) {
        items = [];
        return;
      }
      items = Array.from(
        root.querySelectorAll<HTMLElement>(
          desktop.matches ? "[data-stack-row]" : "[data-stack-card]",
        ),
      );
      window.addEventListener("scroll", onScroll, { passive: true });
      update();
    };

    sync();
    desktop.addEventListener("change", sync);
    reduced.addEventListener("change", sync);
    return () => {
      desktop.removeEventListener("change", sync);
      reduced.removeEventListener("change", sync);
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
      reset();
    };
  }, [targetId]);

  return null;
}
