import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { ArrowRight } from "./icons";

type Kind = "primary" | "outline" | "dark";

const kinds: Record<Kind, string> = {
  primary: "bg-lime text-ink-deep",
  outline: "border border-white/22 text-white hover:border-white/45 hover:bg-white/6",
  dark: "bg-ink-deep text-white",
};

// Hover (Figma "State=Hover"): the gap opens 8 → 12px and right padding closes
// 26 → 22px, so the arrow nudges right while the pill keeps its width.
const shared =
  "group inline-flex shrink-0 items-center gap-2 rounded-full py-[15px] pr-[26px] pl-[26px] text-[15px] leading-[18px] whitespace-nowrap transition-all duration-[450ms] ease-expo hover:gap-3 hover:pr-[22px] disabled:pointer-events-none disabled:opacity-60";

function Inner({ children }: { children: ReactNode }) {
  return (
    <>
      <span>{children}</span>
      <ArrowRight className="size-[15px] opacity-70 transition-opacity duration-[450ms] group-hover:opacity-100" />
    </>
  );
}

type LinkButtonProps = ComponentPropsWithoutRef<"a"> & { kind?: Kind };

export function Button({ kind = "primary", className, children, ...props }: LinkButtonProps) {
  return (
    <a className={cn(shared, kinds[kind], className)} {...props}>
      <Inner>{children}</Inner>
    </a>
  );
}

type ActionButtonProps = ComponentPropsWithoutRef<"button"> & { kind?: Kind };

export function ActionButton({ kind = "primary", className, children, type = "button", ...props }: ActionButtonProps) {
  return (
    <button type={type} className={cn(shared, "cursor-pointer", kinds[kind], className)} {...props}>
      <Inner>{children}</Inner>
    </button>
  );
}
