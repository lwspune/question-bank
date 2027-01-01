/**
 * A Learn lesson's content shapes, copied from Concept Ladder (src/content/types.ts, afca8bf).
 * The lesson body is stored as jsonb in learn_concepts.body (migration 0192).
 *
 * Text fields are KaTeX-aware: `$…$` inline math, `$$…$$` display math, `**…**` bold.
 */

/** A point in the complex plane as [real part, imaginary part]. */
export type Pt = [number, number];

/** A convex or co-convex piece of the plane; a region is the overlap of its shapes. */
export type Shape =
  | { kind: "disc"; centre: Pt; r: number }
  | { kind: "outsideDisc"; centre: Pt; r: number }
  /** Keeps the side on the left when walking from the first point to the second. */
  | { kind: "halfPlane"; through: [Pt, Pt] }
  /** Angles in degrees, anticlockwise from `from` to `to`. */
  | { kind: "sector"; centre: Pt; from: number; to: number };

export type FigureElement = {
  /**
   * When the element appears. In a worked example or solution, the step
   * (1-based) that introduces it; on the idea slide, the order it animates in.
   * Omitted: shown from the start.
   */
  step?: number;
  /** Plain text, no LaTeX: "z", "1 + 2i", "|z| = 3". */
  label?: string;
  /** Where the label sits relative to its anchor (default "ne"). */
  labelAt?: "n" | "s" | "e" | "w" | "ne" | "nw" | "se" | "sw";
  /** Colour role (default: accent for the main object). */
  tone?: "accent" | "muted" | "good" | "bad";
} & (
  /** `hollow` marks an excluded point (e.g. the start of a ray); `small` draws an electron's dot. */
  | { kind: "point"; at: Pt; hollow?: boolean; small?: boolean }
  /** An atom or ion: a disc of radius `r` with its symbol (the label) in the middle, hiding the bonds listed before it. */
  | { kind: "atom"; at: Pt; r: number }
  /** An arrow; `from` defaults to the origin. */
  | { kind: "vector"; from?: Pt; to: Pt }
  /** `ticks` marks equal sides: 1 to 3 short strokes across its middle, the same count on each equal side. */
  | { kind: "segment"; from: Pt; to: Pt; dashed?: boolean; ticks?: 1 | 2 | 3 }
  /** The whole line through two points, clipped to the view. */
  | { kind: "line"; through: [Pt, Pt]; dashed?: boolean }
  /** Starts at `from` (excluded) in the direction `angle`, in degrees. */
  | { kind: "ray"; from: Pt; angle: number }
  | { kind: "circle"; centre: Pt; r: number; dashed?: boolean }
  /** Axis-aligned: `rx` along the real axis, `ry` along the imaginary axis. */
  | { kind: "ellipse"; centre: Pt; rx: number; ry: number; dashed?: boolean }
  /**
   * One branch of a hyperbola, clipped to the view. `axis` is the direction
   * it opens along; `branch` picks the side (+1: right or up). Vertices at
   * centre ± a along that axis; `b` is the other semi-axis.
   */
  | { kind: "hyperbola"; centre: Pt; a: number; b: number; axis: "x" | "y"; branch: 1 | -1; dashed?: boolean }
  /**
   * A polyline through `points`, clipped to the view: a function's graph, a
   * parabola. The author's helper computes the points (enough to look smooth).
   * Mark open or closed ends with `point` elements.
   */
  | { kind: "curve"; points: Pt[]; dashed?: boolean }
  /** Angles in degrees, anticlockwise from `from` to `to`. */
  | { kind: "arc"; centre: Pt; r: number; from: number; to: number }
  /**
   * An arm of length `r` turning about `centre` (default the origin) from `from` (default 0)
   * to `to` degrees, tracing the angle it sweeps. Positive is anticlockwise; past a full turn
   * the trace winds outward. It rotates at a steady pace when it animates; still, it shows the
   * terminal arm. Its label sits at the arm's tip.
   */
  | { kind: "turn"; centre?: Pt; r: number; from?: number; to: number }
  /** A small arc marking an angle at `at`, anticlockwise from `from` to `to` degrees. */
  | { kind: "angle"; at: Pt; from: number; to: number }
  /** A right angle's square mark at `at`, between the arms at `from` and `from` + 90 degrees. */
  | { kind: "rightAngle"; at: Pt; from: number }
  /** Text alone, anchored at a point. */
  | { kind: "label"; at: Pt }
  /** Shaded overlap of the shapes. */
  | { kind: "region"; within: Shape[] }
  /**
   * A rectangle centred at `at`, `w` by `h` plane units, with its label written inside on one line:
   * a flowchart step, a timeline band, a pyramid tier.
   */
  | { kind: "box"; at: Pt; w: number; h: number }
  /** A filled shape through `points`, closed back to the first: a map region, an outline. Its label sits at its middle. `solid` fills it fully (a wedge bond). */
  | { kind: "area"; points: Pt[]; solid?: boolean }
  /**
   * A picture (a textbook figure) filling the rectangle whose top-left corner is `at`, `w` wide and `h` tall.
   * `src` is "/figures/<chapter>/<name>.webp", served from the learn-figures bucket (lib/learn/figures/imageSrc).
   * Drawn under every other element; the figure's `credit` names its source.
   */
  | { kind: "image"; src: string; at: Pt; w: number; h: number }
);

/**
 * The fields each kind of element may carry beyond `step`, `label`, `labelAt` and `tone`. The import
 * (lib/learn/bundle.ts) refuses a drawing that uses anything else: FigureView would leave it out, and the
 * lesson would show half a picture (2026-12-30: a new "atom" shape, 428 molecules drawn as bonds alone).
 * Typed from FigureElement, so a kind or field added there must be listed here.
 */
type KindFields = { [K in FigureElement["kind"]]: Record<Exclude<keyof Extract<FigureElement, { kind: K }>, "kind" | "step" | "label" | "labelAt" | "tone">, true> };
const KIND_FIELDS: KindFields = {
  point: { at: true, hollow: true, small: true },
  atom: { at: true, r: true },
  vector: { from: true, to: true },
  segment: { from: true, to: true, dashed: true, ticks: true },
  line: { through: true, dashed: true },
  ray: { from: true, angle: true },
  circle: { centre: true, r: true, dashed: true },
  ellipse: { centre: true, rx: true, ry: true, dashed: true },
  hyperbola: { centre: true, a: true, b: true, axis: true, branch: true, dashed: true },
  curve: { points: true, dashed: true },
  arc: { centre: true, r: true, from: true, to: true },
  turn: { centre: true, r: true, from: true, to: true },
  angle: { at: true, from: true, to: true },
  rightAngle: { at: true, from: true },
  label: { at: true },
  region: { within: true },
  box: { at: true, w: true, h: true },
  area: { points: true, solid: true },
  image: { src: true, at: true, w: true, h: true },
};
export const FIGURE_KINDS = Object.keys(KIND_FIELDS) as FigureElement["kind"][];
const SHARED_FIELDS = new Set(["kind", "step", "label", "labelAt", "tone"]);

/** What FigureView could not draw in a stored element ("shape helix", "glow on a point"), else null. */
export function undrawable(el: Record<string, unknown>): string | null {
  const kind = String(el.kind);
  if (!Object.hasOwn(KIND_FIELDS, kind)) return `shape ${kind}`;
  const known = KIND_FIELDS[kind as FigureElement["kind"]] as Record<string, true>;
  const extra = Object.keys(el).find((k) => !SHARED_FIELDS.has(k) && !Object.hasOwn(known, k));
  return extra ? `a ${kind}'s "${extra}"` : null;
}

/** Where a figure's picture comes from, printed under it. */
export type FigureCredit = { text: string; from: "textbook" | "library" };

/** A figure on the Argand plane or the xy-plane, drawn with axes. Equal scale on both axes, except in a chart. */
export type Figure = {
  /** Read by screen readers in place of the picture: what it shows, in words. */
  alt: string;
  /**
   * "argand" (default): Re and Im, imaginary ticks. "xy": x and y, plain numbers.
   * "none": no axes or grid (Venn diagrams).
   */
  axes?: "argand" | "xy" | "none";
  /** The visible window: real parts from x[0] to x[1], imaginary parts from y[0] to y[1]. */
  view: { x: [number, number]; y: [number, number] };
  /**
   * A data chart (histogram, frequency polygon): x and y scale separately to a 400 × 240
   * plot, and both axes run along its bottom and left edges, numbered every `x` and `y`
   * units from the view's start. Round shapes don't belong in a chart (they would stretch).
   */
  chart?: { x: number; y: number; xTitle?: string; yTitle?: string };
  /** Required when an element is a picture: "Balbharati Std XII Biology, Fig. 8.18". */
  credit?: FigureCredit;
  elements: FigureElement[];
};

/** Shown after the learner answers. Steps are inline text, like worked-example steps. */
export type Solution = {
  steps: string[];
  /** Elements may carry `step` to appear alongside that step. */
  figure?: Figure;
};

/**
 * A formal slide: text whose bold lead-in titles it, with a figure that plays through like the
 * idea slide's; or a title and points revealed one per click, figure step n with point n
 * (AUTHORING.md 20).
 */
export type FormalSection = { body: string; figure?: Figure } | { title: string; points: string[]; figure?: Figure };

export type WorkedExample = {
  prompt: string;
  steps: string[];
  answer: string;
  /** Element `step`s match the worked steps (1-based). */
  figure?: Figure;
};

/** A concept's lesson: the hook, then the explanation (Concept Ladder's `Concept`, the parts a lesson shows). */
export type LessonBody = {
  hook: { prompt: string; reveal: string };
  explanation: {
    intuition: string | string[];
    formal: string | FormalSection[];
    worked: WorkedExample;
    figure?: Figure;
    visualSpec: string;
  };
};
