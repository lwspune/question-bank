/**
 * Ferry's blackbody in section: a double-walled sphere with a small hole, a cone
 * opposite the hole, and one ray that enters and is absorbed over many reflections.
 * The ray is computed by the law of reflection, never drawn by eye.
 * Spec: tests/notes-ferry-blackbody.test.ts.
 *
 * Server component: static 2-D.
 */
export type Point = readonly [number, number];

export const CENTRE: Point = [220, 200];
export const INNER_R = 100;
const OUTER_R = 122;
export const HOLE_HALF_ANGLE = 0.1;
export const CONE_HALF_BASE = 20;
const CONE_BASE_X = CENTRE[0] + Math.sqrt(INNER_R ** 2 - CONE_HALF_BASE ** 2);
export const APEX: Point = [CONE_BASE_X - 42, CENTRE[1]];

/** Above the axis, and with this cone, so no bounce crosses the cone or nears the hole. */
const RAY_OFFSET = 3;
const REFLECTIONS_AT_WALL = 6;

function reflect(d: Point, n: Point): Point {
  const k = 2 * (d[0] * n[0] + d[1] * n[1]);
  return [d[0] - k * n[0], d[1] - k * n[1]];
}

/** The ray's corners: outside the hole, the cone, then each point on the inner wall. */
function traceRay(): Point[] {
  const y = CENTRE[1] - RAY_OFFSET;
  const slope = CONE_HALF_BASE / (CONE_BASE_X - APEX[0]);
  const onCone: Point = [APEX[0] + RAY_OFFSET / slope, y];
  const len = Math.hypot(slope, 1);
  let d = reflect([1, 0], [-slope / len, -1 / len]);
  let p = onCone;
  const points: Point[] = [[38, y], onCone];
  for (let i = 0; i < REFLECTIONS_AT_WALL; i++) {
    const rel: Point = [p[0] - CENTRE[0], p[1] - CENTRE[1]];
    const b = rel[0] * d[0] + rel[1] * d[1];
    const t = -b + Math.sqrt(b * b - (rel[0] ** 2 + rel[1] ** 2 - INNER_R ** 2));
    p = [p[0] + t * d[0], p[1] + t * d[1]];
    points.push(p);
    d = reflect(d, [(CENTRE[0] - p[0]) / INNER_R, (CENTRE[1] - p[1]) / INNER_R]);
  }
  return points;
}

export const RAY: readonly Point[] = traceRay();

const f = (n: number) => n.toFixed(1);
const at = (r: number, angle: number): Point => [CENTRE[0] - r * Math.cos(angle), CENTRE[1] - r * Math.sin(angle)];

/** A wall as an open arc: all the way round except the hole on the left. */
function wall(r: number): string {
  const gap = Math.asin((INNER_R * Math.sin(HOLE_HALF_ANGLE)) / r);
  const [a, b] = [at(r, gap), at(r, -gap)];
  return `M${f(a[0])} ${f(a[1])} A${r} ${r} 0 1 1 ${f(b[0])} ${f(b[1])}`;
}

const LABELS: { lines: string[]; x: number; y: number; anchor: "start" | "end"; from: Point; to: Point }[] = [
  { lines: ["Silvered", "outer surface"], x: 8, y: 40, anchor: "start", from: [76, 64], to: at(OUTER_R, 0.8) },
  { lines: ["Evacuated", "space"], x: 432, y: 40, anchor: "end", from: [372, 64], to: at((INNER_R + OUTER_R) / 2, 2.3) },
  { lines: ["Small hole"], x: 8, y: 262, anchor: "start", from: [50, 247], to: at(OUTER_R - 6, -0.05) },
  { lines: ["Lamp black on", "inner surface"], x: 8, y: 348, anchor: "start", from: [98, 340], to: at(INNER_R, -1.0) },
  { lines: ["Conical", "projection"], x: 432, y: 348, anchor: "end", from: [388, 333], to: [CONE_BASE_X - 7, CENTRE[1] + 10] },
];

export default function FerryBlackbody() {
  const [hx, hy] = at(INNER_R, HOLE_HALF_ANGLE);
  const [ox] = at(OUTER_R, HOLE_HALF_ANGLE);
  const lowerY = 2 * CENTRE[1] - hy;
  return (
    <div className="mx-auto max-w-lg rounded-xl border bg-indigo-50/40 p-4 dark:bg-indigo-950/20">
      <svg
        viewBox="0 0 440 380"
        className="w-full"
        role="img"
        aria-label="Section of Ferry's blackbody: a double-walled sphere with evacuated space between the walls, silvered outside and coated with lamp black inside. A ray enters the small hole, strikes the conical projection opposite and is absorbed over many reflections."
      >
        <defs>
          <marker id="ferry-arrow" markerWidth="8" markerHeight="8" refX="5" refY="3" orient="auto">
            <path d="M0,0 L0,6 L7,3 z" className="fill-rose-600 dark:fill-rose-400" />
          </marker>
        </defs>

        <path d={wall(INNER_R)} className="fill-none stroke-slate-800 dark:stroke-slate-300" strokeWidth="6" />
        <path d={wall(OUTER_R)} className="fill-none stroke-slate-400 dark:stroke-slate-500" strokeWidth="4" />
        {[hy, lowerY].map((y) => (
          <line key={y} x1={f(ox)} y1={f(y)} x2={f(hx)} y2={f(y)} className="stroke-slate-500 dark:stroke-slate-400" strokeWidth="3" />
        ))}
        <path
          d={`M${f(CONE_BASE_X)} ${CENTRE[1] - CONE_HALF_BASE} L${f(APEX[0])} ${APEX[1]} L${f(CONE_BASE_X)} ${CENTRE[1] + CONE_HALF_BASE} Z`}
          className="fill-slate-800 dark:fill-slate-300"
        />

        {/* Each reflection leaves less of the ray: it fades as it is absorbed. */}
        {RAY.slice(1).map((p, i) => {
          const q = RAY[i];
          const mid: Point = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
          return (
            <polyline
              key={i}
              points={[q, mid, p].map(([x, y]) => `${f(x)},${f(y)}`).join(" ")}
              className="fill-none stroke-rose-600 dark:stroke-rose-400"
              strokeWidth="2"
              markerMid="url(#ferry-arrow)"
              opacity={f(1 - i * 0.12)}
            />
          );
        })}

        {LABELS.map((l) => (
          <g key={l.lines[0]}>
            <line x1={l.from[0]} y1={l.from[1]} x2={f(l.to[0])} y2={f(l.to[1])} className="stroke-slate-500 dark:stroke-slate-400" strokeWidth="1" />
            <circle cx={f(l.to[0])} cy={f(l.to[1])} r="4" className="fill-indigo-600 stroke-white dark:fill-indigo-300 dark:stroke-slate-900" strokeWidth="1.5" />
            {l.lines.map((line, i) => (
              <text key={line} x={l.x} y={l.y + i * 17} textAnchor={l.anchor} fontSize="14" fontWeight="600" className="fill-slate-800 dark:fill-slate-200">
                {line}
              </text>
            ))}
          </g>
        ))}
        <text x="8" y="184" fontSize="14" className="fill-rose-700 dark:fill-rose-300">Radiation</text>
      </svg>
      <p className="mt-2 text-center text-xs text-muted-foreground">
        A ray that enters the hole loses energy at every reflection, so almost none of it comes back out. The hole acts as the blackbody.
      </p>
    </div>
  );
}
