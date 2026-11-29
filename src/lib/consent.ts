"use client";

import { useSyncExternalStore } from "react";

/**
 * Cookie consent — the single source of truth for what the visitor allowed.
 *
 * ── Gating future scripts ───────────────────────────────────────────────────
 *   React:     const { analytics } = useConsent();  if (analytics) …
 *   Anywhere:  if (getConsent().analytics) loadAnalytics();
 *              onConsentChange((c) => c.analytics ? load() : unload());
 *   DOM event: window.addEventListener("consent-change", (e) => e.detail)
 *
 * The choice is stored in a first-party cookie (no third party sees it) for
 * 180 days, versioned so a policy change can re-ask everyone by bumping
 * CONSENT_VERSION. With no stored choice, a browser sending Global Privacy
 * Control is treated as "reject optional" and not asked.
 *
 * All copy and categories live in `consentCopy` / `CONSENT_CATEGORIES` below so
 * the wording can change without touching components.
 */

export const CONSENT_COOKIE = "nexgen_consent";
export const CONSENT_VERSION = 1;
const MAX_AGE_DAYS = 180;

export const CONSENT_EVENT = "consent-change";
/** Fired by `openCookieSettings()`; the consent manager listens for it. */
export const OPEN_SETTINGS_EVENT = "open-cookie-settings";

/** Optional categories. "essential" is implicit and always on. */
export const CONSENT_CATEGORIES = [
  {
    key: "analytics",
    title: "Analytics & Performance",
    description:
      "Helps us understand how visitors use the website so we can improve performance and user experience.",
  },
] as const;

export type ConsentCategory = (typeof CONSENT_CATEGORIES)[number]["key"];

export const consentCopy = {
  banner: {
    title: "We value your privacy",
    body: "We use essential cookies to make this site work. With your permission we'd also like to use analytics cookies to understand how the site is used and improve it.",
    accept: "Accept All",
    reject: "Reject Optional",
    customise: "Customise",
  },
  modal: {
    eyebrow: "Cookie Settings",
    title: "Manage Cookie Preferences",
    body: "Choose which cookies you allow us to use. Essential cookies are required for the website to function and cannot be switched off.",
    essentialTitle: "Essential Cookies",
    essentialBadge: "Always Active",
    essentialState: "Always On",
    essentialBody:
      "Required for core website functionality, security and basic site operation.",
    optionalBadge: "Optional",
    reject: "Reject Optional",
    save: "Save Preferences",
    accept: "Accept All",
    privacyLabel: "Privacy Policy",
    privacyHref: "/privacy-policy",
    cookieLabel: "Cookie Policy",
    cookieHref: "/privacy-policy#cookies",
  },
} as const;

export type Consent = {
  /** Always true — listed so consumers can treat every category alike. */
  essential: true;
} & Record<ConsentCategory, boolean>;

export type ConsentState = Consent & {
  /** The visitor made an explicit choice (vs. defaults / GPC). */
  decided: boolean;
  /** Where the current values came from. */
  source: "default" | "gpc" | "user";
  /** ISO timestamp of the explicit choice, if any. */
  updatedAt?: string;
};

type Stored = { v: number; t: string } & Partial<
  Record<ConsentCategory, boolean>
>;

const allOptional = (value: boolean) =>
  Object.fromEntries(
    CONSENT_CATEGORIES.map(({ key }) => [key, value]),
  ) as Record<ConsentCategory, boolean>;

function gpcEnabled() {
  return (
    typeof navigator !== "undefined" &&
    (navigator as Navigator & { globalPrivacyControl?: boolean })
      .globalPrivacyControl === true
  );
}

function readCookie(): Stored | null {
  if (typeof document === "undefined") return null;
  const raw = document.cookie
    .split("; ")
    .find((part) => part.startsWith(`${CONSENT_COOKIE}=`))
    ?.slice(CONSENT_COOKIE.length + 1);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(decodeURIComponent(raw)) as Stored;
    return parsed && parsed.v === CONSENT_VERSION ? parsed : null;
  } catch {
    return null;
  }
}

/* Cached so useSyncExternalStore gets a stable snapshot between changes. */
let snapshot: ConsentState | null = null;

function compute(): ConsentState {
  const stored = readCookie();
  if (stored) {
    const values = allOptional(false);
    for (const { key } of CONSENT_CATEGORIES)
      values[key] = stored[key] === true;
    return {
      essential: true,
      ...values,
      decided: true,
      source: "user",
      updatedAt: stored.t,
    };
  }
  return {
    essential: true,
    ...allOptional(false),
    decided: gpcEnabled(),
    source: gpcEnabled() ? "gpc" : "default",
  };
}

/** Current consent. Optional categories are `false` until explicitly allowed. */
export function getConsent(): ConsentState {
  if (!snapshot) snapshot = compute();
  return snapshot;
}

/** Saves an explicit choice and notifies listeners. */
export function setConsent(choice: Partial<Record<ConsentCategory, boolean>>) {
  const values = allOptional(false);
  for (const { key } of CONSENT_CATEGORIES) values[key] = choice[key] === true;
  const stored: Stored = {
    v: CONSENT_VERSION,
    t: new Date().toISOString(),
    ...values,
  };
  const secure = location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${CONSENT_COOKIE}=${encodeURIComponent(JSON.stringify(stored))}; Max-Age=${
    MAX_AGE_DAYS * 86_400
  }; Path=/; SameSite=Lax${secure}`;
  snapshot = compute();
  window.dispatchEvent(
    new CustomEvent<ConsentState>(CONSENT_EVENT, { detail: snapshot }),
  );
}

export const acceptAll = () => setConsent(allOptional(true));
export const rejectOptional = () => setConsent(allOptional(false));

/** Subscribe to changes; returns an unsubscribe function. */
export function onConsentChange(listener: (consent: ConsentState) => void) {
  const handler = (e: Event) =>
    listener((e as CustomEvent<ConsentState>).detail);
  window.addEventListener(CONSENT_EVENT, handler);
  return () => window.removeEventListener(CONSENT_EVENT, handler);
}

/** Opens the preferences dialog from anywhere (e.g. a footer link). */
export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT));
}

function subscribe(onChange: () => void) {
  return onConsentChange(onChange);
}

/** Server/hydration snapshot: nothing decided yet, everything optional off. */
const SERVER_STATE: ConsentState = {
  essential: true,
  ...allOptional(false),
  decided: true, // prevents the banner rendering in server HTML
  source: "default",
};

/** React hook — re-renders when consent changes. */
export function useConsent(): ConsentState {
  return useSyncExternalStore(subscribe, getConsent, () => SERVER_STATE);
}
