import type { RoadPicture as Road } from "@/lib/lessons/types";

const LEFT = 90;
const RIGHT = 710;
const ROW = 74;

/** A road between two places with one arrow per trip, computed from the legs. */
export default function RoadPicture({ road }: { road: Road }) {
  const height = 56 + road.legs.length * ROW;
  const x = (share: number) => LEFT + (RIGHT - LEFT) * share;
  return (
    <svg viewBox={`0 0 800 ${height}`} role="img" aria-label={road.alt} className="mt-[0.6em] h-auto w-full max-w-4xl font-sans">
      {[
        { at: LEFT, name: road.start },
        { at: RIGHT, name: road.end },
      ].map((p) => (
        <g key={p.name}>
          <line x1={p.at} x2={p.at} y1={40} y2={height - 8} stroke="currentColor" strokeWidth={3} strokeDasharray="6 6" opacity={0.45} />
          <text x={p.at} y={26} textAnchor="middle" fontSize={26} fontWeight={600} fill="currentColor">
            {p.name}
          </text>
        </g>
      ))}
      {road.legs.map((leg, i) => {
        const y = 56 + i * ROW + 38;
        const [a, b] = leg.back ? [x(leg.to), x(leg.from)] : [x(leg.from), x(leg.to)];
        const dir = leg.back ? -1 : 1;
        return (
          <g key={i}>
            <line x1={a} x2={b - dir * 12} y1={y} y2={y} stroke="currentColor" strokeWidth={4} />
            <path d={`M ${b} ${y} l ${-dir * 18} -10 v 20 z`} fill="currentColor" />
            <text x={(a + b) / 2} y={y - 12} textAnchor="middle" fontSize={24} fill="currentColor">
              {leg.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
