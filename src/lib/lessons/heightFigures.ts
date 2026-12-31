/** Class slide pictures for heights and distances, drawn to scale. */
import { box, circle, figure, line, words } from "./figures";
import type { FigurePicture, Shape } from "./types";

type Point = [number, number];
const rad = (deg: number) => (deg * Math.PI) / 180;

/** An eye `eye` high looking at a tower `tall` high, `away` across: the line to its top and the line to its foot. */
export function raised(eye: number, tall: number, away: number, says: [eye: string, tall: string, away: string, up: string, down: string]): FigurePicture {
  if (!(eye > 0 && tall > 0 && away > 0)) throw new Error("heights and distance must be more than zero");
  const k = Math.min(360 / away, 180 / Math.max(eye, tall));
  const ground = 214;
  const x0 = 110;
  const x1 = x0 + away * k;
  const eyeY = ground - eye * k;
  const topY = ground - tall * k;
  const beside = (up: boolean, deg: number, text: string): Shape[] => {
    if (!text) return [];
    const x = x0 + 40;
    const rise = Math.min(Math.abs(Math.tan(rad(deg))) * 40, 40);
    return [words(x, eyeY + (up ? -1 : 1) * Math.max(13, rise / 2), text, { side: "start", step: up ? 3 : 4 })];
  };
  const upDeg = (Math.atan2(tall - eye, away) * 180) / Math.PI;
  const downDeg = (Math.atan2(eye, away) * 180) / Math.PI;
  // Something shorter than the eye: both angles are below the level line.
  const angles: Shape[] =
    upDeg >= 0
      ? [...beside(true, upDeg, says[3]), ...beside(false, downDeg, says[4])]
      : [words(x0 + 58, eyeY + 15, says[3], { side: "start", step: 3 }), words(x0 + 72, eyeY + 72 * Math.tan(rad((downDeg - upDeg) / 2)), says[4], { side: "start", step: 4 })];
  return figure(
    `From ${says[0] || "a height"} a tower ${says[1] || ""} is seen ${says[2] ? `${says[2]} away` : ""}. The angles are ${says[3]} up and ${says[4]} down.`,
    240,
    line([10, ground], [550, ground]),
    { ...box(x0 - 14, eyeY, 14, ground - eyeY, { fill: 1, step: 1 }), grow: true } as Shape,
    { ...box(x1, topY, 14, ground - topY, { fill: 0, step: 2 }), grow: true } as Shape,
    line([x0, eyeY], [x1, eyeY], { dashed: true, step: 2 }),
    line([x0, eyeY], [x1, topY], { step: 3 }),
    line([x0, eyeY], [x1, ground], { step: 4 }),
    words(x0 - 22, Math.min((eyeY + ground) / 2, ground - 14), says[0], { side: "end", bold: true, step: 1 }),
    words(x1 + 22, Math.min((topY + ground) / 2, ground - 14), says[1], { side: "start", bold: true, step: 2 }),
    words((x0 + x1) / 2, 230, says[2], { bold: true }),
    angles,
  );
}

/** Two things straight above one spot, seen from one point on the ground at two angles. */
export function twoHeights(low: number, high: number, says: [low: string, high: string]): FigurePicture {
  if (!(low > 0 && high > low && high < 90)) throw new Error("angles must rise from low to high");
  const [ground, x0] = [204, 90];
  const away = Math.min(360, 170 / Math.tan(rad(high)));
  const x = x0 + away;
  const [a, b] = [ground - away * Math.tan(rad(low)), ground - away * Math.tan(rad(high))];
  return figure(
    `Two things above one spot, ${says[0]} and ${says[1]}, seen at ${low} and ${high} degrees.`,
    222,
    line([10, ground], [550, ground]),
    line([x, ground], [x, b], { dashed: true, step: 1 }),
    line([x0, ground], [x, a], { step: 2 }),
    line([x0, ground], [x, b], { step: 3 }),
    circle(x, a, 8, { fill: 0, step: 2 }),
    circle(x, b, 8, { fill: 1, step: 3 }),
    words(x + 18, a, says[0], { side: "start", bold: true, step: 2 }),
    words(x + 18, b, says[1], { side: "start", bold: true, step: 3 }),
    words(x0 - 10, ground - 40, `${low}°`, { side: "end", step: 2 }),
    words(x0 - 10, ground - 66, `${high}°`, { side: "end", step: 3 }),
  );
}

/** A flag on a round dome: from 45° the flag is only just seen, past the edge of the dome. Dome radius r, flag r(√2 − 1). */
export function domeFlag(): FigurePicture {
  const r = 106;
  const [cx, ground] = [400, 204];
  const top: Point = [cx, ground - r * Math.SQRT2];
  const at = (deg: number): Point => [cx + r * Math.cos(rad(deg)), ground - r * Math.sin(rad(deg))];
  const near = cx - (ground - top[1]);
  const far = cx - (ground - top[1]) * Math.sqrt(3);
  return figure(
    "A flag of height h on a dome of radius r. At 45 degrees the line to the top of the flag just touches the dome.",
    222,
    line([10, ground], [550, ground]),
    Array.from({ length: 36 }, (_, i) => line(at(i * 5), at(i * 5 + 5), { step: 1 })),
    line([cx, ground - r], top, { step: 2 }),
    line([far, ground], top, { step: 3 }),
    line([near, ground], top, { step: 4 }),
    words(cx + 14, ground - (r + r * Math.SQRT2) / 2, "h", { side: "start", bold: true, step: 2 }),
    words(cx + 14, ground - r / 2, "r", { side: "start", bold: true }),
    line([cx, ground], [cx, ground - r], { dashed: true }),
    words(far + 44, ground - 14, "30°", { side: "start", step: 3 }),
    words(near + 34, ground - 14, "45°", { side: "start", step: 4 }),
  );
}
