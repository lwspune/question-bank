"use client";

import { useState, type CSSProperties } from "react";
import { RotateCcw } from "lucide-react";
import { DIAL_WORDS, LABEL_SIZE, PICTURE_WIDTH, PLAY_SECONDS, ROAD_LEFT, ROAD_RIGHT, barScale, barTiming, drives, moverTiming, pictureAlt, shapeDelay, type Drive } from "@/lib/lessons/pictures";
import type { Paint, BarsPicture, DialPicture, FigurePicture, LessonPicture as Picture, MotionPicture, RoadPicture, Shape } from "@/lib/lessons/types";
import { cn } from "@/lib/utils";

const TEXT = { textAnchor: "middle", fontSize: LABEL_SIZE, fill: "currentColor" } as const;

/**
 * Every position and every moment comes from the picture's numbers, so the
 * drawing is to scale and so is its motion: the slower trip takes longer to
 * watch. It plays once when it opens. With reduced motion set, it is still.
 */
export default function LessonPicture({ picture }: { picture: Picture }) {
  const height = heightOf(picture);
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
        {picture.kind === "bars" && <Bars picture={picture} />}
        {picture.kind === "road" && <Road picture={picture} />}
        {picture.kind === "motion" && <Motion picture={picture} />}
        {picture.kind === "dial" && <Dial picture={picture} />}
        {picture.kind === "figure" && <Figure picture={picture} />}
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

const heightOf = (p: Picture) => (p.kind === "bars" ? barsHeight(p) : p.kind === "road" ? roadHeight(p) : p.kind === "dial" ? DIAL : p.kind === "figure" ? p.height : motionHeight(p));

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
      {drives(p).map((d, i) => (
        <Traveller key={i} drive={d} />
      ))}
    </>
  );
}

function Traveller({ drive: { at, leg, keyTimes } }: { drive: Drive }) {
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

/** Stands in for a moving part when the reader has motion turned off. */
const STILL = "hidden fill-brand motion-reduce:inline";
const LANE = 70;
const motionTop = (p: MotionPicture) => (p.marks.some((m) => m.label) || p.zones.some((z) => z.label) ? 34 : 4);
const motionHeight = (p: MotionPicture) => motionTop(p) + p.movers.length * LANE + 6;

function Motion({ picture: p }: { picture: MotionPicture }) {
  const inset = 12;
  const x = (at: number) => inset + ((PICTURE_WIDTH - 2 * inset) * at) / p.length;
  const wide = (size: number) => x(size) - inset;
  const top = motionTop(p);
  const bottom = motionHeight(p) - 4;
  // A label near an edge starts or ends there, so none is cut off.
  const anchor = (at: number) => (x(at) < 70 ? "start" : x(at) > PICTURE_WIDTH - 70 ? "end" : "middle");
  return (
    <>
      {p.zones.map((z) => (
        <g key={`${z.from}${z.label}`}>
          <rect x={x(z.from)} y={top} width={wide(z.to - z.from)} height={bottom - top} className="fill-result-seen/20" />
          <text {...TEXT} x={x((z.from + z.to) / 2)} y={24} fontWeight={600}>
            {z.label}
          </text>
        </g>
      ))}
      {p.marks.map((m) => (
        <g key={`${m.at}${m.label}`}>
          <line x1={x(m.at)} x2={x(m.at)} y1={top} y2={bottom} stroke="currentColor" strokeWidth={3} strokeDasharray="6 6" opacity={0.45} />
          <text {...TEXT} textAnchor={anchor(m.at)} x={x(m.at)} y={24} fontWeight={600}>
            {m.label}
          </text>
        </g>
      ))}
      {p.movers.map((m, i) => {
        const y = top + i * LANE + 48;
        const right = m.to >= m.from;
        const [a, b] = [x(m.from), x(m.to)];
        const still = m.from === m.to;
        const timing = { dur: `${PLAY_SECONDS}s`, begin: "0.4s", keyTimes: moverTiming(p, i).join(";"), fill: "freeze" } as const;
        const values = [a, a, b, b].join(";");
        return (
          <g key={i}>
            <text {...TEXT} textAnchor={right ? "start" : "end"} x={right ? 2 : PICTURE_WIDTH - 2} y={y - 20}>
              {m.label}
            </text>
            {m.size ? (
              <>
                <line x1={0} x2={PICTURE_WIDTH} y1={y + 14} y2={y + 14} stroke="currentColor" strokeWidth={2} opacity={0.45} />
                {!still && <rect x={b} y={y - 12} width={wide(m.size)} height={24} rx={6} fill="none" stroke="currentColor" strokeWidth={2} strokeDasharray="6 6" opacity={0.45} />}
                <rect x={a} y={y - 12} width={wide(m.size)} height={24} rx={6} className={STILL} />
                <rect x={a} y={y - 12} width={wide(m.size)} height={24} rx={6} className="fill-brand motion-reduce:hidden">
                  <animate attributeName="x" values={values} {...timing} />
                </rect>
              </>
            ) : (
              <>
                {!still && (
                  <>
                    <line x1={a} x2={b - (right ? 12 : -12)} y1={y} y2={y} stroke="currentColor" strokeWidth={4} />
                    <path d={`M ${b} ${y} l ${right ? -18 : 18} -10 v 20 z`} fill="currentColor" />
                  </>
                )}
                <circle cx={a} cy={y} r={11} strokeWidth={3} className="fill-brand stroke-card motion-reduce:hidden">
                  <animate attributeName="cx" values={values} {...timing} />
                </circle>
              </>
            )}
          </g>
        );
      })}
    </>
  );
}

const DIAL = 212;
const TURNER = ["fill-brand stroke-brand", "fill-result-seen stroke-result-seen", "fill-foreground stroke-foreground"];
/** A turner stands still for the first tenth, so the class sees where it starts. */
const TURN_TIMES = "0;0.1;1";

function Dial({ picture: p }: { picture: DialPicture }) {
  const [cx, cy, radius] = [128, DIAL / 2, 72];
  const place = (at: number, r: number) => [cx + r * Math.sin(2 * Math.PI * at), cy - r * Math.cos(2 * Math.PI * at)] as const;
  return (
    <>
      <circle cx={cx} cy={cy} r={radius} fill="none" stroke="currentColor" strokeWidth={4} opacity={0.45} />
      {p.marks.map((m) => {
        const [x1, y1] = place(m.at, radius - 9);
        const [x2, y2] = place(m.at, radius + 9);
        const [x, y] = place(m.at, radius + 22);
        const side = Math.sin(2 * Math.PI * m.at);
        return (
          <g key={`${m.at}${m.label}`}>
            <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeWidth={4} />
            <text {...TEXT} textAnchor={Math.abs(side) < 0.3 ? "middle" : side > 0 ? "start" : "end"} x={x} y={y + 8}>
              {m.label}
            </text>
          </g>
        );
      })}
      {p.turners.map((t, i) => {
        const long = t.hand === "hour" ? 44 : 68;
        const shape = t.hand ? (
          <line x1={cx} y1={cy} x2={cx} y2={cy - long} strokeWidth={t.hand === "hour" ? 9 : 5} strokeLinecap="round" />
        ) : (
          <circle cx={cx} cy={cy - radius} r={12} />
        );
        const angle = (turns: number) => `${turns * 360} ${cx} ${cy}`;
        return (
          <g key={i} className={TURNER[i % 3]}>
            <g transform={`rotate(${angle(t.to)})`} className="hidden motion-reduce:inline">
              {shape}
            </g>
            <g transform={`rotate(${angle(t.to)})`} className="motion-reduce:hidden">
              <animateTransform
                attributeName="transform"
                type="rotate"
                values={[t.from, t.from, t.to].map(angle).join(";")}
                keyTimes={TURN_TIMES}
                dur={`${PLAY_SECONDS}s`}
                begin="0s"
                fill="freeze"
              />
              {shape}
            </g>
            <circle cx={DIAL_WORDS + 10} cy={cy - (p.turners.length - 1) * 20 + i * 40} r={9} />
            <text x={DIAL_WORDS + 28} y={cy - (p.turners.length - 1) * 20 + i * 40 + 8} fontSize={LABEL_SIZE} fill="currentColor" stroke="none">
              {t.label}
            </text>
          </g>
        );
      })}
    </>
  );
}

const SHADES = ["fill-brand/30", "fill-result-seen/30", "fill-foreground/20"];
/** Curves and lines that must stand out: blue, then orange. Both 3 to 1 or more on the page, in both themes. */
const INKS = ["text-brand-accent", "text-amber-600 dark:text-amber-400"];
/** A ball called red is red, in both themes. */
const PAINT: Record<Paint, string> = { red: "#ef4444", blue: "#3b82f6", green: "#22c55e", yellow: "#facc15", white: "#ffffff", black: "#1f2937", purple: "#a855f7", pink: "#f472b6", orange: "#fb923c" };

/** Shapes come in by step, so the class sees the picture built in the order it is explained. */
function Figure({ picture: p }: { picture: FigurePicture }) {
  return (
    <>
      {p.shapes.map((s, i) => {
        const grows = s.type === "poly" && s.grow;
        const foot = grows ? { transformBox: "fill-box", transformOrigin: "bottom" } as const : {};
        const way = s.away ? { "--from-x": `${s.away[0]}px`, "--from-y": `${s.away[1]}px` } : {};
        return (
          <g
            key={i}
            style={s.step ? ({ ...foot, ...way, animationDelay: `${shapeDelay(p, s.step)}s` } as CSSProperties) : undefined}
            className={cn(s.step && (s.away ? "motion-safe:animate-lesson-glide" : grows ? "motion-safe:animate-lesson-rise" : "motion-safe:animate-lesson-appear"))}
          >
            <Drawn shape={s} />
          </g>
        );
      })}
    </>
  );
}

function Drawn({ shape: s }: { shape: Shape }) {
  if (s.type === "words") {
    return (
      <text {...TEXT} textAnchor={s.side ?? "middle"} fontWeight={s.bold ? 600 : undefined} x={s.x} y={s.y + 8}>
        {s.text}
      </text>
    );
  }
  const look = {
    className: cn(s.fill === undefined ? "fill-none" : typeof s.fill === "number" && SHADES[s.fill % SHADES.length], s.ink !== undefined && INKS[s.ink % INKS.length]),
    fill: typeof s.fill === "string" ? PAINT[s.fill] : undefined,
    stroke: "currentColor",
    strokeOpacity: s.ink === undefined ? 0.7 : 1,
    strokeWidth: s.ink === undefined ? 2.5 : 4,
    strokeLinejoin: "round",
    strokeDasharray: s.dashed ? "7 6" : undefined,
  } as const;
  if (s.type === "circle") return <circle cx={s.x} cy={s.y} r={s.r} {...look} />;
  if (s.type === "poly") return <polygon points={s.at.map((q) => q.join()).join(" ")} {...look} />;
  if (s.type === "line") return <polyline points={s.at.map((q) => q.join()).join(" ")} {...look} />;
  if (s.to - s.from >= 1) return <circle cx={s.x} cy={s.y} r={s.r} {...look} />;
  const rim = (turn: number) => `${s.x + s.r * Math.sin(2 * Math.PI * turn)} ${s.y - s.r * Math.cos(2 * Math.PI * turn)}`;
  return <path d={`M ${s.x} ${s.y} L ${rim(s.from)} A ${s.r} ${s.r} 0 ${s.to - s.from > 0.5 ? 1 : 0} 1 ${rim(s.to)} Z`} {...look} />;
}
