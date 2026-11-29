"use client";

import { useSyncExternalStore } from "react";

const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
const noopSubscribe = () => () => {};

/** Whole days between a date-only ISO value (read as local) and today. */
function postedLabel(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  const posted = new Date(y, m - 1, d);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const days = Math.round((today.getTime() - posted.getTime()) / 86_400_000);
  if (days <= 0) return "Posted today";
  if (days < 7) return `Posted ${rtf.format(-days, "day")}`;
  if (days < 30) return `Posted ${rtf.format(-Math.floor(days / 7), "week")}`;
  if (days < 365)
    return `Posted ${rtf.format(-Math.floor(days / 30), "month")}`;
  return `Posted ${rtf.format(-Math.floor(days / 365), "year")}`;
}

/**
 * "Posted 3 days ago". Pages are prerendered, so the server snapshot is the
 * absolute date (always true) and the browser swaps in the relative phrase
 * after hydration — nothing stale baked into the HTML, no hydration mismatch.
 */
export function RelativeTime({
  iso,
  absolute,
}: {
  iso: string;
  absolute: string;
}) {
  const label = useSyncExternalStore(
    noopSubscribe,
    () => postedLabel(iso),
    () => `Posted ${absolute}`,
  );
  return (
    <time dateTime={iso} title={absolute}>
      {label}
    </time>
  );
}
