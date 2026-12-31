/** The pictures on class slides: short builders for the session files, and what the deck asks of them. */
import type { BarPart, BarsPicture, DialPicture, FigurePicture, LessonPicture, MotionPicture, RoadPicture, Slide } from "./types";

/** The drawing's own units (the SVG viewBox), so a label's fit can be checked without a browser. */
export const PICTURE_WIDTH = 560;
export const ROAD_LEFT = 50;
export const ROAD_RIGHT = 510;
export const LABEL_SIZE = 24;
/** Where the words beside a dial begin. */
export const DIAL_WORDS = 270;
/** A little over the average width of a character at LABEL_SIZE. */
const CHAR = 12.5;

type Trip = [label: string, time: number];

/** Out and back on one road: what each way says, and how long it takes. */
export function road(start: string, end: string, going: Trip, back: Trip): RoadPicture {
  return {
    kind: "road",
    start,
    end,
    legs: [
      { label: going[0], time: going[1], from: 0, to: 1 },
      { label: back[0], time: back[1], from: 0, to: 1, back: true },
    ],
  };
}

/** One trip in parts, end to end: [length, label over the arrow, time it takes, note under it]. */
export function stretch(start: string, end: string, parts: [number, string, number, string?][]): RoadPicture {
  const total = parts.reduce((sum, [size]) => sum + size, 0);
  let done = 0;
  return {
    kind: "road",
    start,
    end,
    oneRow: true,
    legs: parts.map(([size, label, time, note]) => {
      const from = done / total;
      done += size;
      return { from, to: done / total, label, time, note };
    }),
  };
}

/** The same road, each trip on its own row, all at once: [what it says, time it takes, how late it starts]. */
export function race(start: string, end: string, ...trips: [string, number, number?][]): RoadPicture {
  return { kind: "road", start, end, race: true, legs: trips.map(([label, time, wait]) => ({ label, time, wait, from: 0, to: 1 })) };
}

/** Movers on one clock: [what it says, from, to, starts at, stops at, its length if it is a train]. */
export function motion(
  length: number,
  on: { marks?: [number, string][]; zones?: [number, number, string][] },
  ...movers: [string, number, number, number, number, number?][]
): MotionPicture {
  return {
    kind: "motion",
    length,
    marks: (on.marks ?? []).map(([at, label]) => ({ at, label })),
    zones: (on.zones ?? []).map(([from, to, label]) => ({ from, to, label })),
    movers: movers.map(([label, from, to, start, end, size]) => ({ label, from, to, start, end, size })),
  };
}

/** The SMIL key times of [waiting, setting off, arriving, the end of the picture]. */
export function moverTiming(p: MotionPicture, i: number): number[] {
  const total = Math.max(...p.movers.map((m) => m.end));
  const { start, end } = p.movers[i];
  return [0, start / total, end / total, 1];
}

/** Runners on a round track: [what it says, starts at, stops at], in turns clockwise from the top. */
export function dial(marks: [number, string][], ...turners: [string, number, number][]): DialPicture {
  return { kind: "dial", marks: marks.map(([at, label]) => ({ at, label })), turners: turners.map(([label, from, to]) => ({ label, from, to })) };
}

type Part = [size: number, label: string, note?: string, idle?: "idle"];

/** Bars to one scale: [name, parts]. */
export function bars(...rows: [string, Part[]][]): BarsPicture {
  return {
    kind: "bars",
    rows: rows.map(([name, parts]) => ({
      name,
      parts: parts.map(([size, label, note, idle]): BarPart => ({ size, label, note, idle: idle === "idle" })),
    })),
  };
}

/** A ratio as rows of equal parts: [name, how many parts, what one part is]. */
export const equalParts = (...rows: [string, number, string][]): BarsPicture =>
  bars(...rows.map(([name, n, one]): [string, Part[]] => [name, Array.from({ length: n }, (): Part => [1, one])]));

/** Intervals repeated side by side on one scale, until they all end together. */
export function beats(total: number, ...every: number[]): BarsPicture {
  const odd = every.find((n) => total % n !== 0);
  if (odd) throw new Error(`${odd} does not go into ${total}`);
  return bars(...every.map((n): [string, Part[]] => [`every ${n}`, Array.from({ length: total / n }, (): Part => [n, ""])]));
}

export const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;

/** A cost under its selling price: the gain on the end, or the loss as an empty box. */
export function sale(cost: number, sold: number): BarsPicture {
  const longest = Math.max(cost, sold);
  const gap = +Math.abs(sold - cost).toFixed(2);
  const fit = (size: number, says: string) => (says.length * CHAR <= (PICTURE_WIDTH * size) / longest ? says : "");
  const change: Part = [gap, fit(gap, `${sold > cost ? "+" : "−"}${rupees(gap)}`), "", sold > cost ? undefined : "idle"];
  const kept = Math.min(cost, sold);
  return bars(["cost", [[cost, rupees(cost)]]], [`sold for ${rupees(sold)}`, [[kept, rupees(kept)], change]]);
}

/** A label if its part of the longest bar has room for it, else nothing. */
export const fits = (size: number, longest: number, says: string) => (says.length * 15 <= (PICTURE_WIDTH * size) / longest ? says : "");

/** One bar cut into parts, each labelled where the label fits. */
export function split(name: string, ...parts: [number, string][]): [string, Part[]] {
  const all = parts.reduce((sum, [n]) => sum + n, 0);
  return [name, parts.map(([n, says]): Part => [n, fits(n, all, says)])];
}

export const withAnswer = <P extends LessonPicture>(picture: P): P => ({ ...picture, withAnswer: true });

/** Whether the slide's picture is on screen once `shown` parts are open. */
export function pictureOpen(slide: Slide, shown: number): boolean {
  if (!("picture" in slide) || !slide.picture) return false;
  if (!slide.picture.withAnswer) return true;
  switch (slide.kind) {
    case "worked":
      return shown > slide.steps.length;
    case "question":
      return shown > 1;
    default:
      return shown > 0;
  }
}

/** The width of the longest bar, which fills the picture. */
export const barScale = (p: BarsPicture) => PICTURE_WIDTH / Math.max(...p.rows.map((r) => r.parts.reduce((sum, x) => sum + x.size, 0)));

/** How long a picture plays: long enough to follow, short enough not to need a pause button (WCAG 2.2.2). */
export const PLAY_SECONDS = 4;

/** One traveller: the place along the road, and which row it is on, at each moment. */
export type Drive = { at: number[]; leg: number[]; keyTimes: number[] };

/** One traveller for a trip in legs; in a race, one for each leg. */
export function drives(p: RoadPicture): Drive[] {
  if (p.race) {
    const total = Math.max(...p.legs.map((l) => (l.wait ?? 0) + l.time));
    return p.legs.map((l, i) => {
      const wait = l.wait ?? 0;
      return { at: [l.from, l.from, l.to, l.to], leg: [i, i, i, i], keyTimes: [0, wait / total, (wait + l.time) / total, 1] };
    });
  }
  const total = p.legs.reduce((sum, l) => sum + l.time, 0);
  let done = 0;
  const out: Drive = { at: [], leg: [], keyTimes: [] };
  p.legs.forEach((l, i) => {
    out.at.push(l.back ? l.to : l.from, l.back ? l.from : l.to);
    out.leg.push(p.oneRow ? 0 : i, p.oneRow ? 0 : i);
    out.keyTimes.push(done / total, (done + l.time) / total);
    done += l.time;
  });
  return [out];
}

export function barTiming(p: BarsPicture, row: number, part: number): { delay: number; duration: number } {
  const perUnit = (PLAY_SECONDS * barScale(p)) / PICTURE_WIDTH;
  const { parts } = p.rows[row];
  return { delay: parts.slice(0, part).reduce((sum, x) => sum + x.size, 0) * perUnit, duration: parts[part].size * perUnit };
}

/** When a shape comes in, in seconds: the last one with half a second to spare. */
export function shapeDelay(p: FigurePicture, step: number): number {
  const last = Math.max(1, ...p.shapes.map((s) => s.step ?? 0));
  return 0.4 + ((PLAY_SECONDS - 0.5) * (step - 1)) / last;
}

/** Words that leave the picture or sit on words before them. */
function crowdedWords(p: FigurePicture): string[] {
  const placed = p.shapes.flatMap((s) => {
    if (s.type !== "words") return [];
    const width = s.text.length * CHAR;
    const left = s.side === "start" ? s.x : s.side === "end" ? s.x - width : s.x - width / 2;
    return [{ text: s.text, left, right: left + width, y: s.y }];
  });
  return placed
    .filter((w, i) => {
      // A short label is judged by its letters, not by the allowance for wide ones.
      const out = w.left < -4 || w.right > PICTURE_WIDTH + 4 || w.y < 10 || w.y > p.height - 8;
      return out || placed.slice(0, i).some((o) => Math.abs(o.y - w.y) < 22 && o.left < w.right - 4 && w.left < o.right - 4);
    })
    .map((w) => w.text);
}

export function labelsThatDoNotFit(p: LessonPicture): string[] {
  if (p.kind === "figure") return crowdedWords(p);
  // A dial's words stand beside it, on lines of their own.
  if (p.kind === "dial") return p.turners.map((t) => t.label).filter((t) => t.length * CHAR > PICTURE_WIDTH - DIAL_WORDS - 24);
  if (p.kind === "motion") {
    const scale = PICTURE_WIDTH / p.length;
    return [
      ...p.movers.filter((m) => m.label.length * CHAR > PICTURE_WIDTH).map((m) => m.label),
      ...p.zones.filter((z) => z.label.length * CHAR > (z.to - z.from) * scale).map((z) => z.label),
    ];
  }
  const boxes =
    p.kind === "bars"
      ? p.rows.flatMap((r) => r.parts.map((x) => ({ ...x, width: x.size * barScale(p) })))
      : p.legs.map((l) => ({ ...l, width: (l.to - l.from) * (ROAD_RIGHT - ROAD_LEFT) }));
  return boxes.flatMap((b) => [b.label, b.note ?? ""].filter((t) => t.length * CHAR > b.width));
}

const said = (x: { label: string; note?: string }) => (x.note ? `${x.label} (${x.note})` : x.label);

export function pictureAlt(p: LessonPicture): string {
  if (p.kind === "figure") return p.alt;
  if (p.kind === "bars") {
    return `Bars drawn to scale. ${p.rows.map((r) => `${r.name ? `${r.name}: ` : ""}${r.parts.map(said).join(", ")}.`).join(" ")}`;
  }
  if (p.kind === "dial") {
    const turns = p.turners.map((t) => `${t.label}: ${+Math.abs(t.to - t.from).toFixed(2)} turns ${t.to < t.from ? "anticlockwise" : "clockwise"}.`);
    const marked = p.marks.map((m) => m.label).filter(Boolean);
    return `A circle, moving to scale. ${turns.join(" ")}${marked.length ? ` Marked: ${marked.join(", ")}.` : ""}`;
  }
  if (p.kind === "motion") {
    const marked = [...p.marks, ...p.zones].map((m) => m.label).filter(Boolean);
    const moves = p.movers.map((m) => `${m.label}${m.from === m.to ? "" : m.to > m.from ? " goes right" : " goes left"}.`);
    return `Moving picture, to scale. ${moves.join(" ")}${marked.length ? ` Marked: ${marked.join(", ")}.` : ""}`;
  }
  const where = `A road from ${p.start} to ${p.end}`;
  if (p.oneRow) return `${where} in ${p.legs.length} parts: ${p.legs.map(said).join(", ")}.`;
  if (p.race) return `${where}, ${p.legs.length === 2 ? "two" : p.legs.length} trips side by side: ${p.legs.map(said).join("; ")}.`;
  return `${where}. ${p.legs.map((l) => `${l.back ? "Coming back" : "Going"}: ${said(l)}.`).join(" ")}`;
}
