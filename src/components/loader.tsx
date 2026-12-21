"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import { Logo, Mark } from "./ui/logo";

const WORDS = ["We design.", "We build.", "We ship."];

// Timings follow the "Proto / Loader" prototype: a short hold, the count to
// 100, a beat, the lime curtain rising (0.8s), then the hand-over to Home.
const HOLD = 400;
const COUNT = 3000;
const BEAT = 350;
const COVER = 800;
const EXIT = 900;

type Phase = "count" | "cover" | "exit" | "done";

export function Loader() {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<Phase>("count");

  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (root.dataset.loaded || reduce) {
      const id = requestAnimationFrame(() => {
        root.dataset.ready = "1";
        setPhase("done");
      });
      return () => cancelAnimationFrame(id);
    }

    root.style.overflow = "hidden";
    const timers: number[] = [];
    let raf = 0;
    const start = performance.now() + HOLD;

    const finish = () => {
      timers.push(
        window.setTimeout(() => setPhase("cover"), BEAT),
        window.setTimeout(() => {
          setPhase("exit");
          root.dataset.ready = "1";
          root.style.overflow = "";
          try {
            sessionStorage.setItem("pt-loaded", "1");
          } catch {}
        }, BEAT + COVER + 250),
        window.setTimeout(() => setPhase("done"), BEAT + COVER + 250 + EXIT),
      );
    };

    const tick = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - start) / COUNT));
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      setProgress(Math.round(eased * 100));
      if (t < 1) raf = requestAnimationFrame(tick);
      else finish();
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      root.style.overflow = "";
    };
  }, []);

  if (phase === "done") return null;

  const word = progress < 34 ? 0 : progress < 67 ? 1 : 2;
  const covered = phase === "cover" || phase === "exit";

  return (
    <div className="pt-loader fixed inset-0 z-[100]" aria-hidden>
      {/* Dark stage */}
      <div className={cn("grain absolute inset-0 overflow-hidden bg-ink", phase === "exit" && "invisible")}>
        <div className="wrap flex items-center justify-between pt-10">
          <Logo className="text-[25px]" />
          <p className="eyebrow hidden text-white/62 sm:block">Philtech Software Solutions</p>
        </div>

        <div className="wrap absolute inset-x-0 top-[27.8vh]">
          <div className="relative -ml-[0.05em] h-[1.17em] overflow-hidden text-[clamp(52px,8.33vw,120px)] leading-[1.1] font-light tracking-[-0.04em]">
            {WORDS.map((w, i) => (
              <span
                key={w}
                className={cn(
                  "absolute top-0 left-0 whitespace-nowrap transition-transform duration-[420ms] ease-expo",
                  i === 2 ? "text-lime" : "text-white",
                )}
                style={{ transform: `translateY(${i === word ? 0 : i < word ? -125 : 125}%)` }}
              >
                {w}
              </span>
            ))}
          </div>
        </div>

        <div className="wrap absolute inset-x-0 bottom-[96px] flex items-end justify-between gap-6">
          <div className="flex items-start">
            <span className="-ml-[0.045em] font-display text-[clamp(110px,15.3vw,220px)] leading-none font-extrabold tracking-[-0.06em] text-white tabular-nums">
              {String(progress).padStart(3, "0")}
            </span>
            <span className="mt-[0.9em] ml-2.5 text-[22px] leading-none text-lime">%</span>
          </div>
          <p className="eyebrow mb-2 hidden text-white/62 sm:block">Loading the studio</p>
        </div>

        <div className="absolute inset-x-0 bottom-0 h-0.5 bg-white/8">
          <div className="h-full bg-lime" style={{ width: `${progress}%` }} />
        </div>
      </div>

      {/* Lime curtain: rises to cover, then lifts away to reveal the page */}
      <div
        className="absolute inset-0 bg-lime transition-transform ease-expo"
        style={{
          transform: `translateY(${phase === "count" ? 100 : phase === "cover" ? 0 : -100}%)`,
          transitionDuration: `${phase === "exit" ? EXIT : COVER}ms`,
        }}
      />
      <div
        className="absolute top-1/2 left-1/2 transition-[transform,opacity] duration-700 ease-expo"
        style={{
          transform: `translate(-50%, ${phase === "exit" ? -260 : covered ? -50 : 50}%)`,
          opacity: phase === "cover" ? 1 : 0,
        }}
      >
        <Mark color="#161615" className="h-20 w-[54px]" />
      </div>
    </div>
  );
}
