"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { headerCta, navigation } from "@/lib/content";

/**
 * A ~1KB client island so the header itself can stay a server component.
 */
export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div className="xl:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Close menu" : "Open menu"}
        className="grid size-11 place-items-center rounded-btn border border-grey-5 text-brand-primary"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          className="size-5"
          aria-hidden
        >
          {open ? (
            <path d="M6 6l12 12M18 6 6 18" />
          ) : (
            <path d="M3.5 7h17M3.5 12h17M3.5 17h17" />
          )}
        </svg>
      </button>

      {open && (
        <div
          id={panelId}
          className="absolute inset-x-0 top-full border-b border-grey-5 bg-white shadow-[0_16px_32px_-24px_rgb(19_57_48/0.35)]"
        >
          <ul className="flex flex-col px-5 py-2 sm:px-8">
            {navigation.map(({ label, href }) => (
              <li
                key={label}
                className="border-b border-hairline last:border-0"
              >
                <Link
                  href={href}
                  onClick={() => setOpen(false)}
                  className="block py-3.5 text-base font-medium text-grey-1"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="px-5 pb-5 sm:px-8">
            <Link
              href={headerCta.href}
              onClick={() => setOpen(false)}
              className="flex h-12 items-center justify-center rounded-btn bg-brand-primary text-base font-semibold text-brand-lime"
            >
              {headerCta.label}
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
