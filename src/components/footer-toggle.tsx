"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { FOOTER_TOGGLE } from "@/lib/content";
import { cn } from "@/lib/cn";
import { useInView, useLoop } from "./ui/in-view";

const TIMING = [3300, 3300, 3300, 3300] as const;

/**
 * "Service toggle": cycles UI/UX → Web → Mobile → Cloud every 2.8s on its own;
 * clicking an item jumps to it. The white pill slides between items.
 */
export function FooterToggle() {
  const [ref, inView] = useInView<HTMLDivElement>({ once: false, rootMargin: "0px" });
  const [picked, setPicked] = useState<number | null>(null);
  const auto = useLoop(TIMING, inView && picked === null);
  const active = picked ?? auto;

  const items = useRef<(HTMLButtonElement | null)[]>([]);
  const [pill, setPill] = useState({ left: 4, width: 71 });

  useLayoutEffect(() => {
    const el = items.current[active];
    if (el) setPill({ left: el.offsetLeft, width: el.offsetWidth });
  }, [active]);

  return (
    <div
      ref={ref}
      role="radiogroup"
      aria-label="What we do"
      className="relative inline-flex gap-1 rounded-full border border-white/8 bg-white/6 p-1"
    >
      <span
        aria-hidden
        className="absolute top-1 bottom-1 rounded-full bg-white transition-all duration-500 ease-expo"
        style={pill}
      />
      {FOOTER_TOGGLE.map((label, i) => (
        <button
          key={label}
          ref={(el) => {
            items.current[i] = el;
          }}
          type="button"
          role="radio"
          aria-checked={active === i}
          onClick={() => setPicked(i)}
          className={cn(
            "relative cursor-pointer rounded-full px-4 py-[9px] text-[15px] leading-[18px] transition-colors duration-500",
            active === i ? "text-ink-deep" : "text-white/70 hover:text-white",
          )}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
