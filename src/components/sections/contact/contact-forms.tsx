"use client";

import {
  type FormEvent,
  type KeyboardEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
  useTransition,
} from "react";
import { sendEnquiry, type SendEnquiryResult } from "@/app/contact/actions";
import {
  enquiryTabs,
  isEnquiryId,
  validateEnquiry,
  type EnquiryId,
  type EnquiryTab,
  type Field,
  type FieldErrors,
} from "@/lib/contact";
import { shell } from "@/lib/content";
import { ChevronRightIcon } from "@/components/ui/icons";

/**
 * Three enquiry forms behind a tablist.
 *
 * - All three stay mounted (inactive ones are `hidden`), so switching type
 *   never throws away what someone has typed.
 * - The URL hash mirrors the active tab (`/contact#partnerships`), so other
 *   pages can deep-link straight to a form and the choice survives reload.
 * - Validation is the shared `validateEnquiry`, run here for instant feedback
 *   and again in the server action. Errors are announced, linked to their
 *   fields with aria-describedby, and the first invalid field gets focus.
 */

const labelClass = "block text-[14px] text-grey-2";
const controlBase =
  "mt-1.5 block w-full rounded-lg border bg-white px-3.5 text-[15px] text-grey-1 transition-[border-color,box-shadow] placeholder:text-grey-4 focus:ring-4 focus:outline-none";
const controlOk =
  "border-grey-5 hover:border-grey-4 focus:border-brand-green focus:ring-brand-green/15";
const controlBad = "border-error focus:border-error focus:ring-error/15";

function FormControl({
  field,
  tabId,
  error,
  onEdit,
}: {
  field: Field;
  tabId: string;
  error?: string;
  onEdit: (name: string) => void;
}) {
  const id = `${tabId}-${field.name}`;
  const errorId = `${id}-error`;
  const listId = `${id}-list`;
  const common = {
    id,
    name: field.name,
    required: field.required,
    "aria-required": field.required || undefined,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errorId : undefined,
    onInput: () => onEdit(field.name),
    onChange: () => onEdit(field.name),
  } as const;
  const tone = error ? controlBad : controlOk;

  return (
    <div
      className={field.kind === "textarea" || field.full ? "sm:col-span-2" : ""}
    >
      <label htmlFor={id} className={labelClass}>
        {field.label}
        {field.required && (
          <span aria-hidden className="text-grey-2">
            *
          </span>
        )}
      </label>

      {field.kind === "text" && (
        <>
          <input
            {...common}
            type={field.type ?? "text"}
            inputMode={
              field.type === "tel"
                ? "tel"
                : field.type === "email"
                  ? "email"
                  : undefined
            }
            placeholder={field.placeholder}
            autoComplete={field.autoComplete ?? "off"}
            maxLength={field.maxLength ?? 200}
            list={field.suggestions ? listId : undefined}
            className={`${controlBase} ${tone} h-11`}
          />
          {field.suggestions && (
            <datalist id={listId}>
              {field.suggestions.map((s) => (
                <option key={s} value={s} />
              ))}
            </datalist>
          )}
        </>
      )}

      {field.kind === "select" && (
        <div className="relative">
          {/* Native select: keyboard, screen-reader and mobile pickers for
              free — restyled, not rebuilt. */}
          <select
            {...common}
            defaultValue=""
            className={`${controlBase} ${tone} h-11 appearance-none pr-10 invalid:text-grey-4`}
          >
            <option value="" disabled>
              {field.placeholder}
            </option>
            {field.options.map((option) => (
              <option key={option} value={option} className="text-grey-1">
                {option}
              </option>
            ))}
          </select>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
            className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-grey-3"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </div>
      )}

      {field.kind === "textarea" && (
        <textarea
          {...common}
          rows={4}
          placeholder={field.placeholder}
          maxLength={field.maxLength ?? 5000}
          className={`${controlBase} ${tone} min-h-[112px] resize-y py-3 leading-[24px]`}
        />
      )}

      {error && (
        <p
          id={errorId}
          className="mt-1.5 flex items-center gap-1.5 text-[13px] text-error"
        >
          <svg
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden
            className="size-3.5 shrink-0"
          >
            <path d="M10 1.7a8.3 8.3 0 1 0 0 16.6 8.3 8.3 0 0 0 0-16.6Zm0 4a1 1 0 0 1 1 1v3.8a1 1 0 1 1-2 0V6.7a1 1 0 0 1 1-1Zm0 8.8a1.1 1.1 0 1 1 0-2.2 1.1 1.1 0 0 1 0 2.2Z" />
          </svg>
          {error}
        </p>
      )}
    </div>
  );
}

function EnquiryForm({ tab, active }: { tab: EnquiryTab; active: boolean }) {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [result, setResult] = useState<SendEnquiryResult | null>(null);
  const [pending, startTransition] = useTransition();
  const formRef = useRef<HTMLFormElement>(null);
  const Icon = tab.icon;
  const statusId = `${tab.id}-status`;

  const clearError = useCallback((name: string) => {
    setErrors((prev) => {
      if (!(name in prev)) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });
    setResult((r) => (r && !r.ok ? null : r));
  }, []);

  function focusFirstError(found: FieldErrors) {
    const first = tab.fields.find((f) => found[f.name]);
    if (first)
      formRef.current
        ?.querySelector<HTMLElement>(`#${tab.id}-${first.name}`)
        ?.focus();
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const fields: Record<string, string> = {};
    for (const f of tab.fields) fields[f.name] = String(data.get(f.name) ?? "");

    const checked = validateEnquiry(tab.id, fields);
    if (!checked.ok) {
      setErrors(checked.errors);
      setResult(null);
      focusFirstError(checked.errors);
      return;
    }

    setErrors({});
    setResult(null);
    startTransition(async () => {
      try {
        const outcome = await sendEnquiry({
          enquiryType: tab.id,
          fields: checked.values,
          website: String(data.get("website") ?? ""),
        });
        if (outcome.errors) {
          setErrors(outcome.errors);
          focusFirstError(outcome.errors);
        }
        setResult(outcome);
        if (outcome.ok) formRef.current?.reset();
      } catch {
        setResult({
          ok: false,
          message:
            "We could not reach the server. Please check your connection and try again.",
        });
      }
    });
  }

  const errorCount = Object.keys(errors).length;

  return (
    <div
      role="tabpanel"
      id={`panel-${tab.id}`}
      aria-labelledby={`tab-${tab.id}`}
      hidden={!active}
      className="animate-[reveal-up_0.4s_ease-out_both] rounded-panel bg-white p-5 shadow-[0_4px_24px_-6px_rgb(19_57_48/0.14)] ring-1 ring-hairline motion-reduce:animate-none sm:p-6"
    >
      <div className="flex items-start gap-4">
        <span className="grid size-12 shrink-0 place-items-center rounded-card bg-surface-leaf">
          <Icon className="size-7 text-brand-green" />
        </span>
        <div>
          <h3 className="text-[21px] font-medium text-grey-1 sm:text-[22px]">
            {tab.title}
          </h3>
          <p className="mt-1 text-[15px] leading-[22px] text-grey-2">
            {tab.blurb}
          </p>
        </div>
      </div>

      {result?.ok ? (
        <div
          role="status"
          className="mt-8 flex flex-col items-center rounded-card bg-surface-leaf px-6 py-12 text-center"
        >
          <span className="grid size-14 place-items-center rounded-full bg-brand-green text-white">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
              className="size-7"
            >
              <path d="m5 12.5 4.5 4.5L19 7.5" />
            </svg>
          </span>
          <p className="mt-5 text-[20px] font-medium text-grey-1">Thank you</p>
          <p className="mt-2 max-w-[420px] text-[15px] text-grey-2">
            {result.message}
          </p>
          <button
            type="button"
            onClick={() => setResult(null)}
            className="mt-6 text-[15px] font-semibold text-brand-primary underline underline-offset-4 hover:text-brand-green"
          >
            Send another enquiry
          </button>
        </div>
      ) : (
        <form
          ref={formRef}
          onSubmit={onSubmit}
          noValidate
          className="mt-6"
          aria-describedby={result ? statusId : undefined}
        >
          {/* Honeypot — off-screen and out of the tab order for people. */}
          <div
            aria-hidden
            className="absolute -left-[9999px] h-px w-px overflow-hidden"
          >
            <label htmlFor={`${tab.id}-website`}>Leave this field empty</label>
            <input
              id={`${tab.id}-website`}
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          <div className="grid gap-x-4 gap-y-4 sm:grid-cols-2">
            {tab.fields.map((field) => (
              <FormControl
                key={field.name}
                field={field}
                tabId={tab.id}
                error={errors[field.name]}
                onEdit={clearError}
              />
            ))}
          </div>

          <div className="mt-6 flex flex-col-reverse items-stretch gap-4 sm:flex-row sm:items-center sm:justify-end">
            <p
              id={statusId}
              role="status"
              aria-live="polite"
              className="text-[14px] leading-[20px] text-error sm:flex-1"
            >
              {result && !result.ok
                ? result.message
                : errorCount
                  ? `Please check the ${errorCount === 1 ? "highlighted field" : `${errorCount} highlighted fields`}.`
                  : ""}
            </p>
            <button
              type="submit"
              disabled={pending}
              className="group inline-flex h-12 items-center justify-center gap-2.5 rounded-btn bg-brand-lime px-6 text-base font-semibold whitespace-nowrap text-black-3 transition-colors duration-200 hover:bg-[#8ae63f] disabled:cursor-wait disabled:opacity-70"
            >
              {pending ? (
                <>
                  <span
                    aria-hidden
                    className="size-4 animate-spin rounded-full border-2 border-black-3/30 border-t-black-3"
                  />
                  Sending…
                </>
              ) : (
                <>
                  {tab.submitLabel}
                  <ChevronRightIcon className="size-[18px] transition-transform duration-200 group-hover:translate-x-0.5" />
                </>
              )}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

export function ContactForms() {
  const [activeId, setActiveId] = useState<EnquiryId>(enquiryTabs[0].id);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Deep links: /contact#facility or /contact#partnerships open that form.
  useEffect(() => {
    const fromHash = () => {
      const hash = window.location.hash.slice(1);
      if (isEnquiryId(hash)) setActiveId(hash);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  function select(id: EnquiryId) {
    setActiveId(id);
    // Keep the hash in step without adding history entries or jumping.
    window.history.replaceState(null, "", `#${id}`);
  }

  // Arrow-key navigation between tabs (WAI-ARIA tabs pattern).
  function onTabKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    const last = enquiryTabs.length - 1;
    const next =
      event.key === "ArrowDown" || event.key === "ArrowRight"
        ? index === last
          ? 0
          : index + 1
        : event.key === "ArrowUp" || event.key === "ArrowLeft"
          ? index === 0
            ? last
            : index - 1
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? last
              : null;
    if (next === null) return;
    event.preventDefault();
    select(enquiryTabs[next].id);
    tabRefs.current[next]?.focus();
  }

  return (
    <section
      id="enquiries"
      aria-labelledby="enquiries-heading"
      className="scroll-mt-24 pt-12 pb-16 sm:pt-16 lg:pt-[134px] lg:pb-[88px]"
    >
      <h2 id="enquiries-heading" className="sr-only">
        Enquiry forms
      </h2>

      <div
        className={`${shell} grid gap-6 lg:grid-cols-[264px_minmax(0,1fr)] lg:gap-[26px]`}
      >
        <div
          role="tablist"
          aria-label="Enquiry type"
          aria-orientation="vertical"
          className="grid grid-cols-3 gap-2 lg:flex lg:flex-col lg:gap-1.5"
        >
          {enquiryTabs.map((tab, i) => {
            const selected = tab.id === activeId;
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`tab-${tab.id}`}
                aria-selected={selected}
                aria-controls={`panel-${tab.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => select(tab.id)}
                onKeyDown={(e) => onTabKeyDown(e, i)}
                /* Phones: three equal tiles, icon over label. sm and up: a
                   row of pills. lg: the design's vertical list. */
                className={`group flex min-h-[64px] flex-col items-center justify-center gap-1 rounded-btn px-2 py-2 text-center text-[13px] leading-tight transition-colors duration-200 sm:min-h-14 sm:flex-row sm:gap-3 sm:px-4 sm:text-left sm:text-[16px] lg:h-14 lg:px-5 lg:text-[18px] ${
                  selected
                    ? "bg-brand-primary font-medium text-brand-green"
                    : "bg-surface-muted text-grey-3 hover:text-brand-primary lg:bg-transparent lg:hover:bg-surface-muted"
                }`}
              >
                <span
                  className={`grid size-8 shrink-0 place-items-center rounded-md transition-colors ${
                    selected
                      ? "bg-white/8 text-brand-green"
                      : "text-grey-3 group-hover:text-brand-primary"
                  }`}
                >
                  <Icon className="size-5" />
                </span>
                <span className="sm:flex-1">{tab.label}</span>
                <ChevronRightIcon
                  className={`hidden size-4 shrink-0 text-white transition-[opacity,translate] duration-200 lg:block ${
                    selected
                      ? "translate-x-0 opacity-100"
                      : "-translate-x-1 opacity-0"
                  }`}
                />
              </button>
            );
          })}
        </div>

        <div>
          {enquiryTabs.map((tab) => (
            <EnquiryForm key={tab.id} tab={tab} active={tab.id === activeId} />
          ))}
        </div>
      </div>
    </section>
  );
}
