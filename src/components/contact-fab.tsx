"use client";

import { useSyncExternalStore } from "react";
import { PHONE, WHATSAPP_GREETING, whatsappLink } from "@/lib/content";
import { cn } from "@/lib/cn";
import { Phone, WhatsApp } from "./ui/icons";

function subscribe(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

/** Floating "Call" and "Chat on WhatsApp" buttons, bottom right on every screen. */
export function ContactFab() {
  // On large screens the hero's "Scroll to explore" cue sits in this corner,
  // so the buttons wait until the page has moved past it.
  const pastCue = useSyncExternalStore(
    subscribe,
    () => window.scrollY > 280,
    () => false,
  );

  return (
    <div className="enter-up fixed right-[clamp(16px,2.2vw,32px)] bottom-[clamp(16px,2.2vw,32px)] z-40">
      <div
        className={cn(
          "flex items-center gap-2.5 transition-[opacity,translate,visibility] duration-500 ease-expo",
          !pastCue && "lg:invisible lg:translate-y-3 lg:opacity-0",
        )}
      >
        <a
          href={PHONE.href}
          aria-label={`Call us on ${PHONE.display}`}
          title={`Call ${PHONE.display}`}
          className="grid size-[52px] place-items-center rounded-full border border-white/12 bg-ink-deep/88 text-white shadow-[0_10px_30px_-10px_rgb(0_0_0/0.5)] backdrop-blur-md transition-[background-color,color,translate] duration-[450ms] ease-expo hover:-translate-y-0.5 hover:bg-ink-deep hover:text-lime"
        >
          <Phone className="size-5" />
        </a>
        <a
          href={whatsappLink(WHATSAPP_GREETING)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
          className="flex h-[52px] items-center gap-2.5 rounded-full bg-lime px-[15px] text-[15px] leading-[18px] text-ink-deep shadow-[0_10px_30px_-10px_rgb(0_0_0/0.5)] transition-[translate] duration-[450ms] ease-expo hover:-translate-y-0.5 sm:pr-[22px] sm:pl-[18px]"
        >
          <WhatsApp className="size-[22px]" />
          <span className="hidden sm:inline">Chat on WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
