import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Dashboard, MobileApp, Pipeline, Terminal, UiCanvas } from "./service-visuals";
import { ArrowUpRight } from "./ui/icons";
import { InView } from "./ui/in-view";

function Marquee() {
  // "Services — " ×6; the track shifts by exactly one unit every 14s, linear.
  const unit = "Services — ";
  return (
    <div aria-hidden className="overflow-hidden">
      <div className="loop flex w-max [animation:marquee_14s_linear_infinite]">
        {Array.from({ length: 6 }, (_, i) => (
          <span
            key={i}
            className="shrink-0 pr-[0.25em] text-[clamp(96px,14.6vw,210px)] leading-[1.2] font-light tracking-[-0.04em] whitespace-pre text-white/7"
          >
            {unit}
          </span>
        ))}
      </div>
    </div>
  );
}

function ServiceCard({
  number,
  title,
  description,
  tags,
  visual,
  arrow,
  className,
  index,
}: {
  number: string;
  title: string;
  description: string;
  tags: string[];
  visual: ReactNode;
  arrow?: boolean;
  className?: string;
  index: number;
}) {
  return (
    <InView
      as="article"
      style={{ "--i": index } as CSSProperties}
      className={cn(
        "fade-up group relative flex min-h-[460px] flex-col overflow-hidden rounded-3xl border border-white/8 bg-card p-6 transition-[border-color] duration-500 ease-expo hover:border-lime/55 sm:p-9",
        className,
      )}
    >
      <span className="text-[15px] leading-[18px] text-white/62">{number}</span>
      {visual}
      <div className="relative mt-auto max-w-[380px]">
        <h3 className="text-[clamp(30px,2.5vw,36px)] leading-[1.2] font-light tracking-[-0.015em]">{title}</h3>
        <p className="mt-3.5 max-w-[340px] text-[15px] leading-[23.2px] text-white/60">{description}</p>
        <ul className="mt-3.5 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-white/16 px-3 py-1.5 text-[15px] leading-[18px] text-white/70"
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>
      {arrow && (
        <span
          aria-hidden
          className="absolute right-6 bottom-6 grid size-12 place-items-center rounded-full border border-white/20 text-white transition-colors duration-500 ease-expo group-hover:border-transparent group-hover:bg-lime group-hover:text-ink-deep max-sm:top-6 max-sm:bottom-auto sm:right-9 sm:bottom-9"
        >
          <ArrowUpRight className="size-4" />
        </span>
      )}
    </InView>
  );
}

// Visuals sit where Figma places them inside each card; on phones they move
// into the flow, centred and scaled down so they never run into the copy.
function Visual({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div className={cn("relative -mx-6 my-6 flex justify-center sm:absolute sm:mx-0 sm:my-0", className)}>
      <div className="origin-top-right max-sm:origin-center max-sm:scale-[.82] xl:max-[1359px]:scale-[.9]">{children}</div>
    </div>
  );
}

export function Services() {
  return (
    <section id="services" className="relative overflow-hidden bg-ink pt-[clamp(80px,8.3vw,120px)] pb-[clamp(120px,15.3vw,220px)]">
      <h2 className="sr-only">Services</h2>
      <Marquee />

      <div className="wrap mt-[72px] grid gap-6">
        <div className="grid gap-6 xl:grid-cols-[744fr_456fr]">
          <ServiceCard
            index={0}
            number="01"
            title="UI/UX Design"
            description="Research, flows and design systems that make complex products simple to use."
            tags={["Research", "Wireframes", "Design systems"]}
            visual={
              <Visual className="sm:top-9 sm:right-9">
                <UiCanvas />
              </Visual>
            }
          />
          <ServiceCard
            index={1}
            number="02"
            title="Web Apps"
            description="Fast, accessible web apps and dashboards on modern stacks."
            tags={["Next.js", "React", "Laravel"]}
            arrow
            visual={
              <Visual className="sm:top-10 sm:right-9">
                <Dashboard />
              </Visual>
            }
          />
        </div>
        <div className="grid gap-6 xl:grid-cols-[456fr_744fr]">
          <ServiceCard
            index={0}
            number="03"
            title="Mobile Apps"
            description="iOS and Android apps that feel native and ship on schedule."
            tags={["React Native", "iOS", "Android"]}
            arrow
            visual={
              <Visual className="sm:top-[26px] sm:right-[58px]">
                <MobileApp />
              </Visual>
            }
          />
          <ServiceCard
            index={1}
            number="04"
            title="Cloud & DevOps"
            description="Infrastructure as code, CI/CD and monitoring so you scale without surprises."
            tags={["AWS", "Terraform", "Docker", "CI/CD"]}
            visual={
              <>
                <div className="absolute top-[82px] left-9 hidden md:block">
                  <Pipeline />
                </div>
                <Visual className="sm:top-10 sm:right-10">
                  <Terminal />
                </Visual>
                <div className="absolute top-[226px] left-[264px] hidden items-center gap-2 rounded-full border border-white/12 bg-ink px-3.5 py-2 text-[15px] leading-[18px] text-white/75 md:flex">
                  <span className="relative size-[7px] rounded-full bg-lime">
                    <span className="loop absolute inset-0 rounded-full bg-lime [animation:ping_2s_cubic-bezier(0,0,.2,1)_infinite]" />
                  </span>
                  All systems operational
                </div>
              </>
            }
          />
        </div>
      </div>
    </section>
  );
}
