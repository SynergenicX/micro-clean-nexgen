export type EnquiryPayload = {
  /** Which form was used: general | facility | partnerships. */
  enquiryType: string;
  /** Already validated and trimmed by the server action. */
  fields: Record<string, string>;
};

export type EnquiryResult = { ok: boolean; message: string };

/**
 * ── NOT CONNECTED YET ────────────────────────────────────────────────────────
 *
 * The delivery seam. It now runs on the server only: the contact forms call
 * the `sendEnquiry` server action (src/app/contact/actions.ts), which
 * validates the submission and drops honeypot hits before calling this. So
 * connecting a real destination is a change to this function alone, and any
 * API key used here never reaches the browser.
 *
 * It deliberately reports failure rather than a fake success: a form that
 * silently drops an enquiry is worse than one that admits it cannot send yet.
 *
 * To connect it, replace the body with e.g. a Resend/SendGrid call (key in a
 * server env var) or a CRM webhook. Requests from the server are not subject
 * to the page CSP. Add a rate limit before going live.
 */
export async function submitEnquiry(
  payload: EnquiryPayload,
): Promise<EnquiryResult> {
  if (process.env.NODE_ENV === "development") {
    // Visible in the dev server log so the shape of a submission is easy to check.
    console.info("[contact] enquiry captured but not sent:", payload);
  }

  return {
    ok: false,
    message:
      "Sending is not connected yet. Please email us directly at info@microcleannexgen.com in the meantime.",
  };
}
