"use client";

import { type ReactNode, useId, useRef, useState } from "react";

/**
 * Client-side pager for the server-rendered job cards: every card is in the
 * HTML (crawlable, works without JS), and only the visible page is shown.
 * Changing page scrolls back to the list and announces the new page.
 */
export function JobPager({
  items,
  perPage,
}: {
  items: ReactNode[];
  perPage: number;
}) {
  const [page, setPage] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);
  const statusId = useId();
  const pages = Math.max(1, Math.ceil(items.length / perPage));

  const go = (next: number) => {
    setPage(next);
    const list = listRef.current;
    if (!list) return;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const top = list.getBoundingClientRect().top + window.scrollY - 110;
    window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
    list.focus({ preventScroll: true });
  };

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div>
      <div
        ref={listRef}
        tabIndex={-1}
        aria-describedby={pages > 1 ? statusId : undefined}
        className="space-y-6 outline-none lg:space-y-8"
      >
        {items.map((item, i) => (
          <div
            key={i}
            hidden={Math.floor(i / perPage) !== page}
            className="animate-[reveal-up_0.45s_ease-out_both] motion-reduce:animate-none"
          >
            {item}
          </div>
        ))}
      </div>

      {pages > 1 && (
        <nav
          aria-label="Job listings pages"
          className="mt-10 flex items-center justify-center gap-8 sm:gap-10"
        >
          <button
            type="button"
            onClick={() => go(page - 1)}
            disabled={page === 0}
            aria-label="Previous page"
            className="grid h-10 w-[88px] place-items-center rounded-full border border-brand-primary text-brand-primary transition-colors hover:bg-brand-primary/5 disabled:cursor-not-allowed disabled:opacity-35"
          >
            <Arrow className="size-5 rotate-180" />
          </button>
          <p
            id={statusId}
            aria-live="polite"
            className="text-[18px] text-grey-3 tabular-nums"
          >
            <span className="sr-only">Page </span>
            <span className="font-semibold text-black-1 underline underline-offset-4">
              {pad(page + 1)}
            </span>
            <span aria-hidden>/</span>
            <span className="sr-only"> of </span>
            {pad(pages)}
          </p>
          <button
            type="button"
            onClick={() => go(page + 1)}
            disabled={page === pages - 1}
            aria-label="Next page"
            className="grid h-10 w-[88px] place-items-center rounded-full bg-brand-primary text-white transition-colors hover:bg-[#0d2b24] disabled:cursor-not-allowed disabled:opacity-35"
          >
            <Arrow className="size-5" />
          </button>
        </nav>
      )}
    </div>
  );
}

function Arrow({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
    >
      <path d="M4 12h15m-6-6 6 6-6 6" />
    </svg>
  );
}
