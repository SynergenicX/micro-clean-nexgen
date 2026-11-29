"use client";

import Link from "next/link";
import {
  type ReactNode,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import {
  CONSENT_CATEGORIES,
  type ConsentCategory,
  OPEN_SETTINGS_EVENT,
  acceptAll,
  consentCopy,
  getConsent,
  rejectOptional,
  setConsent,
  useConsent,
} from "@/lib/consent";

/**
 * Mounted once in the root layout. Renders:
 *  • a first-visit banner (bottom sheet on phones, corner card on desktop) —
 *    only after hydration and only when no choice exists, so it is never in
 *    the server HTML, never causes a hydration mismatch and, being fixed,
 *    never shifts layout;
 *  • the "Manage Cookie Preferences" dialog from the design, opened from the
 *    banner or from anywhere via `openCookieSettings()` (footer link).
 */
export function ConsentManager() {
  const consent = useConsent();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const [draft, setDraft] = useState<Record<ConsentCategory, boolean>>(
    () =>
      Object.fromEntries(
        CONSENT_CATEGORIES.map(({ key }) => [key, false]),
      ) as Record<ConsentCategory, boolean>,
  );

  const openSettings = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    const current = getConsent();
    setDraft(
      Object.fromEntries(
        CONSENT_CATEGORIES.map(({ key }) => [key, current[key]]),
      ) as Record<ConsentCategory, boolean>,
    );
    openerRef.current = document.activeElement as HTMLElement | null;
    const gap = window.innerWidth - document.documentElement.clientWidth;
    document.documentElement.style.setProperty("--scrollbar-gap", `${gap}px`);
    document.documentElement.dataset.scrollLock = "";
    dialog.showModal();
  }, []);

  useEffect(() => {
    window.addEventListener(OPEN_SETTINGS_EVENT, openSettings);
    const dialog = dialogRef.current;
    const onClose = () => {
      delete document.documentElement.dataset.scrollLock;
      const opener = openerRef.current;
      // If the opener was the banner (now gone), fall back to the page.
      if (opener && opener.isConnected) opener.focus({ preventScroll: true });
    };
    dialog?.addEventListener("close", onClose);
    return () => {
      window.removeEventListener(OPEN_SETTINGS_EVENT, openSettings);
      dialog?.removeEventListener("close", onClose);
    };
  }, [openSettings]);

  const close = () => dialogRef.current?.close();
  const choose = (action: () => void) => {
    action();
    close();
  };

  const { banner, modal } = consentCopy;

  return (
    <>
      {!consent.decided && (
        <section
          aria-label="Cookie consent"
          className="consent-banner fixed inset-x-0 bottom-0 z-[60] p-3 sm:inset-x-auto sm:right-5 sm:bottom-5 sm:max-w-[440px] sm:p-0"
        >
          <div className="rounded-[20px] bg-white p-5 shadow-[0_20px_60px_-15px_rgb(0_0_0/0.35)] ring-1 ring-black/5 sm:p-6">
            <div className="flex items-start gap-3.5">
              <CookieIcon className="size-11 shrink-0" />
              <div>
                <h2 className="text-[17px] font-semibold text-brand-primary">
                  {banner.title}
                </h2>
                <p className="mt-1.5 text-[14px] leading-[1.55] text-grey-2">
                  {banner.body}{" "}
                  <Link
                    href={modal.cookieHref}
                    className="text-accent-green underline underline-offset-2"
                  >
                    {modal.cookieLabel}
                  </Link>
                </p>
              </div>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={rejectOptional}
                className={`${btnOutline} col-span-1`}
              >
                {banner.reject}
              </button>
              <button
                type="button"
                onClick={openSettings}
                className={`${btnOutline} col-span-1`}
              >
                {banner.customise}
              </button>
              <button
                type="button"
                onClick={acceptAll}
                className={`${btnLime} col-span-2`}
              >
                {banner.accept}
              </button>
            </div>
          </div>
        </section>
      )}

      <dialog
        ref={dialogRef}
        aria-labelledby="cookie-title"
        aria-describedby="cookie-body"
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        className="consent-dialog m-auto max-h-[calc(100dvh-24px)] w-[calc(100%-24px)] max-w-[720px] flex-col overflow-hidden rounded-[17px] bg-white p-0 shadow-[0_20px_50px_rgb(0_0_0/0.157)] open:flex"
      >
        {/* Scrolls inside the card (see .modal-scroll), not on the dialog edge. */}
        <div className="modal-scroll min-h-0 flex-1 overflow-y-auto overscroll-contain p-5 sm:p-8">
          <div className="flex items-start gap-4">
            <CookieIcon className="hidden size-12 shrink-0 sm:block" />
            <div className="min-w-0 flex-1">
              <p className="text-[13px] font-semibold tracking-[0.12em] text-brand-green uppercase">
                {modal.eyebrow}
              </p>
              <h2
                id="cookie-title"
                className="mt-1.5 text-[22px] leading-tight font-semibold text-brand-primary sm:text-[26px]"
              >
                {modal.title}
              </h2>
              <p
                id="cookie-body"
                className="mt-2.5 text-[15px] leading-[1.55] text-grey-2 sm:text-[16px]"
              >
                {modal.body}
              </p>
            </div>
            <button
              type="button"
              onClick={close}
              aria-label="Close cookie settings"
              className="-mt-1 -mr-2 grid size-10 shrink-0 place-items-center rounded-full text-grey-2 transition-colors hover:bg-surface-muted hover:text-black-2"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                aria-hidden
                className="size-6"
              >
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>

          <div className="mt-6 space-y-4">
            <Category
              title={modal.essentialTitle}
              badge={modal.essentialBadge}
              badgeClass="border border-brand-green/60 bg-[#f3fde9] text-accent-green"
              body={modal.essentialBody}
              tinted
              control={
                <span className="flex items-center gap-3">
                  <span className="hidden items-center gap-1.5 text-[15px] text-accent-green sm:flex">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.8}
                      strokeLinecap="round"
                      aria-hidden
                      className="size-4"
                    >
                      <rect x="5" y="10.5" width="14" height="10" rx="2" />
                      <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" />
                    </svg>
                    {modal.essentialState}
                  </span>
                  <Switch
                    checked
                    disabled
                    label={`${modal.essentialTitle}: ${modal.essentialState}`}
                  />
                </span>
              }
            />
            {CONSENT_CATEGORIES.map(({ key, title, description }) => (
              <Category
                key={key}
                title={title}
                badge={modal.optionalBadge}
                badgeClass="bg-surface-muted text-grey-2"
                body={description}
                control={
                  <Switch
                    checked={draft[key]}
                    label={title}
                    onChange={(value) =>
                      setDraft((d) => ({ ...d, [key]: value }))
                    }
                  />
                }
              />
            ))}
          </div>

          <div className="mt-6 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={() => choose(rejectOptional)}
              className={btnOutline}
            >
              {modal.reject}
            </button>
            <button
              type="button"
              onClick={() => choose(() => setConsent(draft))}
              className={btnDark}
            >
              {modal.save}
            </button>
            <button
              type="button"
              onClick={() => choose(acceptAll)}
              className={btnLime}
            >
              {modal.accept}
            </button>
          </div>

          <hr className="mt-7 border-grey-5" />
          <p className="mt-5 flex items-center gap-3 text-[15px]">
            <Link
              href={modal.privacyHref}
              onClick={close}
              className="font-medium text-brand-primary underline underline-offset-2 hover:text-accent-green"
            >
              {modal.privacyLabel}
            </Link>
            <span aria-hidden className="size-1 rounded-full bg-grey-4" />
            <Link
              href={modal.cookieHref}
              onClick={close}
              className="font-medium text-brand-primary underline underline-offset-2 hover:text-accent-green"
            >
              {modal.cookieLabel}
            </Link>
          </p>
        </div>
      </dialog>
    </>
  );
}

const btnBase =
  "inline-flex h-12 items-center justify-center rounded-btn px-5 text-[15px] font-semibold whitespace-nowrap transition-colors duration-200 sm:text-base";
const btnOutline = `${btnBase} border border-grey-4/70 bg-white text-black-2 hover:bg-surface-muted`;
const btnDark = `${btnBase} bg-brand-primary text-white hover:bg-[#0d2b24]`;
const btnLime = `${btnBase} bg-brand-lime text-brand-primary hover:bg-[#8ae63f]`;

function Category({
  title,
  badge,
  badgeClass,
  body,
  control,
  tinted = false,
}: {
  title: string;
  badge: string;
  badgeClass: string;
  body: string;
  control: ReactNode;
  tinted?: boolean;
}) {
  const id = useId();
  return (
    <div
      role="group"
      aria-labelledby={id}
      className={`rounded-[16px] border border-grey-5 p-4 sm:p-5 ${tinted ? "bg-surface-alt" : "bg-white"}`}
    >
      <div className="flex items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2.5">
          <h3
            id={id}
            className="text-[17px] font-semibold text-black-1 sm:text-[19px]"
          >
            {title}
          </h3>
          <span
            className={`rounded-full px-2.5 py-0.5 text-[12px] font-medium ${badgeClass}`}
          >
            {badge}
          </span>
        </div>
        {control}
      </div>
      <p className="mt-2.5 text-[14px] leading-[1.6] text-grey-2 sm:text-[15px]">
        {body}
      </p>
    </div>
  );
}

function Switch({
  checked,
  disabled = false,
  label,
  onChange,
}: {
  checked: boolean;
  disabled?: boolean;
  label: string;
  onChange?: (value: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange?.(!checked)}
      className={`relative h-7 w-12 shrink-0 rounded-full transition-colors duration-200 disabled:cursor-not-allowed ${
        checked
          ? disabled
            ? "bg-[#b5e48c]"
            : "bg-brand-green"
          : "bg-[#d9d9d9]"
      }`}
    >
      <span
        aria-hidden
        className={`absolute top-1 left-1 size-5 rounded-full bg-white shadow-[0_1px_3px_rgb(0_0_0/0.25)] transition-transform duration-200 ${
          checked ? "translate-x-5" : ""
        }`}
      />
    </button>
  );
}

function CookieIcon({ className }: { className: string }) {
  return (
    <span
      aria-hidden
      className={`grid place-items-center rounded-[12px] bg-[#effff2] text-brand-green ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.7}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-[55%]"
      >
        <path d="M20.5 12.5A8.5 8.5 0 1 1 11.5 3.5a3 3 0 0 0 4 3.5 3 3 0 0 0 3.5 4 3 3 0 0 0 1.5 1.5Z" />
        <circle cx="8.5" cy="10" r=".9" fill="currentColor" />
        <circle cx="10.5" cy="15.5" r=".9" fill="currentColor" />
        <circle cx="15" cy="14" r=".9" fill="currentColor" />
      </svg>
    </span>
  );
}
