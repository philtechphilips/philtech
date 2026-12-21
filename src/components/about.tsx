import { ABOUT_STATEMENT } from "@/lib/content";
import { Glow } from "./glow";
import { Statement } from "./statement";
import { Button } from "./ui/button";
import { Eyebrow } from "./ui/reveal";

export function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-ink">
      <Glow className="top-[clamp(380px,38.9vw,560px)]" />
      <div className="wrap relative flex flex-col items-center gap-12 pt-[clamp(120px,15.3vw,220px)] pb-[clamp(120px,16.7vw,240px)] text-center">
        <Eyebrow className="text-white/60">About</Eyebrow>
        <Statement text={ABOUT_STATEMENT} />
        <Button href="#contact">Book a free call</Button>
      </div>
    </section>
  );
}
