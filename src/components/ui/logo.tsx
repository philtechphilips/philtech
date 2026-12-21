import { cn } from "@/lib/cn";

const MARK_PATH =
  "M20 0C31.0457 0 40 8.9543 40 20C40 31.0457 31.0457 40 20 40C16.4347 40 13.0874 39.0669 10.1887 37.4318V59.2453L0 49.8113V0.754717H10.1887V2.56817C13.0874 0.933146 16.4347 0 20 0ZM20 10.1887C14.5814 10.1887 10.1887 14.5814 10.1887 20C10.1887 25.4186 14.5814 29.8113 20 29.8113C25.4186 29.8113 29.8113 25.4186 29.8113 20C29.8113 14.5814 25.4186 10.1887 20 10.1887Z";

/** The "p" mark on its own (overlay, loader curtain). */
export function Mark({ className, color = "#d4f24c" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 40 60" fill="none" aria-hidden className={className}>
      <path d={MARK_PATH} fillRule="evenodd" clipRule="evenodd" fill={color} />
    </svg>
  );
}

/**
 * Wordmark: lime "p" mark + "hiltech" in Manrope ExtraBold.
 * Sized in em so `text-[25px]` (nav) and `text-[32.5px]` (footer) both match Figma.
 */
export function Logo({ className }: { className?: string }) {
  return (
    <span
      role="img"
      aria-label="Philtech"
      className={cn("relative inline-block h-[1em] w-[3.76em] align-middle", className)}
    >
      <Mark className="absolute top-[0.16em] left-0 h-[0.8em] w-[0.54em]" />
      <span
        aria-hidden
        className="absolute top-[-0.36em] left-[0.52em] font-display leading-[1.368] font-extrabold tracking-[-0.04em] whitespace-nowrap text-white"
      >
        hiltech
      </span>
    </span>
  );
}
