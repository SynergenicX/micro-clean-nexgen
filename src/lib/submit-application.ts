/**
 * The job-application form's schema, shared verbatim by the browser (instant
 * feedback) and the `/careers/apply` route handler (the check that counts), so
 * the two can never disagree. No Node APIs here — it ships to the client.
 */

export const CV_MAX_BYTES = 5 * 1024 * 1024;

const CV_TYPES = {
  pdf: "application/pdf",
  doc: "application/msword",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
} as const;

export const CV_ACCEPT = ".pdf,.doc,.docx," + Object.values(CV_TYPES).join(",");

export const EXPERIENCE_LEVELS = [
  "Student / no professional experience",
  "Less than 1 year",
  "1–2 years",
  "3–5 years",
  "6–10 years",
  "More than 10 years",
] as const;

/** Hong Kong first (where the team is), then alphabetical, then "Other". */
export const COUNTRIES = [
  "Hong Kong SAR",
  "Australia",
  "Bangladesh",
  "Canada",
  "Mainland China",
  "France",
  "Germany",
  "India",
  "Indonesia",
  "Japan",
  "Macao SAR",
  "Malaysia",
  "Netherlands",
  "New Zealand",
  "Pakistan",
  "Philippines",
  "Singapore",
  "South Korea",
  "Sri Lanka",
  "Taiwan",
  "Thailand",
  "United Arab Emirates",
  "United Kingdom",
  "United States",
  "Vietnam",
  "Other",
] as const;

/** Value of the position select when the applicant is not choosing a listed role. */
export const GENERAL_APPLICATION = "general";

const FIELD_LIMITS = {
  fullName: 120,
  email: 200,
  phone: 40,
  profileUrl: 300,
  currentRole: 120,
  whyJoin: 3000,
} as const;

export type ApplicationField =
  | "position"
  | "fullName"
  | "email"
  | "phone"
  | "country"
  | "profileUrl"
  | "experience"
  | "currentRole"
  | "whyJoin"
  | "cv";

export type FieldErrors = Partial<Record<ApplicationField, string>>;

export type ApplicationResult =
  | { ok: true; message: string }
  | { ok: false; message: string; fieldErrors?: FieldErrors };

/** Minimal file shape so the same check runs on a browser File and a server Blob. */
type FileLike = { name: string; size: number; type: string };

function extension(name: string) {
  const dot = name.lastIndexOf(".");
  return dot === -1 ? "" : name.slice(dot + 1).toLowerCase();
}

export function validateCv(
  file: FileLike | null | undefined,
): string | undefined {
  if (!file || file.size === 0) return "Please attach your CV or résumé.";
  const ext = extension(file.name);
  if (!(ext in CV_TYPES)) return "Your CV must be a PDF, DOC or DOCX file.";
  if (file.size > CV_MAX_BYTES) return "Your CV must be 5 MB or smaller.";
  return undefined;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^[+()\-.\s\d]{6,}$/;

/**
 * Validates the text fields. `positions` is the list of slugs currently open,
 * so a stale tab cannot apply for a role that has since closed.
 */
export function validateApplication(
  values: Partial<Record<Exclude<ApplicationField, "cv">, string>>,
  positions: readonly string[],
): FieldErrors {
  const errors: FieldErrors = {};
  const v = (key: keyof typeof values) => (values[key] ?? "").trim();

  const position = v("position");
  if (!position) errors.position = "Choose the position you are applying for.";
  else if (position !== GENERAL_APPLICATION && !positions.includes(position)) {
    errors.position =
      "This position is no longer open — please choose another.";
  }

  const fullName = v("fullName");
  if (fullName.length < 2) errors.fullName = "Enter your full name.";
  else if (fullName.length > FIELD_LIMITS.fullName)
    errors.fullName = "That name is too long.";

  const email = v("email");
  if (!EMAIL.test(email) || email.length > FIELD_LIMITS.email) {
    errors.email = "Enter a valid email address.";
  }

  const phone = v("phone");
  if (
    !PHONE.test(phone) ||
    phone.replace(/\D/g, "").length < 6 ||
    phone.length > FIELD_LIMITS.phone
  ) {
    errors.phone = "Enter a valid phone number, including the country code.";
  }

  const country = v("country");
  if (!(COUNTRIES as readonly string[]).includes(country)) {
    errors.country = "Select your country or region.";
  }

  const profileUrl = v("profileUrl");
  if (profileUrl) {
    let ok = profileUrl.length <= FIELD_LIMITS.profileUrl;
    try {
      const url = new URL(
        /^https?:\/\//i.test(profileUrl) ? profileUrl : `https://${profileUrl}`,
      );
      ok &&= url.hostname.includes(".");
    } catch {
      ok = false;
    }
    if (!ok)
      errors.profileUrl = "Enter a valid link, e.g. linkedin.com/in/your-name.";
  }

  if (!(EXPERIENCE_LEVELS as readonly string[]).includes(v("experience"))) {
    errors.experience = "Select your years of relevant experience.";
  }

  if (v("currentRole").length > FIELD_LIMITS.currentRole) {
    errors.currentRole = "Please shorten your current role.";
  }

  const whyJoin = v("whyJoin");
  if (whyJoin.length < 20) {
    errors.whyJoin = "Tell us a little more — at least a couple of sentences.";
  } else if (whyJoin.length > FIELD_LIMITS.whyJoin) {
    errors.whyJoin = `Please keep this under ${FIELD_LIMITS.whyJoin} characters.`;
  }

  return errors;
}

/** Posts the form to the same-origin route handler. Never throws. */
export async function submitApplication(
  form: FormData,
): Promise<ApplicationResult> {
  try {
    const response = await fetch("/careers/apply", {
      method: "POST",
      body: form,
    });
    const data = (await response
      .json()
      .catch(() => null)) as ApplicationResult | null;
    if (data && typeof data.ok === "boolean") return data;
    return { ok: false, message: "Something went wrong. Please try again." };
  } catch {
    return {
      ok: false,
      message:
        "We couldn't reach the server. Check your connection and try again.",
    };
  }
}
