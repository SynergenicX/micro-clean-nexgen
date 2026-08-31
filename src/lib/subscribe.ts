export type SubscribeResult = { ok: boolean; message: string };

/**
 * ── NOT CONNECTED YET ────────────────────────────────────────────────────────
 *
 * The newsletter panel's only link to the outside world, kept apart from the
 * form the same way `submitEnquiry` is: markup, validation, pending and result
 * states are finished and all route through here, so connecting a list is a
 * change to this function alone.
 *
 * Like the contact forms it reports failure rather than a fake success — an
 * address silently dropped is worse than one the visitor knows was not taken.
 *
 * To connect it, replace the body with one of:
 *
 *   • Server Action + list provider (recommended). Add "use server" to a new
 *     action file and call Mailchimp/Resend Audiences/Buttondown there so the
 *     API key stays on the server. Same-origin, so the existing
 *     `form-action 'self'` CSP needs no change.
 *
 *   • The provider's own hosted endpoint. `fetch` it here — and add that host
 *     to `connect-src` in next.config.ts, or the CSP will block the request.
 *
 * Either way this is a public endpoint that writes to a mailing list, so add a
 * honeypot field and a rate limit before going live, and send a confirmation
 * email rather than subscribing an address on a single unverified POST.
 */
export async function subscribeToNewsletter(
  email: string,
): Promise<SubscribeResult> {
  if (process.env.NODE_ENV === "development") {
    console.info("[newsletter] address captured but not stored:", email);
  }

  return {
    ok: false,
    message:
      "Sign-up is not connected yet. Please email us directly in the meantime — we are setting this up.",
  };
}
