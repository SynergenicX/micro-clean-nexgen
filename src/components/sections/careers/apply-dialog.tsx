"use client";

import Link from "next/link";
import {
  type ChangeEvent,
  type SelectHTMLAttributes,
  type DragEvent,
  type FormEvent,
  type ReactNode,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import {
  type ApplicationField,
  COUNTRIES,
  CV_ACCEPT,
  EXPERIENCE_LEVELS,
  type FieldErrors,
  GENERAL_APPLICATION,
  submitApplication,
  validateApplication,
  validateCv,
} from "@/lib/submit-application";

/**
 * One application dialog per page, opened from any number of `ApplyButton`s.
 *
 * Built on the native <dialog> + showModal(): the browser makes the rest of
 * the page inert (a real focus trap), closes on Esc and renders it in the top
 * layer. On top of that this adds: focus returned to the opener, page scroll
 * locked without a layout jump, drag-and-drop CV upload, client validation
 * mirroring the server's, and a success state.
 */

type Position = { slug: string; title: string };

const ApplyContext = createContext<((slug?: string) => void) | null>(null);

export function ApplyDialogProvider({
  positions,
  children,
}: {
  positions: Position[];
  children: ReactNode;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const [position, setPosition] = useState<string>(
    positions[0]?.slug ?? GENERAL_APPLICATION,
  );
  /* Bumped on each open so the form remounts fresh after a success. */
  const [session, setSession] = useState(0);

  const open = useCallback((slug?: string) => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    openerRef.current = document.activeElement as HTMLElement | null;
    setPosition(slug ?? GENERAL_APPLICATION);
    setSession((n) => n + 1);
    const gap = window.innerWidth - document.documentElement.clientWidth;
    document.documentElement.style.setProperty("--scrollbar-gap", `${gap}px`);
    document.documentElement.dataset.scrollLock = "";
    dialog.showModal();
  }, []);

  const close = useCallback(() => dialogRef.current?.close(), []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClose = () => {
      delete document.documentElement.dataset.scrollLock;
      openerRef.current?.focus({ preventScroll: true });
    };
    dialog.addEventListener("close", onClose);
    return () => dialog.removeEventListener("close", onClose);
  }, []);

  return (
    <ApplyContext.Provider value={open}>
      {children}
      <dialog
        ref={dialogRef}
        aria-labelledby="apply-title"
        aria-describedby="apply-subtitle"
        onClick={(e) => {
          // A click on the backdrop lands on the <dialog> element itself.
          if (e.target === e.currentTarget) close();
        }}
        className="apply-dialog m-auto max-h-[calc(100dvh-24px)] w-[calc(100%-24px)] max-w-[880px] flex-col overflow-hidden rounded-[24px] bg-white p-0 text-left shadow-[0_30px_80px_-20px_rgb(0_0_0/0.45)] open:flex sm:max-h-[calc(100dvh-48px)]"
      >
        {/* The dialog clips to its rounded corners; this inner panel scrolls,
            so the scrollbar sits inside the card instead of on its edge. */}
        <div className="modal-scroll min-h-0 flex-1 overflow-y-auto overscroll-contain">
          <ApplyForm
            key={session}
            positions={positions}
            initialPosition={position}
            onClose={close}
          />
        </div>
      </dialog>
    </ApplyContext.Provider>
  );
}

export function ApplyButton({
  slug,
  className,
  children,
}: {
  slug?: string;
  className: string;
  children: ReactNode;
}) {
  const open = useContext(ApplyContext);
  return (
    <button
      type="button"
      onClick={() => open?.(slug)}
      aria-haspopup="dialog"
      className={className}
    >
      {children}
    </button>
  );
}

/* -- The form -------------------------------------------------------------- */

const input =
  "block h-12 w-full rounded-lg border border-[#cfd6de] bg-white px-4 text-[16px] text-black-2 placeholder:text-[#9aa1ab] transition-[border-color,box-shadow] outline-none focus:border-brand-green focus:ring-3 focus:ring-brand-green/20 aria-invalid:border-error aria-invalid:focus:ring-error/15";
const label = "mb-1.5 block text-[15px] text-[#4b5563]";

function formatBytes(bytes: number) {
  return bytes < 1024 * 1024
    ? `${Math.max(1, Math.round(bytes / 1024))} KB`
    : `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function ApplyForm({
  positions,
  initialPosition,
  onClose,
}: {
  positions: Position[];
  initialPosition: string;
  onClose: () => void;
}) {
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [file, setFile] = useState<File | null>(null);
  const [dragging, setDragging] = useState(false);
  const [pending, setPending] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [done, setDone] = useState<string | null>(null);

  const slugs = positions.map((p) => p.slug);
  const fid = (name: ApplicationField) => `${id}-${name}`;
  const err = (name: ApplicationField) =>
    errors[name]
      ? {
          "aria-invalid": true as const,
          "aria-describedby": `${fid(name)}-error`,
        }
      : {};

  const readValues = () => {
    const data = new FormData(formRef.current!);
    const get = (k: string) => String(data.get(k) ?? "");
    return {
      position: get("position"),
      fullName: get("fullName"),
      email: get("email"),
      phone: get("phone"),
      country: get("country"),
      profileUrl: get("profileUrl"),
      experience: get("experience"),
      currentRole: get("currentRole"),
      whyJoin: get("whyJoin"),
    };
  };

  /* Once a field has shown an error, re-check it live so it clears as soon
     as it is fixed. */
  const recheck = (name: ApplicationField) => {
    if (!errors[name]) return;
    const next =
      name === "cv"
        ? validateCv(fileRef.current?.files?.[0])
        : validateApplication(readValues(), slugs)[name];
    setErrors((prev) => ({ ...prev, [name]: next }));
  };

  const pickFile = (picked: File | null) => {
    setFile(picked);
    setErrors((prev) => ({
      ...prev,
      cv: picked ? validateCv(picked) : prev.cv,
    }));
  };

  const onDrop = (e: DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    setDragging(false);
    const dropped = e.dataTransfer.files?.[0];
    if (!dropped || !fileRef.current) return;
    const transfer = new DataTransfer();
    transfer.items.add(dropped);
    fileRef.current.files = transfer.files;
    pickFile(dropped);
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (pending) return;
    setNotice(null);
    const found: FieldErrors = validateApplication(readValues(), slugs);
    const cvError = validateCv(fileRef.current?.files?.[0]);
    if (cvError) found.cv = cvError;
    setErrors(found);
    const first = Object.keys(found)[0] as ApplicationField | undefined;
    if (first) {
      document
        .getElementById(first === "cv" ? `${fid("cv")}-drop` : fid(first))
        ?.focus();
      return;
    }

    setPending(true);
    const result = await submitApplication(new FormData(formRef.current!));
    setPending(false);
    if (result.ok) {
      setDone(result.message);
      return;
    }
    if (result.fieldErrors) setErrors(result.fieldErrors);
    setNotice(result.message);
  };

  if (done) {
    return (
      <div
        className="flex flex-col items-center px-6 py-14 text-center sm:px-12 sm:py-16"
        role="status"
      >
        <span className="apply-success grid size-20 place-items-center rounded-full bg-brand-lime/25 ring-8 ring-brand-lime/10">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.4}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
            className="size-10 text-accent-green"
          >
            <path d="m5 12.5 4.5 4.5L19 7.5" />
          </svg>
        </span>
        <h2
          id="apply-title"
          className="mt-6 text-[28px] font-bold text-brand-primary sm:text-[32px]"
        >
          Application Submitted
        </h2>
        <p
          id="apply-subtitle"
          className="mt-3 max-w-[460px] text-[16px] leading-[1.6] text-grey-3"
        >
          {done} Our team will review your details and get in touch if there is
          a good fit.
        </p>
        <button
          type="button"
          onClick={onClose}
          autoFocus
          className="mt-8 inline-flex h-12 items-center justify-center rounded-btn bg-brand-primary px-8 text-base font-semibold text-brand-lime transition-colors hover:bg-[#0d2b24]"
        >
          Done
        </button>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      noValidate
      className="px-5 pt-7 pb-6 sm:px-10 sm:pt-9 sm:pb-9"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2
            id="apply-title"
            className="text-[24px] leading-tight font-bold text-brand-primary sm:text-[30px]"
          >
            Apply to NexGen Robotics
          </h2>
          <p
            id="apply-subtitle"
            className="mt-2 text-[15px] text-grey-3 sm:text-[17px]"
          >
            Take the next step in your career. Tell us a little about yourself.
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close application form"
          className="-mt-1 -mr-2 grid size-10 shrink-0 place-items-center rounded-full text-grey-3 transition-colors hover:bg-surface-muted hover:text-black-2"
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

      {/* Honeypot: hidden from people and assistive tech, tempting to bots. */}
      <div
        aria-hidden
        className="absolute -left-[9999px] h-px w-px overflow-hidden"
      >
        <label>
          Company website
          <input
            type="text"
            name="company_website"
            tabIndex={-1}
            autoComplete="off"
          />
        </label>
      </div>

      <div className="mt-6 grid gap-x-5 gap-y-4 md:grid-cols-2">
        <Field
          id={fid("position")}
          label="Position Applying For"
          required
          error={errors.position}
        >
          <Select
            id={fid("position")}
            name="position"
            defaultValue={initialPosition}
            onChange={() => recheck("position")}
            {...err("position")}
          >
            {positions.map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.title}
              </option>
            ))}
            <option value={GENERAL_APPLICATION}>General application</option>
          </Select>
        </Field>
        <div className="hidden md:block" />

        <h3 className="mt-2 text-[18px] font-semibold text-black-2 md:col-span-2">
          Personal Information
        </h3>

        <Field
          id={fid("fullName")}
          label="Full Name"
          required
          error={errors.fullName}
        >
          <input
            id={fid("fullName")}
            name="fullName"
            autoComplete="name"
            placeholder="Enter your full name"
            className={input}
            onChange={() => recheck("fullName")}
            {...err("fullName")}
          />
        </Field>
        <Field
          id={fid("email")}
          label="Email Address"
          required
          error={errors.email}
        >
          <input
            id={fid("email")}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="Enter your email address"
            className={input}
            onChange={() => recheck("email")}
            {...err("email")}
          />
        </Field>
        <Field
          id={fid("phone")}
          label="Phone Number"
          required
          error={errors.phone}
        >
          <input
            id={fid("phone")}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="Enter your phone number"
            className={input}
            onChange={() => recheck("phone")}
            {...err("phone")}
          />
        </Field>
        <Field
          id={fid("country")}
          label="Country / Location"
          required
          error={errors.country}
        >
          <Select
            id={fid("country")}
            name="country"
            defaultValue=""
            onChange={() => recheck("country")}
            {...err("country")}
          >
            <option value="" disabled>
              Select country or region
            </option>
            {COUNTRIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </Select>
        </Field>

        <h3 className="mt-2 text-[18px] font-semibold text-black-2 md:col-span-2">
          Professional Background
        </h3>

        <div className="md:col-span-2">
          <Field
            id={fid("profileUrl")}
            label="LinkedIn / GitHub / Portfolio URL (Optional)"
            error={errors.profileUrl}
          >
            <input
              id={fid("profileUrl")}
              name="profileUrl"
              type="url"
              inputMode="url"
              autoComplete="url"
              placeholder="Enter your profile link (e.g. LinkedIn, GitHub, portfolio)"
              className={input}
              onChange={() => recheck("profileUrl")}
              {...err("profileUrl")}
            />
          </Field>
        </div>
        <Field
          id={fid("experience")}
          label="Years of Relevant Experience"
          required
          error={errors.experience}
        >
          <Select
            id={fid("experience")}
            name="experience"
            defaultValue=""
            onChange={() => recheck("experience")}
            {...err("experience")}
          >
            <option value="" disabled>
              Select experience level
            </option>
            {EXPERIENCE_LEVELS.map((level) => (
              <option key={level} value={level}>
                {level}
              </option>
            ))}
          </Select>
        </Field>
        <Field
          id={fid("currentRole")}
          label="Current Role / Position"
          error={errors.currentRole}
        >
          <input
            id={fid("currentRole")}
            name="currentRole"
            autoComplete="organization-title"
            placeholder="e.g. Robotics Engineer"
            className={input}
            onChange={() => recheck("currentRole")}
            {...err("currentRole")}
          />
        </Field>

        <div className="md:col-span-2">
          <label
            htmlFor={fid("whyJoin")}
            className="mt-2 mb-2 block text-[18px] font-semibold text-black-2"
          >
            Why Join NexGen?{" "}
            <span className="text-error" aria-hidden>
              *
            </span>
          </label>
          <textarea
            id={fid("whyJoin")}
            name="whyJoin"
            rows={4}
            required
            placeholder="Tell us about your interest, relevant experience and what you would like to contribute to NexGen."
            className={`${input} h-auto min-h-[116px] resize-y py-3 text-[15px]`}
            onChange={() => recheck("whyJoin")}
            {...err("whyJoin")}
          />
          <FieldError id={fid("whyJoin")} message={errors.whyJoin} />
        </div>

        <div className="md:col-span-2">
          <span
            id={`${fid("cv")}-label`}
            className="mt-1 mb-2 block text-[16px] font-medium text-black-2"
          >
            Upload CV / Resume{" "}
            <span className="text-error" aria-hidden>
              *
            </span>
          </span>
          <input
            ref={fileRef}
            id={fid("cv")}
            name="cv"
            type="file"
            accept={CV_ACCEPT}
            className="sr-only"
            tabIndex={-1}
            aria-labelledby={`${fid("cv")}-label`}
            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              pickFile(e.target.files?.[0] ?? null)
            }
          />
          {file ? (
            <div className="flex items-center gap-4 rounded-xl border border-brand-green/40 bg-surface-leaf px-4 py-4 sm:px-5">
              <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-white text-accent-green ring-1 ring-brand-green/25">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.8}
                  strokeLinejoin="round"
                  aria-hidden
                  className="size-6"
                >
                  <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z" />
                  <path d="M14 3v5h5M9 13h6M9 17h4" strokeLinecap="round" />
                </svg>
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[15px] font-medium text-black-2">
                  {file.name}
                </p>
                <p className="text-[13px] text-grey-3">
                  {formatBytes(file.size)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  if (fileRef.current) fileRef.current.value = "";
                  pickFile(null);
                  document.getElementById(`${fid("cv")}-drop`)?.focus();
                }}
                className="rounded-md px-3 py-2 text-[14px] font-medium text-grey-2 underline-offset-2 hover:text-error hover:underline"
              >
                Remove
              </button>
            </div>
          ) : (
            <label
              id={`${fid("cv")}-drop`}
              htmlFor={fid("cv")}
              tabIndex={0}
              role="button"
              aria-describedby={
                errors.cv ? `${fid("cv")}-error` : `${fid("cv")}-hint`
              }
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  fileRef.current?.click();
                }
              }}
              onDragOver={(e) => {
                e.preventDefault();
                setDragging(true);
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={onDrop}
              className={`flex cursor-pointer items-center justify-center gap-4 rounded-xl border-2 border-dashed px-4 py-8 text-left transition-colors outline-none focus-visible:border-brand-green focus-visible:ring-3 focus-visible:ring-brand-green/20 sm:py-10 ${
                dragging
                  ? "border-brand-green bg-surface-leaf"
                  : errors.cv
                    ? "border-error/60 bg-error/[0.03]"
                    : "border-grey-4/70 hover:border-brand-green/60 hover:bg-surface-alt"
              }`}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.8}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
                className="size-7 shrink-0 text-[#1d4f5c]"
              >
                <path d="M12 15V4m0 0-4 4m4-4 4 4M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" />
              </svg>
              <span>
                <span className="block text-[15px] text-black-2 sm:text-[16px]">
                  Drag and drop your file here, or{" "}
                  <span className="font-medium text-accent-green underline underline-offset-2">
                    click to browse
                  </span>
                </span>
                <span
                  id={`${fid("cv")}-hint`}
                  className="block text-[13px] text-grey-3"
                >
                  PDF, DOC or DOCX (Max 5 MB)
                </span>
              </span>
            </label>
          )}
          <FieldError id={fid("cv")} message={errors.cv} />
        </div>
      </div>

      {notice && (
        <p
          role="alert"
          className="mt-6 rounded-lg border border-error/30 bg-error/[0.06] px-4 py-3 text-[15px] text-[#b42318]"
        >
          {notice}
        </p>
      )}

      <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[13px] text-grey-3">
          By applying you agree to our{" "}
          <Link
            href="/privacy-policy"
            className="text-accent-green underline underline-offset-2"
          >
            Privacy Policy
          </Link>
          .
        </p>
        <div className="grid grid-cols-[auto_1fr] gap-3 sm:flex">
          <button
            type="button"
            onClick={onClose}
            className="h-12 rounded-btn border border-[#cfd6de] bg-white px-7 text-base font-semibold text-black-2 transition-colors hover:bg-surface-muted"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={pending}
            aria-busy={pending}
            className="group inline-flex h-12 items-center justify-center gap-2 rounded-btn bg-brand-lime px-5 text-base font-semibold whitespace-nowrap text-black-3 transition-colors hover:bg-[#8ae63f] disabled:cursor-progress disabled:opacity-80 sm:px-6"
          >
            {pending ? (
              <>
                <span
                  aria-hidden
                  className="size-4 animate-spin rounded-full border-2 border-black-3/30 border-t-black-3"
                />
                Submitting…
              </>
            ) : (
              <>
                Submit Application
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.25}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                  className="size-4 transition-transform group-hover:translate-x-0.5"
                >
                  <path d="m9 5 7 7-7 7" />
                </svg>
              </>
            )}
          </button>
        </div>
      </div>
    </form>
  );
}

function Field({
  id,
  label: text,
  required,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className={label}>
        {text}
        {required && <span aria-hidden> *</span>}
      </label>
      {children}
      <FieldError id={id} message={error} />
    </div>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={`${id}-error`} className="mt-1.5 text-[13px] text-[#b42318]">
      {message}
    </p>
  );
}

function Select(props: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div className="relative">
      <select
        {...props}
        className={`${input} appearance-none pr-11 invalid:text-[#9aa1ab] [&>option]:text-black-2`}
        required
      />
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
        className="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2 text-grey-2"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </div>
  );
}
