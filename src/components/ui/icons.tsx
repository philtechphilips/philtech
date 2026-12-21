import type { SVGProps } from "react";

// The design uses the text glyphs → ↗ ↑ set in Urbanist. These SVGs keep the
// same size and weight on every platform, whatever fallback font it has.

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  width: "1em",
  height: "1em",
  viewBox: "0 0 16 16",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.25,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

export function ArrowRight(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M3 8h10M9.5 4.5 13 8l-3.5 3.5" />
    </svg>
  );
}

export function ArrowUpRight(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" />
    </svg>
  );
}

export function ArrowUp(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M8 13V3M4.5 6.5 8 3l3.5 3.5" />
    </svg>
  );
}

/** The cursor used in the UI/UX service card. */
export function Pointer(props: IconProps) {
  return (
    <svg width="18" height="23" viewBox="0 0 18 23" fill="none" aria-hidden {...props}>
      <path
        d="M0.60046 1.24905V19.2636L5.6045 14.2596L9.60773 22.266L12.6101 21.2652L8.60692 13.2587H15.6126L0.60046 1.24905Z"
        fill="white"
        strokeWidth="1.2"
        stroke="#161615"
      />
    </svg>
  );
}
