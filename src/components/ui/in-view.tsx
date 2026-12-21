"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/cn";

type Options = {
  /** Stop observing after the first time it enters (default true). */
  once?: boolean;
  rootMargin?: string;
};

export function useInView<T extends Element>({ once = true, rootMargin = "0px 0px -12% 0px" }: Options = {}) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) io.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [once, rootMargin]);

  return [ref, inView] as const;
}

type Tag = "div" | "section" | "header" | "h2" | "p" | "ul" | "ol" | "li" | "article";

/** Adds `is-in` once the element scrolls into view; drives .line-mask and .fade-up. */
export function InView({
  as = "div",
  className,
  style,
  children,
  id,
}: {
  as?: Tag;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  id?: string;
}) {
  const [ref, inView] = useInView<HTMLElement>();
  const Component = as as "div";
  return (
    <Component
      ref={ref as React.RefObject<HTMLDivElement>}
      id={id}
      style={style}
      className={cn(className, inView && "is-in")}
    >
      {children}
    </Component>
  );
}

/** Steps through `durations` (ms per step) on a loop while `active`. */
export function useLoop(durations: readonly number[], active: boolean) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!active) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => setStep((s) => (s + 1) % durations.length), durations[step]);
    return () => window.clearTimeout(t);
  }, [step, active, durations]);

  return step;
}
