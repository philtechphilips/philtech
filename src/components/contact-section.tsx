import { ContactForm } from "./contact";
import { Glow } from "./glow";
import { InView } from "./ui/in-view";
import { Eyebrow, RevealHeading } from "./ui/reveal";

export function ContactSection() {
  return (
    <section id="contact" className="relative overflow-hidden bg-ink">
      <Glow className="top-[239px]" />
      <div className="wrap relative pt-[clamp(110px,13.9vw,200px)] pb-[clamp(100px,11.1vw,160px)]">
        <header className="mx-auto flex max-w-[480px] flex-col items-center gap-7 text-center">
          <Eyebrow className="text-white/60">Contact</Eyebrow>
          <RevealHeading
            align="center"
            lines={[{ text: "Book a free" }, { text: "consultation", className: "text-white/42" }]}
          />
          <InView as="p" className="fade-up text-[17px] leading-[27.2px] text-white/65">
            Tell us what you’re building. We’ll reply with questions, ideas and a clear next step.
          </InView>
        </header>
        <div className="mt-[72px]">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
