import type { CSSProperties } from "react";
import { PROCESS_STEPS, type ProcessStep } from "@/lib/content";
import { cn } from "@/lib/cn";
import { InView } from "./ui/in-view";
import { Eyebrow, RevealHeading } from "./ui/reveal";

function StepText({ step, align }: { step: ProcessStep; align: "left" | "right" }) {
  return (
    <div className={cn("max-w-[330px]", align === "right" && "ml-auto text-right")}>
      <h3 className="text-[22px] leading-[1.2] font-light tracking-[-0.01em] text-white">{step.title}</h3>
      <p className="mt-2 text-[15px] leading-[23.2px] text-white/62">{step.body}</p>
    </div>
  );
}

function Dot({ milestone }: { milestone: boolean }) {
  return milestone ? (
    <span className="block size-11 rounded-full border border-lime/60 bg-lime/22" />
  ) : (
    <span className="block size-3.5 rounded-full bg-lime" />
  );
}

/** Lime dot with a fading trail that runs down the line every ~5.4s. */
function Pulse() {
  return (
    <span
      aria-hidden
      className="loop absolute left-1/2 -ml-[5px] size-2.5 rounded-full bg-lime [animation:pulse-travel_5.4s_ease-in-out_400ms_infinite] before:absolute before:bottom-[5px] before:left-1 before:h-40 before:w-0.5 before:bg-linear-to-b before:from-lime/0 before:to-lime/90"
    />
  );
}

/** The vertical hairline plus its travelling pulse, centred on `left`. */
function Track({ className }: { className: string }) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute w-10 -translate-x-1/2 overflow-hidden", className)}>
      <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-white/14" />
      <Pulse />
    </div>
  );
}

export function Process() {
  return (
    <section id="process" className="grain relative overflow-hidden bg-ink">
      <div className="wrap pt-[clamp(120px,15.3vw,220px)] pb-[clamp(120px,16.7vw,240px)]">
        <header className="flex flex-col items-center gap-8 text-center">
          <Eyebrow className="text-white/60">Process</Eyebrow>
          <RevealHeading
            align="center"
            lines={[{ text: "Our process" }, { text: "from idea to launch", className: "text-white/42" }]}
          />
        </header>

        {/* Desktop: two-sided timeline, client on the left, Philtech on the right */}
        <div className="relative mx-auto mt-[100px] hidden max-w-[1224px] md:block">
          <div className="grid grid-cols-[1fr_240px_1fr] text-center">
            <p className="eyebrow text-right text-white/60">You</p>
            <span />
            <p className="eyebrow text-left text-white/60">Us</p>
          </div>

          <div className="relative mt-14">
            <Track className="top-0 bottom-10 left-1/2" />
            <ol>
              {PROCESS_STEPS.map((step, i) => (
                <InView
                  as="li"
                  key={step.title}
                  className="fade-up grid h-[120px] grid-cols-[1fr_160px_1fr] items-start pt-2.5"
                  style={{ "--delay": "60ms" } as CSSProperties}
                >
                  <div>{step.side !== "us" && <StepText step={step} align="right" />}</div>
                  <div className="relative flex h-[26px] items-center justify-center" aria-hidden>
                    <Dot milestone={step.milestone} />
                  </div>
                  <div>{step.side !== "you" && <StepText step={step} align="left" />}</div>
                  <span className="sr-only">
                    Step {i + 1}, {step.side === "both" ? "together" : step.side === "you" ? "your side" : "our side"}
                  </span>
                </InView>
              ))}
            </ol>
          </div>
        </div>

        {/* Mobile: single column, line on the left */}
        <div className="relative mt-16 md:hidden">
          <Track className="top-2 bottom-12 left-[22px]" />
          <ol>
          {PROCESS_STEPS.map((step) => (
            <InView as="li" key={step.title} className="fade-up relative grid grid-cols-[44px_1fr] gap-5 pb-10">
              <div className="flex h-[26px] items-center justify-center">
                <Dot milestone={step.milestone} />
              </div>
              <div>
                <p className="eyebrow mb-2 text-[10px] text-lime/80">
                  {step.side === "both" ? "You + us" : step.side === "you" ? "You" : "Us"}
                </p>
                <StepText step={step} align="left" />
              </div>
            </InView>
          ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
