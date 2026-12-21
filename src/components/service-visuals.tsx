"use client";

import { cn } from "@/lib/cn";
import { Pointer } from "./ui/icons";
import { useInView, useLoop } from "./ui/in-view";

// Each visual loops through the states drawn in Figma ("Pos=A/B", "Done=1–4",
// "Step=1–5"). Durations are hold + transition, in ms. Loops pause off-screen.

const ease = "transition-all ease-expo";

/* ── 01 UI/UX: selection hops from the card to its button ─────────────────── */

const CANVAS_STATES = [
  { sel: { x: 16, y: 16, w: 176, h: 180, r: 14 }, tag: "168 × 172", pointer: { x: 150, y: 60 }, layer: 1 },
  { sel: { x: 30, y: 156, w: 72, h: 30, r: 13 }, tag: "64 × 22", pointer: { x: 82, y: 172 }, layer: 2 },
];
const CANVAS_TIMING = [2300, 2300] as const;
const LAYERS = ["Header", "Card", "Button", "Tab bar"];

export function UiCanvas() {
  const [ref, inView] = useInView<HTMLDivElement>({ once: false, rootMargin: "0px" });
  const s = CANVAS_STATES[useLoop(CANVAS_TIMING, inView)];

  return (
    <div ref={ref} className="relative h-[212px] w-[380px] rounded-[14px] border border-white/9 bg-white/4">
      {/* The component being designed */}
      <div className="absolute top-5 left-5 h-[172px] w-[168px] rounded-xl border border-white/10 bg-ink">
        <span className="absolute top-3.5 left-3.5 size-7 rounded-full bg-white/18" />
        <span className="absolute top-[18px] left-[50px] h-1.5 w-[70px] rounded-[3px] bg-white/50" />
        <span className="absolute top-[30px] left-[50px] h-[5px] w-[46px] rounded-[3px] bg-white/22" />
        <span className="absolute top-[54px] left-3.5 h-[54px] w-[140px] rounded-lg bg-white/6" />
        <span className="absolute top-[118px] left-3.5 h-[5px] w-[120px] rounded-[3px] bg-white/22" />
        <span className="absolute top-32 left-3.5 h-[5px] w-[90px] rounded-[3px] bg-white/22" />
        <span className="absolute top-[140px] left-3.5 h-[22px] w-16 rounded-[11px] bg-lime" />
      </div>

      {/* Type, swatches and layers panel */}
      <span className="absolute top-5 left-[204px] text-4xl leading-none font-light tracking-[-0.02em]">Aa</span>
      <div className="absolute top-[30px] left-[278px] flex gap-1.5">
        {["bg-lime", "bg-white", "bg-[#6b6b69]", "bg-ink"].map((c) => (
          <span key={c} className={cn("size-4 rounded-full border border-white/20", c)} />
        ))}
      </div>
      <ul className="absolute top-[76px] left-[204px] flex w-[156px] flex-col gap-1">
        {LAYERS.map((label, i) => (
          <li
            key={label}
            className={cn(
              "flex h-[26px] items-center gap-2 rounded-md px-2.5 text-xs transition-colors duration-700",
              i === s.layer ? "bg-lime/14 text-lime" : "text-white/60",
            )}
          >
            <span
              className={cn(
                "size-2 rounded-[2px] border transition-colors duration-700",
                i === s.layer ? "border-lime" : "border-white/45",
              )}
            />
            {label}
          </li>
        ))}
      </ul>

      {/* Selection box, handles and size tag */}
      <div
        className={cn("absolute border-[1.5px] border-lime duration-900", ease)}
        style={{ left: s.sel.x, top: s.sel.y, width: s.sel.w, height: s.sel.h, borderRadius: s.sel.r }}
      >
        {["-top-1 -left-1", "-top-1 -right-1", "-bottom-1 -left-1", "-bottom-1 -right-1"].map((pos) => (
          <span key={pos} className={cn("absolute size-[7px] rounded-[1px] border border-lime bg-white", pos)} />
        ))}
        <span className="absolute top-[calc(100%+8px)] left-1/2 -translate-x-1/2 rounded bg-lime px-[7px] py-[3px] text-xs whitespace-nowrap text-ink-deep">
          {s.tag}
        </span>
      </div>
      <Pointer className={cn("absolute duration-900", ease)} style={{ left: s.pointer.x, top: s.pointer.y }} />
    </div>
  );
}

/* ── 02 Web: dashboard breathes and the bars re-draw ──────────────────────── */

const BARS = [
  [40, 55, 47, 70, 62, 79, 66, 94],
  [49, 43, 64, 57, 77, 68, 89, 102],
];
const DASH_TIMING = [2400, 2400] as const;

export function Dashboard() {
  const [ref, inView] = useInView<HTMLDivElement>({ once: false, rootMargin: "0px" });
  const step = useLoop(DASH_TIMING, inView);

  return (
    <div
      ref={ref}
      className={cn("relative h-[226px] w-[384px] origin-top-right duration-[1200ms]", ease)}
      style={{ transform: `scale(${step === 0 ? 0.919 : 1})` }}
    >
      <div className="absolute inset-0 overflow-hidden rounded-xl border border-white/12 bg-ink">
        <div className="flex h-8 items-center border-b border-white/8 px-3.5">
          <div className="flex gap-[5px]">
            {[0, 1, 2].map((i) => (
              <span key={i} className="size-[7px] rounded-full bg-white/25" />
            ))}
          </div>
          <span className="mx-auto -translate-x-5 rounded-full bg-white/6 px-3 py-[3px] text-[10px] leading-3 text-white/50">
            app.yourproduct.com
          </span>
        </div>
        <div className="absolute top-[33px] bottom-0 left-0 w-[72px] bg-white/3">
          {[38, 44, 38, 38, 38].map((w, i) => (
            <span
              key={i}
              className={cn("absolute left-3.5 h-1.5 rounded-[3px]", i === 1 ? "bg-lime" : "bg-white/20")}
              style={{ top: 17 + i * 20, width: w }}
            />
          ))}
        </div>
        {[
          { label: "Active users", value: "12,480", x: 86 },
          { label: "Uptime", value: "99.98%", x: 233 },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="absolute top-[46px] flex h-14 w-[137px] flex-col gap-1 rounded-lg border border-white/7 bg-white/4 px-3 py-[9px]"
            style={{ left: kpi.x }}
          >
            <span className="text-[10px] leading-3 text-white/50">{kpi.label}</span>
            <span className="text-[17px] leading-5">{kpi.value}</span>
          </div>
        ))}
        {BARS[step].map((h, i) => (
          <span
            key={i}
            className={cn(
              "absolute bottom-3.5 w-6 rounded transition-[height] duration-[1200ms] ease-expo",
              i === 7 ? "bg-lime" : "bg-white/16",
            )}
            style={{ left: 86 + i * 37.1, height: h }}
          />
        ))}
      </div>
    </div>
  );
}

/* ── 03 Mobile: progress ring fills and a payment toast drops in ──────────── */

const APP_TIMING = [2100, 2900] as const;
const RING = 2 * Math.PI * 19.5;

export function MobileApp() {
  const [ref, inView] = useInView<HTMLDivElement>({ once: false, rootMargin: "0px" });
  const step = useLoop(APP_TIMING, inView);
  const pct = step === 0 ? 62 : 86;

  return (
    <div ref={ref} className="relative h-60 w-[300px]">
      <div className="absolute top-0.5 left-[86px] h-[236px] w-32 overflow-hidden rounded-3xl border-2 border-white/22 bg-ink">
        <span className="absolute top-2 left-[44px] h-2 w-9 rounded bg-ink-deep" />
        <span className="absolute top-[26px] left-3 text-[11px] leading-[13px]">Good morning</span>
        <span className="absolute top-11 left-3 h-1 w-14 rounded-sm bg-white/25" />
        <svg className="absolute top-[60px] left-3 size-11 -rotate-90" viewBox="0 0 44 44" aria-hidden>
          <circle cx="22" cy="22" r="19.5" fill="none" stroke="rgba(255,255,255,.1)" strokeWidth="5" />
          <circle
            cx="22"
            cy="22"
            r="19.5"
            fill="none"
            stroke="#d4f24c"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray={RING}
            strokeDashoffset={RING * (1 - pct / 100)}
            className="transition-[stroke-dashoffset] duration-900 ease-expo"
          />
        </svg>
        <span className="absolute top-[76px] left-3 w-11 text-center text-[10px] leading-3 tabular-nums">{pct}%</span>
        <span className="absolute top-[72px] left-[68px] h-[5px] w-[46px] rounded-[3px] bg-white/40" />
        <span className="absolute top-[84px] left-[68px] h-1 w-8 rounded-sm bg-white/20" />
        {[0, 1, 2].map((i) => (
          <span key={i} className="absolute left-3 h-6 w-[104px] rounded-md bg-white/5" style={{ top: 118 + i * 28 }}>
            <span className={cn("absolute top-1.5 left-1.5 size-3 rounded-[3px]", i === 0 ? "bg-lime" : "bg-white/20")} />
            <span className="absolute top-[7px] left-6 h-1 w-[46px] rounded-sm bg-white/30" />
            <span className="absolute top-3.5 left-6 h-[3px] w-[30px] rounded-sm bg-white/15" />
          </span>
        ))}
        <div className="absolute inset-x-0 bottom-0 flex h-[34px] items-center justify-around bg-white/4 px-3">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className={cn("size-2.5 rounded-[3px]", i === 0 ? "bg-lime" : "bg-white/30")} />
          ))}
        </div>
      </div>

      <div
        className={cn(
          "absolute top-6 left-[126px] flex items-center gap-2 rounded-xl border border-white/12 bg-chip py-[9px] pr-3 pl-2.5 shadow-[0_12px_30px_rgba(0,0,0,.35)] duration-900",
          ease,
          step === 0 ? "-translate-y-6 opacity-0" : "opacity-100",
        )}
      >
        <span className="grid size-5 place-items-center rounded-md bg-lime text-[11px] text-ink-deep">✓</span>
        <span className="flex flex-col gap-0.5">
          <span className="text-[11px] leading-[13px] whitespace-nowrap">Payment received</span>
          <span className="text-[9px] leading-[11px] text-white/50">Just now</span>
        </span>
      </div>
    </div>
  );
}

/* ── 04 Cloud: CI pipeline advances stage by stage ────────────────────────── */

const STAGES = ["Build", "Test", "Deploy", "Live"];
const PIPE_TIMING = [1600, 1600, 1600, 2400] as const;

export function Pipeline() {
  const [ref, inView] = useInView<HTMLDivElement>({ once: false, rootMargin: "0px" });
  const running = useLoop(PIPE_TIMING, inView); // index of the stage in progress (3 = all passed)
  const allDone = running === 3;

  return (
    <div ref={ref} className="relative h-[170px] w-[250px]">
      <span className="absolute top-3.5 left-2.5 h-[132px] w-0.5 rounded-full bg-white/10" />
      <span
        className="absolute top-3.5 left-2.5 w-0.5 rounded-full bg-lime transition-[height] duration-700 ease-expo"
        style={{ height: allDone ? 132 : running * 44 }}
      />
      {STAGES.map((stage, i) => {
        const passed = i < running || allDone;
        const active = i === running;
        return (
          <div key={stage} className="absolute left-0 flex items-center" style={{ top: 6 + i * 44 }}>
            <span className="relative grid w-[22px] place-items-center">
              <span
                className={cn(
                  "rounded-full transition-all duration-700 ease-expo",
                  active ? "size-3.5 bg-lime" : passed ? "size-2.5 bg-lime" : "size-2.5 bg-white/20",
                )}
              />
            </span>
            <span
              className={cn(
                "ml-2 w-20 text-[15px] leading-[18px] transition-colors duration-700",
                active || passed ? "text-white" : "text-white/62",
              )}
            >
              {stage}
            </span>
            <span
              className={cn(
                "text-[15px] leading-[18px] transition-colors duration-700",
                active || passed ? "text-lime/90" : "text-white/62",
              )}
            >
              {passed ? "passed" : active ? "running…" : "queued"}
            </span>
          </div>
        );
      })}
    </div>
  );
}

/* ── 04 Cloud: terminal prints line by line ───────────────────────────────── */

const LINES = [
  { text: "$ terraform apply", className: "text-white/85" },
  { text: "+ 12 resources to add", className: "text-white/50" },
  { text: "Apply complete!", className: "text-lime" },
  { text: "$ docker compose up -d", className: "text-white/85" },
  { text: "✓ api   ✓ web   ✓ worker", className: "text-white/60" },
];
const TERM_TIMING = [950, 950, 950, 950, 2500] as const;

export function Terminal() {
  const [ref, inView] = useInView<HTMLDivElement>({ once: false, rootMargin: "0px" });
  const shown = useLoop(TERM_TIMING, inView) + 1;

  return (
    <div
      ref={ref}
      className="flex h-[176px] w-[380px] flex-col gap-2.5 rounded-xl border border-white/12 bg-ink px-5 pt-[18px] pb-5 font-mono text-[13px] leading-[16.9px] whitespace-pre"
    >
      {LINES.map((line, i) => (
        <span
          key={line.text}
          className={cn("transition-opacity duration-250 ease-out", line.className, i < shown ? "opacity-100" : "opacity-0")}
        >
          {line.text}
          {i === shown - 1 && <span className="loop ml-1 inline-block h-3.5 w-[7px] translate-y-0.5 bg-white/60 [animation:blink_1s_steps(1)_infinite]" />}
        </span>
      ))}
    </div>
  );
}
