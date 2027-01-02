import { start, save, line, head, poly, circ, dot, text } from "./kit.mjs";
/** Body is written in the pixels of the ruler picture (old * s + 44, 24). */
export function img(i, w, h, W, w0 = w, fsK = 1) {
  const s = (W - 44) / w0, P = start(`b${i}`, w, h);
  P.sw *= s; P.fs *= s * fsK;
  return { s, P, done: (body) => save(`<g transform="scale(${1 / s}) translate(-44 -24)">${body}</g>`) };
}
const pts = (s) => s.trim().split(/\s+/).map((p) => p.split(",").map(Number));
const dirs = { r: [1, 0], l: [-1, 0], u: [0, -1], d: [0, 1] };
export async function circuit(c) {
  const k = img(c.i, c.w, c.h, c.W, c.w0, 1);
  k.P.fs = c.fs; k.P.sw = c.sw;
  let b = "";
  for (const w of c.wires) b += poly(pts(w), { open: true });
  for (const [hx, hy, tx, ty, dx, dy] of c.sw_) b += line(hx, hy, tx, ty) + dot(dx, dy, { r: c.sw * 2 });
  for (const [x, y, d] of c.arrows ?? []) b += head(x - dirs[d][0] * 10, y - dirs[d][1] * 10, x, y, { h: c.sw * 7 });
  for (const [d, x, y] of c.dots ? c.dots.map((p) => [1, ...p]) : []) b += dot(x, y, { r: c.sw * 2 });
  if (c.bat) { const [xs, y, L, S] = c.bat; xs.forEach((x, j) => { const H = j % 2 ? S : L; b += line(x, y - H, x, y + H, { w: j % 2 ? c.sw * 1.9 : c.sw, cap: "butt" }); }); }
  if (c.vbat) { const [x, ys, L, S] = c.vbat; ys.forEach((y, j) => { const H = j % 2 ? S : L; b += line(x - H, y, x + H, y, { w: j % 2 ? c.sw * 1.9 : c.sw, cap: "butt" }); }); }
  if (c.lamp) { const [x, y, r] = c.lamp; b += circ(x, y, r, { fill: "#fef9c3" }) + text("L", x, y, { s: r * 1.1 }); }
  for (const [t, x, y] of c.lab) b += text(t, x, y);
  for (const [t, x, y] of c.extra ?? []) b += text(t, x, y, { s: c.fs * 0.75 });
  await k.done(b);
}
