"use client";

import { useId, useState } from "react";
import { enquiryTabs, type Field } from "@/lib/contact";
import { shell } from "@/lib/content";
import { submitEnquiry, type EnquiryResult } from "@/lib/submit-enquiry";
import { ChevronRightIcon } from "@/components/ui/icons";

const labelClass = "block text-[13px] text-grey-2";
const controlClass =
  "mt-1.5 block h-11 w-full rounded-lg border border-grey-5 bg-white px-3.5 text-[15px] text-grey-1 transition-colors placeholder:text-grey-4 hover:border-grey-4 focus:border-brand-green focus:outline-none";

function FormControl({ field, tabId }: { field: Field; tabId: string }) {
  const id = `${tabId}-${field.name}`;
  const required = "required" in field && field.required;

  return (
    <div className={field.kind !== "textarea" && field.full ? "sm:col-span-2" : ""}>
      <label htmlFor={id} className={labelClass}>
        {field.label}
        {required && <span aria-hidden>*</span>}
      </label>

      {field.kind === "text" && (
        <input
          id={id}
          name={field.name}
          type={field.type ?? "text"}
          placeholder={field.placeholder}
          required={required}
          autoComplete={
            field.type === "email"
              ? "email"
              : field.type === "tel"
                ? "tel"
                : field.name === "fullName"
                  ? "name"
                  : field.name === "company"
                    ? "organization"
                    : field.name === "country"
                      ? "country-name"
                      : "off"
          }
          className={controlClass}
        />
      )}

      {field.kind === "select" && (
        <div className="relative">
          <select
            id={id}
            name={field.name}
            required={required}
            defaultValue=""
            /* Native select: keyboard, screen-reader and mobile behaviour for
               free, restyled rather than rebuilt. */
            className={`${controlClass} appearance-none pr-10 invalid:text-grey-4`}
          >
            <option value="" disabled>
              Select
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
          id={id}
          name={field.name}
          rows={4}
          placeholder={field.placeholder}
          required={required}
          className={`${controlClass} h-auto py-3 leading-[24px]`}
        />
      )}
    </div>
  );
}

export function ContactForms() {
  const [activeId, setActiveId] = useState(enquiryTabs[0].id);
  const [pending, setPending] = useState(false);
  const [result, setResult] = useState<EnquiryResult | null>(null);
  const statusId = useId();

  const active = enquiryTabs.find((tab) => tab.id === activeId) ?? enquiryTabs[0];
  const ActiveIcon = active.icon;

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setPending(true);
    setResult(null);
    const fields = Object.fromEntries(
      [...new FormData(form).entries()].map(([k, v]) => [k, String(v)]),
    );
    const outcome = await submitEnquiry({ enquiryType: active.id, fields });
    setPending(false);
    setResult(outcome);
    if (outcome.ok) form.reset();
  }

  function selectTab(id: string) {
    setActiveId(id);
    setResult(null);
  }

  return (
    <section
      id="enquiries"
      aria-labelledby="enquiries-heading"
      className="pt-14 pb-16 lg:pt-[92px] lg:pb-20"
    >
      <h2 id="enquiries-heading" className="sr-only">
        Enquiry forms
      </h2>

      <div className={`${shell} grid gap-8 lg:grid-cols-[264px_minmax(0,1fr)]`}>
        {/* Tablist rather than links: the panel swaps in place, no navigation. */}
        <div role="tablist" aria-label="Enquiry type" className="flex flex-col gap-1">
          {enquiryTabs.map((tab) => {
            const selected = tab.id === active.id;
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`tab-${tab.id}`}
                aria-selected={selected}
                aria-controls={`panel-${tab.id}`}
                onClick={() => selectTab(tab.id)}
                className={`flex h-14 items-center gap-3 rounded-card px-4 text-left text-base transition-colors ${
                  selected
                    ? "bg-brand-primary font-medium text-brand-lime"
                    : "text-grey-2 hover:bg-surface-muted"
                }`}
              >
                <Icon
                  className={`size-5 shrink-0 ${selected ? "text-brand-lime" : "text-brand-green"}`}
                />
                <span className="flex-1">{tab.label}</span>
                {selected && <ChevronRightIcon className="size-4 shrink-0" />}
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          id={`panel-${active.id}`}
          aria-labelledby={`tab-${active.id}`}
          className="rounded-panel border border-hairline bg-white p-6 shadow-[0_2px_10px_rgb(0_0_0/0.04)] sm:p-8"
        >
          <div className="flex items-start gap-4">
            <span className="grid size-11 shrink-0 place-items-center rounded-card bg-surface-leaf">
              <ActiveIcon className="size-6 text-brand-green" />
            </span>
            <div>
              <h3 className="text-xl font-medium text-grey-1 sm:text-[22px]">
                {active.title}
              </h3>
              <p className="mt-1 text-[15px] leading-[22px] text-grey-3">
                {active.blurb}
              </p>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            /* Clear a stale result as soon as the visitor edits again, so an
               old message never sits under a form being re-filled. */
            onInput={() => result && setResult(null)}
            className="mt-8"
          >
            <div className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
              {active.fields.map((field) =>
                field.kind === "textarea" ? null : (
                  <FormControl key={field.name} field={field} tabId={active.id} />
                ),
              )}
            </div>

            {active.fields
              .filter((field) => field.kind === "textarea")
              .map((field) => (
                <div key={field.name} className="mt-5">
                  <FormControl field={field} tabId={active.id} />
                </div>
              ))}

            <div className="mt-7 flex flex-wrap items-center justify-end gap-4">
              {result && (
                <p
                  id={statusId}
                  role="status"
                  className={`flex-1 text-[14px] leading-[20px] ${
                    result.ok ? "text-brand-green" : "text-error"
                  }`}
                >
                  {result.message}
                </p>
              )}
              <button
                type="submit"
                disabled={pending}
                aria-describedby={result ? statusId : undefined}
                className="group inline-flex h-12 items-center justify-center gap-2.5 rounded-btn bg-brand-lime px-6 text-base font-semibold whitespace-nowrap text-black-3 transition-colors duration-200 hover:bg-[#8ae63f] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {pending ? "Sending…" : active.submitLabel}
                <ChevronRightIcon className="size-[18px] transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
