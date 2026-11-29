"use server";

import { isEnquiryId, validateEnquiry, type FieldErrors } from "@/lib/contact";
import { submitEnquiry } from "@/lib/submit-enquiry";

export type SendEnquiryResult = {
  ok: boolean;
  message: string;
  errors?: FieldErrors;
};

/**
 * The contact forms' only server entry point. It re-runs the same validation
 * the browser ran (never trust the client), drops bot submissions caught by
 * the honeypot, then hands a clean payload to the delivery seam.
 */
export async function sendEnquiry(input: {
  enquiryType: string;
  fields: Record<string, string>;
  /** Honeypot: hidden from people, filled in by naive bots. */
  website?: string;
}): Promise<SendEnquiryResult> {
  if (input.website) {
    // Pretend it worked so the bot learns nothing.
    return { ok: true, message: "Thank you — your enquiry has been sent." };
  }

  if (!isEnquiryId(input.enquiryType)) {
    return { ok: false, message: "Unknown enquiry type." };
  }

  const checked = validateEnquiry(input.enquiryType, input.fields ?? {});
  if (!checked.ok) {
    return {
      ok: false,
      message: "Please check the highlighted fields and try again.",
      errors: checked.errors,
    };
  }

  return submitEnquiry({
    enquiryType: input.enquiryType,
    fields: checked.values,
  });
}
