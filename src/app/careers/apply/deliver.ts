/* Imported only by the sibling route handler, so it never reaches a client
   bundle. */

export type Application = {
  position: string;
  positionTitle: string;
  fullName: string;
  email: string;
  phone: string;
  country: string;
  profileUrl: string;
  experience: string;
  currentRole: string;
  whyJoin: string;
  cv: { name: string; type: string; size: number; bytes: ArrayBuffer };
};

/**
 * ── NOT CONNECTED YET ────────────────────────────────────────────────────────
 *
 * The one place a validated job application leaves the site. Everything
 * before this — the form, client + server validation, file-signature checks,
 * the same-origin check and rate limiting — is finished, so going live is a
 * change to this function alone.
 *
 * Like the contact forms' `submitEnquiry`, it reports failure rather than a
 * fake success, so nobody believes an application was received when it wasn't.
 *
 * To connect it (runs on the server, so API keys stay secret):
 *   • Email provider (e.g. Resend / SendGrid / SES): send to the hiring inbox
 *     with `cv.bytes` as an attachment, then `return true`.
 *   • Or store the CV in private object storage and email a signed link.
 * Read credentials from environment variables, never from client code.
 */
export async function deliverApplication(
  application: Application,
): Promise<boolean> {
  if (process.env.NODE_ENV === "development") {
    const { cv, ...rest } = application;
    console.info("[careers] application captured but not sent:", {
      ...rest,
      cv: { name: cv.name, type: cv.type, size: cv.size },
    });
  }
  return false;
}
