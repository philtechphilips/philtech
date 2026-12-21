"use server";

import { readEnquiry, type ContactErrors } from "@/lib/enquiry";
import { buildEnquiryEmail, type Enquiry } from "@/lib/enquiry-email";

// Used when CONTACT_CHANNEL in src/lib/content.ts is "email".

export type ContactState = {
  status: "idle" | "success" | "error";
  errors?: ContactErrors;
  /** Problem with sending (not with what the visitor typed). */
  formError?: string;
  /** Increments on every successful send so the client can react to it. */
  sent?: number;
};

const SEND_FAILED = "Sorry, your message didn’t go through. Please try again in a moment.";

/**
 * Sends the enquiry with Resend (https://resend.com).
 * Needs RESEND_API_KEY and CONTACT_TO_EMAIL; see .env.example.
 */
async function deliver(enquiry: Enquiry): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL || "Philtech Website <onboarding@resend.dev>";

  if (!apiKey || !to) {
    console.error("[contact] Not sent: set RESEND_API_KEY and CONTACT_TO_EMAIL (see .env.example).");
    return false;
  }

  const { subject, html, text } = buildEnquiryEmail(enquiry);
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: to.split(",").map((s) => s.trim()),
        reply_to: enquiry.email,
        subject,
        html,
        text,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error(`[contact] Resend rejected the email (${res.status}):`, await res.text());
      return false;
    }
    return true;
  } catch (err) {
    console.error("[contact] Could not reach Resend:", err);
    return false;
  }
}

export async function sendEnquiry(prev: ContactState, formData: FormData): Promise<ContactState> {
  const { details, errors, isBot } = readEnquiry(formData);

  // Honeypot filled in: pretend it worked so the bot moves on.
  if (isBot) return { status: "success", sent: (prev.sent ?? 0) + 1 };
  if (Object.keys(errors).length) return { status: "error", errors, sent: prev.sent };

  const ok = await deliver({ ...details, receivedAt: new Date().toISOString() });
  if (!ok) return { status: "error", formError: SEND_FAILED, sent: prev.sent };
  return { status: "success", sent: (prev.sent ?? 0) + 1 };
}
