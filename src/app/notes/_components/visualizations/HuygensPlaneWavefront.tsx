/**
 * Huygens' construction of a plane wavefront (Balbharati Physics XII, Fig. 7.2 (a)):
 * equal forward wavelets of radius vT from points on AB, and their common tangent A′B′.
 * Spec: tests/notes-hsc-wave-optics-huygens.test.ts.
 *
 * Server component: static 2-D.
 */
export const OLD_FRONT_X = 170;
export const WAVELET_R = 70;
export const NEW_FRONT_X = OLD_FRONT_X + WAVELET_R;
export const SOURCES_Y = [110, 145, 180, 215, 250] as const;

const TOP = SOURCES_Y[0];
const BOTTOM = SOURCES_Y[SOURCES_Y.length - 1];
const MIDDLE = SOURCES_Y[2];
/** Rays run between the numbered sources, so no arrow crosses a number. */
const RAYS_Y = SOURCES_Y.slice(1).map((y, i) => (y + SOURCES_Y[i]) / 2);

/** The forward half of a wavelet centred on the old wavefront at height y. */
export function waveletPath(y: number): string {
  return `M${OLD_FRONT_X} ${y - WAVELET_R} A${WAVELET_R} ${WAVELET_R} 0 0 1 ${OLD_FRONT_X} ${y + WAVELET_R}`;
}

const INK = "fill-slate-800 dark:fill-slate-200";
const NEW_INK = "fill-indigo-700 dark:fill-indigo-300";

export default function HuygensPlaneWavefront() {
  return (
    <div className="mx-auto max-w-lg rounded-xl border bg-indigo-50/40 p-4 dark:bg-indigo-950/20">
      <svg
        viewBox="0 0 420 340"
        className="w-full"
        role="img"
        aria-label="Huygens' construction for a plane wavefront. Points 1 to 5 on the old wavefront AB each send out a forward half-circle wavelet of radius vT. The straight line A′B′ touching all of them, parallel to AB and a distance vT ahead, is the new wavefront."
      >
        <defs>
          <marker id="hpw-ray" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <path d="M0,0 L0,6 L7,3 z" className="fill-amber-600 dark:fill-amber-400" />
          </marker>
          <marker id="hpw-radius" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
            <path d="M0,0 L0,6 L7,3 z" className="fill-rose-600 dark:fill-rose-400" />
          </marker>
        </defs>

        {RAYS_Y.map((y) => (
          <g key={y} className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="1.5">
            <line x1="60" y1={y} x2="140" y2={y} markerEnd="url(#hpw-ray)" />
            <line x1={NEW_FRONT_X + 12} y1={y} x2={NEW_FRONT_X + 92} y2={y} markerEnd="url(#hpw-ray)" />
          </g>
        ))}

        {SOURCES_Y.map((y) => (
          <path key={y} d={waveletPath(y)} className="fill-none stroke-sky-600 dark:stroke-sky-400" strokeWidth="1.5" />
        ))}

        <line x1={OLD_FRONT_X} y1={TOP} x2={OLD_FRONT_X} y2={BOTTOM} className="stroke-slate-800 dark:stroke-slate-200" strokeWidth="3" />
        <line x1={NEW_FRONT_X} y1={TOP} x2={NEW_FRONT_X} y2={BOTTOM} className="stroke-indigo-600 dark:stroke-indigo-400" strokeWidth="3" />

        {SOURCES_Y.map((y, i) => (
          <g key={y}>
            <circle cx={OLD_FRONT_X} cy={y} r="4" className={INK} />
            <text x={OLD_FRONT_X - 9} y={y + 5} textAnchor="end" fontSize="13" className={INK}>
              {i + 1}
            </text>
          </g>
        ))}

        <line
          x1={OLD_FRONT_X}
          y1={MIDDLE}
          x2={NEW_FRONT_X}
          y2={MIDDLE}
          className="stroke-rose-600 dark:stroke-rose-400"
          strokeWidth="2"
          markerEnd="url(#hpw-radius)"
        />
        <text x={OLD_FRONT_X + 16} y={MIDDLE - 6} textAnchor="middle" fontSize="14" fontWeight="600" className="fill-rose-700 dark:fill-rose-300">
          vT
        </text>

        <g fontSize="15" fontWeight="600">
          <text x={OLD_FRONT_X - 9} y={TOP - 10} textAnchor="end" className={INK}>
            A
          </text>
          <text x={OLD_FRONT_X - 9} y={BOTTOM + 22} textAnchor="end" className={INK}>
            B
          </text>
          <text x={NEW_FRONT_X + 8} y={TOP - 4} className={NEW_INK}>
            A′
          </text>
          <text x={NEW_FRONT_X + 8} y={BOTTOM + 14} className={NEW_INK}>
            B′
          </text>
        </g>

        <g fontSize="14">
          <text x={OLD_FRONT_X - 9} y="298" textAnchor="end" className={INK}>
            Old wavefront
          </text>
          <text x={OLD_FRONT_X - 9} y="315" textAnchor="end" className={INK}>
            at time 0
          </text>
          <text x={NEW_FRONT_X + 8} y="298" className={NEW_INK}>
            New wavefront
          </text>
          <text x={NEW_FRONT_X + 8} y="315" className={NEW_INK}>
            at time T
          </text>
          <text x={NEW_FRONT_X + 8} y="36" className="fill-sky-700 dark:fill-sky-300">
            Secondary wavelets,
          </text>
          <text x={NEW_FRONT_X + 8} y="53" className="fill-sky-700 dark:fill-sky-300">
            radius vT
          </text>
          <line x1={NEW_FRONT_X + 4} y1="42" x2={OLD_FRONT_X + 38} y2="50" className="stroke-sky-700 dark:stroke-sky-300" strokeWidth="1" />
          <text x="60" y="80" className="fill-amber-700 dark:fill-amber-300">
            Parallel rays
          </text>
        </g>
      </svg>
      <p className="mt-2 text-center text-xs text-muted-foreground">
        Every wavelet has the same radius, so the line touching them all is parallel to AB: a plane wavefront stays plane.
      </p>
    </div>
  );
}
