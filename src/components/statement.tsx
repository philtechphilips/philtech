"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

/**
 * The About statement. In Figma it lights up in three steps
 * ("...products" → "...earn trust" → all); here each word lights up
 * as the paragraph scrolls through the viewport.
 */
export function Statement({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.split(" ");
  const [lit, setLit] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const total = text.split(" ").length;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;

    const update = () => {
      raf = 0;
      if (reduce) return setLit(total);
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.85; // paragraph top enters lower part of the screen
      const end = vh * 0.35 - rect.height * 0.5; // ...and is fully lit by mid-screen
      const p = Math.min(1, Math.max(0, (start - rect.top) / (start - end)));
      setLit(Math.round(p * total));
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [text]);

  return (
    <p
      ref={ref}
      className={cn(
        "max-w-[980px] text-[clamp(30px,3.75vw,54px)] leading-[1.18] font-light tracking-[-0.02em]",
        className,
      )}
    >
      <span className="sr-only">{text}</span>
      {words.map((word, i) => (
        <span
          key={i}
          aria-hidden
          className={cn("transition-colors duration-500", i < lit ? "text-white" : "text-white/28")}
        >
          {word}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </p>
  );
}
