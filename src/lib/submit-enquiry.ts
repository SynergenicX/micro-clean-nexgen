export type EnquiryPayload = {
  /** Which of the four forms was used: general | product | cleaning | partnerships. */
  enquiryType: string;
  fields: Record<string, string>;
};

export type EnquiryResult = { ok: boolean; message: string };

/**
 * ── NOT CONNECTED YET ────────────────────────────────────────────────────────
 *
 * The only place the contact forms talk to the outside world. Everything else
 * — markup, validation, pending and result states — is finished and calls
 * straight through here, so wiring a real destination is a change to this
 * function alone.
 *
 * It deliberately reports failure rather than a fake success: a form that
 * silently drops an enquiry is worse than one that admits it cannot send yet.
 *
 * To connect it, replace the body with one of:
 *
 *   • Server Action + email provider (recommended). Add "use server" to a new
 *     action file, post to Resend/SendGrid there so the API key stays on the
 *     server, and call it from here. Same-origin, so the existing
 *     `form-action 'self'` CSP needs no change.
 *
 *   • Third-party form service (Formspree, Web3Forms). `fetch` their endpoint
 *     here — and add that host to `connect-src` in next.config.ts, or the CSP
 *     will block the request.
 *
 * Either way, add spam protection before going live: a honeypot field costs
 * nothing, and a rate limit or CAPTCHA matters for a public endpoint.
 */
export async function submitEnquiry(
  payload: EnquiryPayload,
): Promise<EnquiryResult> {
  if (process.env.NODE_ENV === "development") {
    // Visible while developing so the shape of a submission is easy to check.
    console.info("[contact] enquiry captured but not sent:", payload);
  }

  return {
    ok: false,
    message:
      "Sending is not connected yet. Please email us directly in the meantime — we are setting this up.",
  };
}
