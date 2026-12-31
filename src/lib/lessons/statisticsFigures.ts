/** Class slide pictures for statistics: values as dots on a number line, and how far each is from the centre. Drawn to scale. */
import { box, circle, figure, line, words } from "./figures";
import type { FigurePicture, Shape } from "./types";

const [LEFT, RIGHT] = [90, 520];
const say = (n: number) => `${Number(n.toFixed(2))}`;
const meanOf = (v: number[]) => v.reduce((a, b) => a + b, 0) / v.length;
const scale = (all: number[], left = LEFT) => {
  const [low, high] = [Math.min(...all), Math.max(...all)];
  return (v: number) => left + ((v - low) / (high - low || 1)) * (RIGHT - left);
};

/** One row of dots a list, all on the same scale, so a shift or a stretch is seen. A dashed mark at each mean. */
export function spread(...rows: [name: string, values: number[]][]): FigurePicture {
  // The dots start clear of the longest row name.
  const left = Math.max(LEFT, ...rows.map(([name]) => 14 * name.length + 36));
  const x = scale(rows.flatMap(([, v]) => v), left);
  let top = 0;
  const shapes: Shape[] = [];
  rows.forEach(([name, values], row) => {
    const step = row + 1;
    const most = Math.max(...values.map((v) => values.filter((w) => w === v).length));
    const foot = top + 34 + most * 18;
    const mean = meanOf(values);
    shapes.push(line([left - 14, foot], [RIGHT + 14, foot]));
    if (name) shapes.push(words(8, foot - 14, name, { side: "start", bold: true }));
    const seen = new Map<number, number>();
    let written = -Infinity;
    for (const v of values) {
      const n = seen.get(v) ?? 0;
      seen.set(v, n + 1);
      shapes.push(circle(x(v), foot - 9 - n * 18, 8, { fill: row % 2, step }));
    }
    for (const v of [...seen.keys()].sort((a, b) => a - b)) {
      // A value too close to the one before keeps its dot but not its label.
      if (x(v) - written < 14 * say(v).length + 12) continue;
      written = x(v);
      shapes.push(words(x(v), foot + 18, say(v), { step }));
    }
    shapes.push(line([x(mean), top + 26], [x(mean), foot], { dashed: true, step }));
    shapes.push(words(Math.min(Math.max(x(mean), left), RIGHT - 30), top + 12, `mean ${say(mean)}`, { bold: true, step }));
    top = foot + 40;
  });
  const alt = `Values as dots on one scale. ${rows.map(([name, v]) => `${name ? `${name}: ` : ""}${v.join(", ")} (mean ${say(meanOf(v))})`).join(". ")}.`;
  return figure(alt, top - 6, shapes);
}

/** A row a value: a bar from the centre to the value, with the distance written past its end. */
export function gaps(values: number[], centre = meanOf(values), name = "mean"): FigurePicture {
  const x = scale([...values, centre]);
  const inner = (v: number) => 60 + ((x(v) - LEFT) / (RIGHT - LEFT)) * 440;
  const row = Math.min(36, 200 / values.length);
  const height = 34 + values.length * row;
  const shapes: Shape[] = [
    words(inner(centre), 12, `${name} ${say(centre)}`, { bold: true }),
    line([inner(centre), 26], [inner(centre), height], { dashed: true }),
  ];
  values.forEach((v, i) => {
    const [y, step] = [32 + i * row, i + 1];
    const [a, b] = [inner(centre), inner(v)];
    shapes.push({ ...box(Math.min(a, b), y, Math.abs(b - a), row - 10, { fill: v < centre ? 1 : 0, step }), grow: true } as Shape);
    const left = v < centre;
    shapes.push(words(b + (left ? -8 : 8), y + (row - 10) / 2, say(Math.abs(v - centre)), { side: left ? "end" : "start", step }));
  });
  return figure(`Distances from the ${name} ${say(centre)}: ${values.map((v) => `${v} is ${say(Math.abs(v - centre))} away`).join(", ")}.`, height + 6, shapes);
}
