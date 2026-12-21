"use client";

import { useState, useSyncExternalStore } from "react";
import { NAV_LINKS } from "@/lib/content";
import { cn } from "@/lib/cn";
import { Button } from "./ui/button";
import { Logo } from "./ui/logo";

function subscribe(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

export function Nav() {
  // "Proto / Home": once the page scrolls, the bar condenses to 84px with a
  // blurred, 78% ink background and a hairline underneath.
  const scrolled = useSyncExternalStore(
    subscribe,
    () => window.scrollY > 24,
    () => false,
  );
  const [open, setOpen] = useState(false);
  const solid = scrolled || open;

  return (
    <header
      className={cn(
        "nav-enter fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-500",
        solid ? "border-white/6 bg-ink/78 backdrop-blur-[24px]" : "border-transparent",
      )}
    >
      <nav
        aria-label="Main"
        className={cn(
          "wrap flex items-center justify-between transition-[height] duration-500 ease-expo",
          scrolled ? "h-[84px]" : "h-24",
        )}
      >
        <a href="#top" aria-label="Philtech, back to top" className="shrink-0">
          <Logo className="text-[25px]" />
        </a>

        <ul className="hidden items-center gap-[52px] md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-[15px] leading-[18px] text-white/62 transition-colors duration-[450ms] hover:text-white"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <Button href="#contact" className="max-sm:py-3 max-sm:pr-5 max-sm:pl-5 max-sm:hover:pr-4">
            Book a call
          </Button>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
            className="relative grid size-11 cursor-pointer place-items-center rounded-full border border-white/22 md:hidden"
          >
            <span
              className={cn(
                "absolute h-px w-4 bg-white transition-transform duration-300",
                open ? "rotate-45" : "-translate-y-[3px]",
              )}
            />
            <span
              className={cn(
                "absolute h-px w-4 bg-white transition-transform duration-300",
                open ? "-rotate-45" : "translate-y-[3px]",
              )}
            />
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        className={cn(
          "grid transition-[grid-template-rows] duration-500 ease-expo md:hidden",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <ul className="wrap overflow-hidden">
          {NAV_LINKS.map((link) => (
            <li key={link.href} className="border-t border-white/8 first:border-t-0">
              <a
                href={link.href}
                tabIndex={open ? 0 : -1}
                onClick={() => setOpen(false)}
                className="block py-4 text-[22px] font-light text-white/80 hover:text-white"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="h-4" />
        </ul>
      </div>
    </header>
  );
}
