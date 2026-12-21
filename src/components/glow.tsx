import { cn } from "@/lib/cn";

/**
 * "Wave": a 1900×800 lime ellipse, heavily blurred, breathing between 6% and
 * 10% opacity every 4s. A radial gradient gives the same look as a 200px blur
 * at a fraction of the paint cost.
 */
export function Glow({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "loop pointer-events-none absolute left-1/2 -ml-[950px] h-[800px] w-[1900px] [animation:glow_4s_ease-in-out_200ms_infinite_alternate]",
        className,
      )}
      style={{
        background:
          "radial-gradient(50% 50% at 50% 50%, rgba(212,242,76,0.10) 0%, rgba(212,242,76,0.07) 40%, rgba(212,242,76,0) 100%)",
      }}
    />
  );
}
