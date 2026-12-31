"use client";

import { useState } from "react";
import { RotateCcw } from "lucide-react";
import { LABEL_SIZE, PICTURE_WIDTH, PLAY_SECONDS, ROAD_LEFT, ROAD_RIGHT, barScale, barTiming, drive, pictureAlt } from "@/lib/lessons/pictures";
import type { BarsPicture, LessonPicture as Picture, RoadPicture } from "@/lib/lessons/types";
import { cn } from "@/lib/utils";

const TEXT = { textAnchor: "middle", fontSize: LABEL_SIZE, fill: "currentColor" } as const;

/**
 * Every position and every moment comes from the picture's numbers, so the
 * drawing is to scale and so is its motion: the slower trip takes longer to
 * watch. It plays once when it opens. With reduced motion set, it is still.
 */
export default function LessonPicture({ picture }: { picture: Picture }) {
  const height = picture.kind === "bars" ? barsHeight(picture) : roadHeight(picture);
  const [played, setPlayed] = useState(0);
  return (
    <div data-picture className="mt-[0.7em] flex max-w-2xl flex-col items-start lg:flex-row lg:items-center lg:gap-2">
      <svg
        key={played}
        viewBox={`0 0 ${PICTURE_WIDTH} ${height}`}
        role="img"
        aria-label={pictureAlt(picture)}
        className="h-auto w-full min-w-0 font-sans"
      >
        {picture.kind === "bars" ? <Bars picture={picture} /> : <Road picture={picture} />}
      </svg>
      <button
        type="button"
        data-replay
        aria-label="Play again"
        onClick={() => setPlayed((n) => n + 1)}
        className="mt-1 inline-flex h-11 min-w-11 shrink-0 items-center justify-center gap-2 rounded-md px-2 font-sans text-sm text-muted-foreground hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:hidden"
      >
        <RotateCcw className="h-4 w-4" aria-hidden />
        <span className="lg:hidden">Play again</span>
      </button>
    </div>
  );
}

const ROW = 74;
const roadHeight = (p: RoadPicture) => (p.oneRow ? 56 + ROW + (p.legs.some((l) => l.note) ? 20 : 0) : 56 + p.legs.length * ROW);

function Road({ picture: p }: { picture: RoadPicture }) {
  const x = (share: number) => ROAD_LEFT + (ROAD_RIGHT - ROAD_LEFT) * share;
  const height = roadHeight(p);
  const joins = p.oneRow ? p.legs.slice(1).map((l) => x(l.from)) : [];
  return (
    <>
      {[ROAD_LEFT, ...joins, ROAD_RIGHT].map((at) => (
        <line key={at} x1={at} x2={at} y1={40} y2={height - 8} stroke="currentColor" strokeWidth={3} strokeDasharray="6 6" opacity={0.45} />
      ))}
      <text {...TEXT} x={ROAD_LEFT} y={26} fontWeight={600}>
        {p.start}
      </text>
      <text {...TEXT} x={ROAD_RIGHT} y={26} fontWeight={600}>
        {p.end}
      </text>
      {p.legs.map((leg, i) => {
        const y = 94 + (p.oneRow ? 0 : i * ROW);
        const [a, b] = leg.back ? [x(leg.to), x(leg.from)] : [x(leg.from), x(leg.to)];
        const dir = leg.back ? -1 : 1;
        return (
          <g key={i}>
            <line x1={a} x2={b - dir * 12} y1={y} y2={y} stroke="currentColor" strokeWidth={4} />
            <path d={`M ${b} ${y} l ${-dir * 18} -10 v 20 z`} fill="currentColor" />
            <text {...TEXT} x={(a + b) / 2} y={y - 14}>
              {leg.label}
            </text>
            {leg.note && (
              <text {...TEXT} x={(a + b) / 2} y={y + 32}>
                {leg.note}
              </text>
            )}
          </g>
        );
      })}
      <Traveller picture={p} />
    </>
  );
}

/** One dot for the whole trip, each leg taking its own share of the time. */
function Traveller({ picture: p }: { picture: RoadPicture }) {
  const { at, leg, keyTimes } = drive(p);
  const timing = { dur: `${PLAY_SECONDS}s`, begin: "0.4s", keyTimes: keyTimes.join(";"), fill: "freeze" } as const;
  const xs = at.map((share) => ROAD_LEFT + (ROAD_RIGHT - ROAD_LEFT) * share);
  const ys = leg.map((i) => 94 + i * ROW);
  return (
    <circle cx={xs[0]} cy={ys[0]} r={11} strokeWidth={3} className="fill-brand stroke-card motion-reduce:hidden">
      <animate attributeName="cx" values={xs.join(";")} {...timing} />
      <animate attributeName="cy" values={ys.join(";")} {...timing} />
    </circle>
  );
}

const NAME = 34;
const GAP = 18;
const barHeight = (p: BarsPicture) => (p.rows.some((r) => r.parts.some((x) => x.note)) ? 76 : 50);
const rowHeight = (p: BarsPicture) => (p.rows.some((r) => r.name) ? NAME : 0) + barHeight(p);
const barsHeight = (p: BarsPicture) => p.rows.length * (rowHeight(p) + GAP);

function Bars({ picture: p }: { picture: BarsPicture }) {
  const scale = barScale(p);
  const bar = barHeight(p);
  return (
    <>
      {p.rows.map((row, r) => {
        const bottom = r * (rowHeight(p) + GAP) + rowHeight(p) + 2;
        const top = bottom - bar;
        return (
          <g key={r}>
            {row.name && (
              <text x={2} y={top - 11} fontSize={LABEL_SIZE} fontWeight={600} fill="currentColor">
                {row.name}
              </text>
            )}
            {row.parts.map((part, i) => {
              const x = row.parts.slice(0, i).reduce((sum, q) => sum + q.size * scale, 0);
              const width = part.size * scale;
              const { delay, duration } = barTiming(p, r, i);
              const box = { x: x + 2, y: top, width: width - 4, height: bar, rx: 6 };
              return (
                <g key={i}>
                  {!part.idle && (
                    <rect
                      {...box}
                      style={{ transformBox: "fill-box", transformOrigin: "left", animationDelay: `${0.4 + delay}s`, animationDuration: `${duration}s` }}
                      className={cn("motion-safe:animate-lesson-fill", i % 2 === 0 ? "fill-brand/20" : "fill-result-seen/20")}
                    />
                  )}
                  <rect {...box} fill="none" stroke="currentColor" strokeOpacity={0.45} strokeWidth={2} strokeDasharray={part.idle ? "6 6" : undefined} />
                  <text {...TEXT} fontWeight={600} x={x + width / 2} y={part.note ? top + 32 : top + bar / 2 + 8}>
                    {part.label}
                  </text>
                  {part.note && (
                    <text {...TEXT} x={x + width / 2} y={top + 61}>
                      {part.note}
                    </text>
                  )}
                </g>
              );
            })}
          </g>
        );
      })}
    </>
  );
}
