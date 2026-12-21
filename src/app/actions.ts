"use server";

import { BUDGETS, SERVICE_OPTIONS, type Currency } from "@/lib/content";
import { buildEnquiryEmail, type Enquiry } from "@/lib/enquiry-email";

export type ContactField = "name" | "email" | "message";

export type ContactState = {
  status: "idle" | "success" | "error";
  errors?: Partial<Record<ContactField, string>>;
  /** Problem with sending (not with what the visitor typed). */
  formError?: string;
  /** Increments on every successful send so the client can react to it. */
  sent?: number;
};

const EMAIL = /^[^\s@<>()",;]+@[^\s@<>()",;]+\.[^\s@<>()",;]+$/;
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
  const raw = (key: string) => String(formData.get(key) ?? "");
  // Single-line fields: collapse any line breaks or runs of spaces.
  const get = (key: string, max = 300) => raw(key).replace(/\s+/g, " ").trim().slice(0, max);

  // Honeypot: people never see this field; bots fill it. Pretend it worked.
  if (get("website")) return { status: "success", sent: (prev.sent ?? 0) + 1 };

  const name = get("name", 120);
  const email = get("email", 254);
  const message = raw("message").trim().slice(0, 5000);
  const currency = (get("currency") === "USD" ? "USD" : "NGN") as Currency;
  const budget = get("budget");
  const services = formData
    .getAll("services")
    .map(String)
    .filter((s) => (SERVICE_OPTIONS as readonly string[]).includes(s));

  const errors: ContactState["errors"] = {};
  if (!name) errors.name = "Please tell us your name.";
  if (!email) errors.email = "We need an email to reply to.";
  else if (!EMAIL.test(email)) errors.email = "That email doesn't look right.";
  if (!message) errors.message = "A line or two about the project helps us prepare.";
  if (Object.keys(errors).length) return { status: "error", errors, sent: prev.sent };

  const ok = await deliver({
    name,
    email,
    company: get("company", 120) || undefined,
    phone: get("phone", 40) || undefined,
    services,
    budget: (BUDGETS[currency] as readonly string[]).includes(budget) ? budget : undefined,
    message,
    receivedAt: new Date().toISOString(),
  });

  if (!ok) return { status: "error", formError: SEND_FAILED, sent: prev.sent };
  return { status: "success", sent: (prev.sent ?? 0) + 1 };
}
