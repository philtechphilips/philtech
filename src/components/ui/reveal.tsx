import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { InView } from "./in-view";

type Line = { text: string; className?: string };

/** Section heading whose lines slide up out of a mask when scrolled into view. */
export function RevealHeading({
  lines,
  className,
  align = "left",
}: {
  lines: Line[];
  className?: string;
  align?: "left" | "center";
}) {
  return (
    <InView as="h2" className={cn("h-section", align === "center" && "text-center", className)}>
      <span className="sr-only">{lines.map((l) => l.text).join(" ")}</span>
      {lines.map((line, i) => (
        <span key={line.text} aria-hidden className={cn("line-mask", line.className)}>
          <span style={{ "--i": i } as CSSProperties}>{line.text}</span>
        </span>
      ))}
    </InView>
  );
}

/** Small spaced-out label above a section heading. */
export function Eyebrow({ children, className }: { children: string; className?: string }) {
  return <InView as="p" className={cn("eyebrow fade-up", className)}>{children}</InView>;
}
