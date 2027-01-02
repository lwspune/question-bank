import sharp from "sharp";
import { start, save, text, line, oval, dot, path } from "./kit.mjs";

// Draw in the pixels of the ruler picture (origin 44,24), saved at the old picture's size.
export async function pic(i, w, h, fs, body, o = {}) {
  const bw = (await sharp(`C:/Users/vilas/AppData/Local/Temp/claude/s/042107186948/scratchpad/b3/big/${i}.png`).metadata()).width;
  const s = (bw - 44) / (o.ow ?? w), W = o.w ?? w, H = o.h ?? h;
  start(`b${i}`, W, H, { fs: fs * s, sw: (o.sw ?? Math.max(1.4, Math.min(W, H * 1.6) / 330)) * s });
  const P = { s };
  const inner = body(P);
  start(`b${i}`, W, H, { fs: fs * s, sw: (o.sw ?? Math.max(1.4, Math.min(W, H * 1.6) / 330)) * s });
  await save(`<g transform="scale(${1 / s}) translate(${-44 + (o.dx ?? 0) * s} ${-24 + (o.dy ?? 0) * s})">${inner}</g>`);
}
export const T = (s, x, y, a = "start", o = {}) => text(s, x, y, { a, ...o });
/** leader line through points */
export const L = (...p) => p.slice(1).map((q, i) => line(...p[i], ...q, { w: 2.2 })).join("");
export const nuc = (x, y, rx, ry, o = {}) => oval(x, y, rx, ry, { fill: o.fill ?? "#fca5a5", r: o.r }) + (o.dot === false ? "" : dot(x + (o.dx ?? 0), y + (o.dy ?? 0), { r: o.d ?? Math.min(rx, ry) * 0.38 }));
export const P_ = (d, fill, o = {}) => path(d, { fill, ...o });

/** repeatable dots inside a test region */
export const stipple = (x0, y0, x1, y1, n, ok, r = 2.2, seed = 7) => {
  let s = seed, out = "";
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  for (let k = 0, made = 0; made < n && k < n * 30; k++) { const x = x0 + rnd() * (x1 - x0), y = y0 + rnd() * (y1 - y0); if (ok(x, y)) { out += dot(x, y, { r }); made++; } }
  return out;
};
let cid = 0;
/** fill an outline with small brick-laid cells */
export const cells = (d, fill, w, h, o = {}) => {
  const id = `c${cid++}`, r = Math.min(w, h) * 0.3, cell = (x, y) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="none" stroke="#3f5218" stroke-width="${o.sw ?? 1.4}"/>`;
  return `<pattern id="${id}" width="${w}" height="${2 * h}" patternUnits="userSpaceOnUse">${cell(0, 0)}${cell(-w / 2, h)}${cell(w / 2, h)}</pattern><path d="${d}" fill="${fill}"/><path d="${d}" fill="url(#${id})" stroke="#1f2937" stroke-width="${o.edge ?? 3}"/>`;
};
