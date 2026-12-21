import Image from "next/image";
import type { CSSProperties } from "react";
import { MORE_PROJECTS, PROJECTS, type Project } from "@/lib/content";
import { cn } from "@/lib/cn";
import { Button } from "./ui/button";
import { ArrowUpRight } from "./ui/icons";
import { InView } from "./ui/in-view";
import { Eyebrow, RevealHeading } from "./ui/reveal";
import { ShowMore } from "./ui/show-more";

function ProjectCard({ project, index, small }: { project: Project; index: number; small?: boolean }) {
  const Tag = project.href ? "a" : "div";
  const Title = small ? "h4" : "h3";
  return (
    <InView as="article" className="fade-up" style={{ "--i": index % (small ? 3 : 2) } as CSSProperties}>
      <Tag
        {...(project.href ? { href: project.href, target: "_blank", rel: "noreferrer" } : {})}
        className="group block"
      >
        {/* Tile: 600×440, the shot inset 40px and bleeding off the bottom edge */}
        <div className={cn("relative aspect-[600/440] overflow-hidden bg-tile", small ? "rounded-xl" : "rounded-2xl")}>
          <div
            className={cn(
              "absolute top-[10.9%] right-[6.67%] left-[6.67%] aspect-[520/420] overflow-hidden border border-ink-deep/8 transition-transform duration-500 ease-expo",
              small ? "rounded-t-[7px] group-hover:-translate-y-1.5" : "rounded-t-[10px] group-hover:-translate-y-2",
            )}
          >
            <Image
              src={project.image}
              alt={`${project.name} — ${project.category.toLowerCase()} by Philtech`}
              fill
              sizes={small ? "(min-width: 1024px) 360px, (min-width: 768px) 45vw, 90vw" : "(min-width: 1024px) 520px, 90vw"}
              className="object-cover"
            />
          </div>
        </div>
        <div className={cn("flex items-center justify-between gap-4", small ? "mt-4" : "mt-5")}>
          <Title className={cn("leading-[1.2] text-ink-deep", small ? "text-base" : "text-lg")}>{project.name}</Title>
          <p className={cn("flex shrink-0 items-center gap-3 text-ink-deep/60", small ? "text-sm" : "gap-3.5 text-[15px]")}>
            {project.category}
            {project.href && (
              <ArrowUpRight className="size-4 transition-[color,transform] duration-500 ease-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink-deep" />
            )}
          </p>
        </div>
      </Tag>
    </InView>
  );
}

const SHOWN_AT_FIRST = 6;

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

        <div className="mt-[clamp(96px,10vw,144px)]">
          <InView className="fade-up mb-10 flex items-baseline justify-between gap-6 border-t border-ink-deep/12 pt-7">
            <h3 className="eyebrow text-ink-deep/62">More projects</h3>
            <p className="text-[15px] text-ink-deep/50">{PROJECTS.length + MORE_PROJECTS.length} shipped and counting</p>
          </InView>
          <ShowMore
            initial={SHOWN_AT_FIRST}
            moreLabel={`Show all ${MORE_PROJECTS.length} projects`}
            className="grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3"
          >
            {MORE_PROJECTS.map((project, i) => (
              <ProjectCard key={project.name} project={project} index={i} small />
            ))}
          </ShowMore>
        </div>
      </div>
    </section>
  );
}
