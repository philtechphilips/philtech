"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { HERO_WORDS } from "@/lib/content";
import { cn } from "@/lib/cn";
import { Button } from "./ui/button";

/** "design" → "build" → "ship": 1.6s hold, 0.8s roll (Figma "Word rotator"). */
function WordRotator() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % HERO_WORDS.length), 2400);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span
      className="-mt-[0.3em] inline-grid font-serif text-[1.106em] leading-none tracking-[-0.02em] text-lime italic"
      style={{ clipPath: "inset(-0.2em -0.3em -0.32em -0.3em)" }}
    >
      {HERO_WORDS.map((word, i) => {
        const offset = (i - index + HERO_WORDS.length) % HERO_WORDS.length;
        // offset 0 = current, 1 = next (waits below), 2 = previous (leaves upward)
        return (
          <span
            key={word}
            className={cn(
              "col-start-1 row-start-1 pr-[0.06em] transition-[transform,opacity] duration-800 ease-expo",
              offset === 0 ? "opacity-100" : "opacity-0",
            )}
            style={{ transform: `translateY(${offset === 0 ? 0 : offset === 1 ? 110 : -110}%)` }}
          >
            {word}
          </span>
        );
      })}
    </span>
  );
}

const line = (i: number) => ({ "--i": i, "--delay": "100ms" }) as CSSProperties;

export function Hero() {
  return (
    <section id="top" className="hero grain relative overflow-hidden bg-ink">
      <div className="wrap pt-[clamp(130px,16.4vw,236px)] pb-[clamp(56px,6.7vw,96px)]">
        <h1 className="text-[clamp(44px,11.8vw,170px)] leading-[0.976] font-light tracking-[-0.05em] text-white">
          <span className="sr-only">We design software people actually use.</span>
          <span aria-hidden className="line-mask [--lm-pad:0.3em]">
            <span className="-ml-[0.024em] flex h-[0.976em] items-baseline gap-[0.165em]" style={line(0)}>
              <span>We</span>
              <WordRotator />
            </span>
          </span>
          <span aria-hidden className="line-mask">
            <span className="-ml-[0.024em]" style={line(1)}>
              software people
            </span>
          </span>
          <span aria-hidden className="line-mask text-white/50">
            <span className="-ml-[0.024em]" style={line(2)}>
              actually use.
            </span>
          </span>
        </h1>

        <div
          className="fade-up mt-[clamp(40px,4.7vw,68px)] flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between"
          style={{ "--delay": "550ms" } as CSSProperties}
        >
          <p className="max-w-[400px] text-base leading-[1.6] text-white/65">
            Philtech is a product studio for UI/UX design, web apps, mobile apps and cloud. One team, from the first
            sketch to production.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button href="#contact">Book a call</Button>
            <Button href="#work" kind="outline">
              See our work
            </Button>
          </div>
          <a href="#about" className="hidden items-center gap-3 text-[15px] text-white/62 lg:flex">
            <span className="relative h-9 w-[22px] rounded-[11px] border border-white/30">
              <span className="loop absolute top-[7px] left-[8px] size-1 rounded-full bg-lime [animation:scroll-cue_1.5s_ease-in-out_infinite]" />
            </span>
            Scroll to explore
          </a>
        </div>
      </div>
    </section>
  );
}
