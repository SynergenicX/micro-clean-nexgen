"use client";

import { openCookieSettings } from "@/lib/consent";

/** Reopens the cookie preferences dialog — styled like the footer links. */
export function CookieSettingsButton({ className }: { className: string }) {
  return (
    <button
      type="button"
      onClick={openCookieSettings}
      aria-haspopup="dialog"
      className={className}
    >
      Cookie Settings
    </button>
  );
}
