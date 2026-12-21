import Image from "next/image";
import type { CSSProperties } from "react";
import { PROJECTS, type Project } from "@/lib/content";
import { Button } from "./ui/button";
import { ArrowUpRight } from "./ui/icons";
import { InView } from "./ui/in-view";
import { Eyebrow, RevealHeading } from "./ui/reveal";

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const Tag = project.href ? "a" : "div";
  return (
    <InView as="article" className="fade-up" style={{ "--i": index % 2 } as CSSProperties}>
      <Tag
        {...(project.href ? { href: project.href, target: "_blank", rel: "noreferrer" } : {})}
        className="group block"
      >
        {/* Tile: 600×440, the shot inset 40px and bleeding off the bottom edge */}
        <div className="relative aspect-[600/440] overflow-hidden rounded-2xl bg-tile">
          <div className="absolute top-[10.9%] right-[6.67%] left-[6.67%] aspect-[520/420] overflow-hidden rounded-t-[10px] border border-ink-deep/8 transition-transform duration-500 ease-expo group-hover:-translate-y-2">
            <Image
              src={project.image}
              alt={`${project.name} — ${project.category.toLowerCase()} by Philtech`}
              fill
              sizes="(min-width: 1024px) 520px, 90vw"
              className="object-cover"
            />
          </div>
        </div>
        <div className="mt-5 flex items-center justify-between gap-4">
          <h3 className="text-lg leading-[1.2] text-ink-deep">{project.name}</h3>
          <p className="flex items-center gap-3.5 text-[15px] text-ink-deep/60">
            {project.category}
            <ArrowUpRight className="size-4 transition-[color,transform] duration-500 ease-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink-deep" />
          </p>
        </div>
      </Tag>
    </InView>
  );
}

export function Work() {
  return (
    <section id="work" className="grain relative bg-paper text-ink-deep [--grain-opacity:0.5]">
      <div className="wrap pt-[clamp(110px,13.9vw,200px)] pb-[clamp(120px,15.3vw,220px)]">
        <header className="flex flex-col items-start gap-8">
          <Eyebrow className="text-ink-deep/62">Work</Eyebrow>
          <RevealHeading
            lines={[{ text: "A look at our" }, { text: "latest projects", className: "text-ink-deep/42" }]}
          />
          <Button href="#contact">Discuss a project</Button>
        </header>

        <div className="mt-[clamp(64px,8.3vw,120px)] grid gap-x-6 gap-y-14 md:grid-cols-2 md:gap-y-[72px]">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.name} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
