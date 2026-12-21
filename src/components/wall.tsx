import Image from "next/image";
import type { CSSProperties } from "react";

// "Wall": three columns of project shots drifting 260px in opposite
// directions over 9s (ease-in-out, ping-pong), dimmed and feathered at the edges.
// Every measurement is in Figma px at 1440 wide, scaled by --u = 100vw / 1440.

const COLUMNS = [
  { left: 0, anim: "wall-up", tiles: [["offerra.jpg", 440], ["synqdb.jpg", 310], ["firacard.jpg", 380]] },
  { left: 483, anim: "wall-down", tiles: [["vpspilot.jpg", 310], ["sukuu.png", 440], ["reyts.jpg", 380]] },
  { left: 967, anim: "wall-up", tiles: [["paxform.jpg", 440], ["aralya.jpg", 310], ["autofill.jpg", 380]] },
] as const;

const u = (n: number) => `calc(var(--u) * ${n})`;

export function Wall() {
  return (
    <div
      aria-hidden
      className="relative overflow-hidden bg-ink"
      style={{ "--u": "calc(100vw / 1440)", height: u(760) } as CSSProperties}
    >
      {COLUMNS.map((col) => (
        <div
          key={col.left}
          className="loop absolute top-0 flex flex-col"
          style={{
            left: u(col.left),
            width: u(473),
            gap: u(10),
            animation: `${col.anim} 9s ease-in-out 10ms infinite alternate`,
            transform: col.anim === "wall-down" ? `translateY(${u(-260)})` : undefined,
          }}
        >
          {col.tiles.map(([name, h], i) => (
            <div key={i} className="relative w-full shrink-0 opacity-70" style={{ height: u(h) }}>
              <Image src={`/work/${name}`} alt="" fill sizes="33vw" className="object-cover" />
            </div>
          ))}
        </div>
      ))}

      <div className="absolute inset-0 bg-ink/38" />
      <div className="absolute inset-x-0 top-0 bg-linear-to-b from-ink to-transparent" style={{ height: u(220) }} />
      <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink to-transparent" style={{ height: u(300) }} />
      <div className="absolute inset-y-0 left-0 bg-linear-to-r from-ink to-transparent" style={{ width: u(220) }} />
      <div className="absolute inset-y-0 right-0 bg-linear-to-l from-ink to-transparent" style={{ width: u(220) }} />
    </div>
  );
}
