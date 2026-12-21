import type { CSSProperties } from "react";
import { STUDIO_PARAGRAPH, VALUES } from "@/lib/content";
import { Button } from "./ui/button";
import { InView } from "./ui/in-view";
import { Eyebrow, RevealHeading } from "./ui/reveal";

export function Studio() {
  return (
    <section id="studio" className="relative bg-ink">
      <div className="wrap pt-[clamp(110px,13.9vw,200px)] pb-[clamp(120px,15.3vw,220px)]">
        <div className="flex flex-col gap-10 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-8">
            <Eyebrow className="text-white/60">Studio</Eyebrow>
            <RevealHeading
              lines={[
                { text: "The team behind" },
                { text: "every product", className: "text-white/42" },
                { text: "we ship", className: "text-white/42" },
              ]}
            />
          </div>
          <Button href="#contact" className="self-start md:self-center">
            Get in touch
          </Button>
        </div>

        <InView as="p" className="fade-up mt-[72px] max-w-[440px] text-[17px] leading-7 text-white/70 lg:ml-[300px]">
          {STUDIO_PARAGRAPH}
        </InView>

        <InView as="ul" className="mt-[clamp(96px,12.8vw,184px)] grid gap-10 md:grid-cols-3 md:gap-8">
          {VALUES.map((value, i) => (
            <li
              key={value.title}
              className="fade-up border-t border-white/12 pt-7"
              style={{ "--i": i } as CSSProperties}
            >
              <h3 className="text-2xl leading-[1.2] font-light tracking-[-0.01em]">{value.title}</h3>
              <p className="mt-3.5 max-w-[320px] text-[15px] leading-6 text-white/62">{value.body}</p>
            </li>
          ))}
        </InView>
      </div>
    </section>
  );
}
