"use client";

import { useEffect, useState } from "react";

type Item = { id: string; title: string };

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * "On this page" navigation. Plain anchor links (works without JS); once
 * hydrated, an IntersectionObserver highlights the section being read.
 * Desktop: a sticky sidebar. Below lg: a collapsible panel above the text.
 */
export function LegalToc({ items }: { items: Item[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const sections = items
      .map(({ id }) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    const visible = new Map<string, boolean>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          visible.set(entry.target.id, entry.isIntersecting);
        const first = sections.find((s) => visible.get(s.id));
        if (first) setActive(first.id);
      },
      // A band across the upper part of the viewport, under the sticky header.
      { rootMargin: "-110px 0px -55% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [items]);

  const list = (onPick?: () => void) => (
    <ol className="mt-3 space-y-1">
      {items.map(({ id, title }, i) => {
        const on = id === active;
        return (
          <li key={id}>
            <a
              href={`#${id}`}
              aria-current={on ? "location" : undefined}
              onClick={onPick}
              className={`flex gap-3 rounded-[10px] px-3 py-2.5 text-[15px] leading-[1.35] transition-colors duration-200 ${
                on
                  ? "bg-brand-primary font-medium text-white"
                  : "text-grey-2 hover:bg-surface-muted hover:text-brand-primary"
              }`}
            >
              <span
                className={`tabular-nums ${on ? "text-brand-lime" : "text-brand-green"}`}
              >
                {pad(i + 1)}
              </span>
              {title}
            </a>
          </li>
        );
      })}
    </ol>
  );

  return (
    <>
      <nav
        aria-label="On this page"
        className="sticky top-28 hidden max-h-[calc(100svh-140px)] overflow-y-auto overscroll-contain rounded-[20px] border border-grey-5 bg-white p-3 lg:block"
      >
        <p className="px-3 pt-3 text-[14px] tracking-[0.06em] text-grey-3 uppercase">
          On this page
        </p>
        {list()}
      </nav>

      <details className="group rounded-[20px] border border-grey-5 bg-white p-3 lg:hidden">
        <summary className="flex cursor-pointer list-none items-center justify-between px-3 py-2 text-[14px] tracking-[0.06em] text-grey-3 uppercase [&::-webkit-details-marker]:hidden">
          On this page
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
            className="size-5 transition-transform duration-200 group-open:rotate-180"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </summary>
        <nav aria-label="On this page (compact)">{list()}</nav>
      </details>
    </>
  );
}
