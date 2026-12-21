// Reads and checks a contact-form submission. The browser uses it before
// handing off to WhatsApp and the server action uses it before emailing, so
// both apply exactly the same rules.

import { BUDGETS, CUSTOM_BUDGET, SERVICE_OPTIONS, type Currency } from "./content";
import type { Enquiry } from "./enquiry-email";

export type ContactField = "name" | "email" | "budget" | "message";
export type ContactErrors = Partial<Record<ContactField, string>>;
export type EnquiryDetails = Omit<Enquiry, "receivedAt">;

/** Order errors are listed and focused in, with the input that shows each. */
export const FIELD_INPUTS: [ContactField, string][] = [
  ["name", "name"],
  ["email", "email"],
  ["budget", "budgetCustom"],
  ["message", "message"],
];

const EMAIL = /^[^\s@<>()",;]+@[^\s@<>()",;]+\.[^\s@<>()",;]+$/;
const SYMBOL: Record<Currency, string> = { NGN: "₦", USD: "$" };
export const CUSTOM_BUDGET_MAX = 40;

export function readEnquiry(formData: FormData): { details: EnquiryDetails; errors: ContactErrors; isBot: boolean } {
  const raw = (key: string) => String(formData.get(key) ?? "");
  // Single-line fields: collapse any line breaks or runs of spaces.
  const get = (key: string, max = 300) => raw(key).replace(/\s+/g, " ").trim().slice(0, max);

  const currency: Currency = get("currency") === "USD" ? "USD" : "NGN";
  const choice = get("budget");
  const errors: ContactErrors = {};

  // A typed figure is shown with the chosen currency's symbol, so drop any the
  // visitor added themselves ("₦750k", "N750k", "USD 900").
  let budget: string | undefined;
  if (choice === CUSTOM_BUDGET) {
    const amount = get("budgetCustom", CUSTOM_BUDGET_MAX).replace(/^(?:₦|\$|ngn|usd|n(?=\s*\d))\s*/i, "");
    if (amount) budget = `${SYMBOL[currency]}${amount} (custom)`;
    else errors.budget = "Type your budget, or pick a range.";
  } else if ((BUDGETS[currency] as readonly string[]).includes(choice)) {
    budget = choice;
  }

  const details: EnquiryDetails = {
    name: get("name", 120),
    email: get("email", 254),
    company: get("company", 120) || undefined,
    phone: get("phone", 40) || undefined,
    services: formData
      .getAll("services")
      .map(String)
      .filter((s) => (SERVICE_OPTIONS as readonly string[]).includes(s)),
    budget,
    message: raw("message").trim().slice(0, 5000),
  };

  if (!details.name) errors.name = "Please tell us your name.";
  if (!details.email) errors.email = "We need an email to reply to.";
  else if (!EMAIL.test(details.email)) errors.email = "That email doesn't look right.";
  if (!details.message) errors.message = "A line or two about the project helps us prepare.";

  // Honeypot: people never see the "website" field; bots fill it in.
  return { details, errors, isBot: !!get("website") };
}

/** The enquiry as a WhatsApp message (*bold* labels are WhatsApp formatting). */
export function whatsappEnquiry(d: EnquiryDetails): string {
  const lines = [
    "Hi Philtech, I’d like to book a free consultation.",
    "",
    `*Name:* ${d.name}`,
    `*Email:* ${d.email}`,
    d.company && `*Company:* ${d.company}`,
    d.phone && `*Phone:* ${d.phone}`,
    d.services.length > 0 && `*Needs:* ${d.services.join(", ")}`,
    d.budget && `*Budget:* ${d.budget}`,
    "",
    "*About the project*",
    d.message,
  ];
  return lines.filter((line): line is string => typeof line === "string").join("\n");
}
