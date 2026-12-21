"use client";

import { startTransition, useActionState, useEffect, useRef, useState, type FormEvent } from "react";
import { sendEnquiry, type ContactState } from "@/app/actions";
import { BUDGETS, CONTACT_CHANNEL, CUSTOM_BUDGET, SERVICE_OPTIONS, whatsappLink, type Currency } from "@/lib/content";
import { CUSTOM_BUDGET_MAX, FIELD_INPUTS, readEnquiry, whatsappEnquiry, type ContactErrors } from "@/lib/enquiry";
import { cn } from "@/lib/cn";
import { ActionButton, Button } from "./ui/button";
import { WhatsApp } from "./ui/icons";
import { Mark } from "./ui/logo";

/* ── Pieces ──────────────────────────────────────────────────────────────── */

function Field({
  name,
  label,
  type = "text",
  error,
  autoComplete,
  multiline,
}: {
  name: string;
  label: string;
  type?: string;
  error?: string;
  autoComplete?: string;
  multiline?: boolean;
}) {
  // Figma "Field": 64px (text) or 150px (area) with a 1px underline;
  // focus brightens the line and the placeholder to 90% white.
  const shared = cn(
    "peer w-full border-b bg-transparent text-[17px] leading-[20.4px] text-white outline-none transition-colors duration-[450ms] placeholder:text-white/62 placeholder:transition-colors focus:border-white/90 focus:placeholder:text-white/90",
    error ? "border-[#ff8a7a]/70" : "border-white/18",
  );
  const errorId = `${name}-error`;
  return (
    <label className="block">
      <span className="sr-only">{label}</span>
      {multiline ? (
        <textarea
          name={name}
          placeholder={label}
          aria-invalid={!!error}
          aria-describedby={error ? errorId : undefined}
          className={cn(shared, "h-[150px] resize-none pt-[22px]")}
        />
      ) : (
        <input
          name={name}
          type={type}
          placeholder={label}
          autoComplete={autoComplete}
          aria-invalid={!!error}
          aria-describedby={error ? errorId : undefined}
          className={cn(shared, "h-16")}
        />
      )}
      {error && (
        <span id={errorId} className="mt-2 block text-[13px] text-[#ff8a7a]">
          {error}
        </span>
      )}
    </label>
  );
}

function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: string }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={cn(
        "cursor-pointer rounded-full border px-[18px] py-[11px] text-[15px] leading-[18px] transition-colors duration-[450ms] ease-expo",
        on ? "border-white bg-white text-ink-deep" : "border-white/20 text-white/75 hover:border-white/45 hover:text-white",
      )}
    >
      {children}
    </button>
  );
}

function CurrencySwitch({ value, onChange }: { value: Currency; onChange: (c: Currency) => void }) {
  const options: { id: Currency; label: string }[] = [
    { id: "NGN", label: "₦ NGN" },
    { id: "USD", label: "$ USD" },
  ];
  return (
    <div role="radiogroup" aria-label="Currency" className="relative flex gap-0.5 rounded-full border border-white/10 bg-white/6 p-[3px]">
      <span
        aria-hidden
        className="absolute top-[3px] bottom-[3px] left-[3px] w-[calc(50%-4px)] rounded-full bg-white transition-transform duration-400 ease-expo"
        style={{ transform: value === "USD" ? "translateX(calc(100% + 2px))" : "none" }}
      />
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          role="radio"
          aria-checked={value === o.id}
          onClick={() => onChange(o.id)}
          className={cn(
            "relative w-[68px] cursor-pointer rounded-full py-1.5 text-sm leading-[16.8px] transition-colors duration-400",
            value === o.id ? "text-ink-deep" : "text-white/70 hover:text-white",
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}


function CustomBudget({ currency, error }: { currency: Currency; error?: string }) {
  const errorId = "budget-error";
  return (
    <div className="mt-6">
      <label
        className={cn(
          "flex h-14 items-center gap-2 border-b text-[17px] leading-[20.4px] transition-colors duration-[450ms] focus-within:border-white/90",
          error ? "border-[#ff8a7a]/70" : "border-white/18",
        )}
      >
        <span className="sr-only">Your budget in {currency}</span>
        <span aria-hidden className="text-white/62">
          {currency === "NGN" ? "₦" : "$"}
        </span>
        <input
          name="budgetCustom"
          autoFocus
          maxLength={CUSTOM_BUDGET_MAX}
          autoComplete="off"
          placeholder={currency === "NGN" ? "Your budget, e.g. 750k" : "Your budget, e.g. 800"}
          aria-invalid={!!error}
          aria-describedby={error ? errorId : undefined}
          className="min-w-0 flex-1 bg-transparent text-white outline-none placeholder:text-white/40"
        />
      </label>
      {error && (
        <span id={errorId} className="mt-2 block text-[13px] text-[#ff8a7a]">
          {error}
        </span>
      )}
    </div>
  );
}

type Handoff = { href: string; opened: boolean };

function SentDialog({ open, onClose, whatsapp }: { open: boolean; onClose: () => void; whatsapp: Handoff | null }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      // Set here rather than with autoFocus: the server-rendered `autofocus`
      // attribute would stay on "Close" whichever button should get focus.
      dialog.querySelector<HTMLElement>("[data-autofocus=true]")?.focus();
    }
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const title = !whatsapp ? "Message sent" : whatsapp.opened ? "Over to WhatsApp" : "One more step";
  const body = !whatsapp
    ? "Thanks for reaching out. We’ll read it properly and come back to you with next steps."
    : whatsapp.opened
      ? "WhatsApp has opened with your message filled in. Press send there and we’ll reply within one working day."
      : "Your browser kept WhatsApp from opening. Open it below: your message is filled in, just press send.";

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      aria-labelledby="sent-title"
      className="m-auto w-[min(460px,calc(100vw-40px))] rounded-[20px] border border-white/10 bg-card p-0 text-white backdrop:bg-ink/70 backdrop:backdrop-blur-sm open:animate-[dialog-in_.5s_var(--ease-expo)]"
    >
      <div className="flex flex-col items-center gap-[18px] px-8 py-12 text-center sm:px-12">
        {whatsapp ? <WhatsApp className="size-10 text-lime" /> : <Mark className="h-10 w-[27px]" />}
        <h2 id="sent-title" className="text-[30px] leading-9 font-light tracking-[-0.01em]">
          {title}
        </h2>
        <p className="max-w-[340px] text-[15px] leading-6 text-pretty text-white/60">{body}</p>
        <div className="flex flex-wrap justify-center gap-3">
          {whatsapp && (
            <Button href={whatsapp.href} target="_blank" rel="noopener noreferrer" onClick={onClose} data-autofocus={!whatsapp.opened}>
              Open WhatsApp
            </Button>
          )}
          <ActionButton kind="outline" onClick={onClose} data-autofocus={!whatsapp || whatsapp.opened}>
            Close
          </ActionButton>
        </div>
      </div>
    </dialog>
  );
}

/* ── Form ────────────────────────────────────────────────────────────────── */

const initial: ContactState = { status: "idle", sent: 0 };
const toWhatsApp = CONTACT_CHANNEL === "whatsapp";

export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [state, action, pending] = useActionState(sendEnquiry, initial);
  const [services, setServices] = useState<string[]>([]);
  const [currency, setCurrency] = useState<Currency>("NGN");
  const [budget, setBudget] = useState<number | "custom" | null>(null);
  const [clientErrors, setClientErrors] = useState<ContactErrors | null>(null);
  const [handoff, setHandoff] = useState<Handoff | null>(null);
  const [handled, setHandled] = useState(0);
  const [dialogOpen, setDialogOpen] = useState(false);

  // Email: `sent` only increases on success, so clear the chips and confirm.
  const sent = state.sent ?? 0;
  if (sent !== handled) {
    setHandled(sent);
    setDialogOpen(true);
    setServices([]);
    setBudget(null);
  }
  useEffect(() => {
    if (sent > 0) formRef.current?.reset();
  }, [sent]);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const { details, errors, isBot } = readEnquiry(data);

    const firstInvalid = FIELD_INPUTS.find(([field]) => errors[field]);
    if (firstInvalid && !isBot) {
      setClientErrors(errors);
      (form.elements.namedItem(firstInvalid[1]) as HTMLElement | null)?.focus();
      return;
    }
    setClientErrors(null);

    if (!toWhatsApp) {
      // Through a transition, so React doesn't reset the fields if the send fails.
      startTransition(() => action(data));
      return;
    }
    if (isBot) return;

    // Open the chat in this click handler, or popup blockers step in. The
    // form keeps its contents: nothing is sent until they press send there.
    const href = whatsappLink(whatsappEnquiry(details));
    const tab = window.open(href, "_blank");
    if (tab) tab.opener = null;
    setHandoff({ href, opened: !!tab });
    setDialogOpen(true);
  };

  const errors: ContactErrors = clientErrors ?? (state.status === "error" ? (state.errors ?? {}) : {});
  const toggleService = (s: string) =>
    setServices((cur) => (cur.includes(s) ? cur.filter((x) => x !== s) : [...cur, s]));
  const budgetValue = budget === null ? "" : budget === "custom" ? CUSTOM_BUDGET : BUDGETS[currency][budget];

  return (
    <>
      <form ref={formRef} onSubmit={onSubmit} noValidate className="mx-auto flex max-w-[760px] flex-col gap-9">
        {/* Honeypot: hidden from people and screen readers; bots fill it in. */}
        <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label>
            Website
            <input type="text" name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
        <div className="grid gap-9 sm:grid-cols-2 sm:gap-6">
          <Field name="name" label="Your name" autoComplete="name" error={errors.name} />
          <Field name="email" label="Email address" type="email" autoComplete="email" error={errors.email} />
        </div>
        <div className="grid gap-9 sm:grid-cols-2 sm:gap-6">
          <Field name="company" label="Company (optional)" autoComplete="organization" />
          <Field name="phone" label="Phone (optional)" type="tel" autoComplete="tel" />
        </div>

        <fieldset className="mt-1 sm:mt-10">
          <legend className="eyebrow mb-4 text-white/60">What do you need?</legend>
          <div className="flex flex-wrap gap-2.5">
            {SERVICE_OPTIONS.map((s) => (
              <Chip key={s} on={services.includes(s)} onClick={() => toggleService(s)}>
                {s}
              </Chip>
            ))}
          </div>
          {services.map((s) => (
            <input key={s} type="hidden" name="services" value={s} />
          ))}
        </fieldset>

        <fieldset>
          <legend className="sr-only">Budget</legend>
          <div className="mb-4 flex items-center justify-between gap-4">
            <span aria-hidden className="eyebrow text-white/62">
              Budget
            </span>
            <CurrencySwitch value={currency} onChange={setCurrency} />
          </div>
          <div className="flex flex-wrap gap-2.5">
            {BUDGETS[currency].map((label, i) => (
              <Chip key={label} on={budget === i} onClick={() => setBudget(budget === i ? null : i)}>
                {label}
              </Chip>
            ))}
            <Chip on={budget === "custom"} onClick={() => setBudget(budget === "custom" ? null : "custom")}>
              {CUSTOM_BUDGET}
            </Chip>
          </div>
          {budget === "custom" && <CustomBudget currency={currency} error={errors.budget} />}
          <input type="hidden" name="currency" value={currency} />
          <input type="hidden" name="budget" value={budgetValue} />
        </fieldset>

        <Field name="message" label="Tell us about your project" multiline error={errors.message} />

        <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
          <p
            role={state.formError ? "alert" : undefined}
            className={cn("text-[15px] leading-[18px]", state.formError ? "text-[#ff8a7a]" : "text-white/62")}
          >
            {state.formError ??
              (toWhatsApp
                ? "Opens WhatsApp with your message ready to send."
                : "We reply to every message within one working day.")}
          </p>
          <ActionButton type="submit" disabled={pending}>
            {pending ? "Sending…" : toWhatsApp ? "Send on WhatsApp" : "Send message"}
          </ActionButton>
        </div>
      </form>

      <SentDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        whatsapp={toWhatsApp ? handoff : null}
      />
    </>
  );
}
