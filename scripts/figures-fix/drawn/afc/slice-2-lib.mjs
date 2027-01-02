import { line, path, circ, oval, text, save, INK } from "./afc-kit.mjs";
// geometry is written in the pixels of the 3x ruler picture (origin 30,18), text too
const W = 4.4;
export const L = (a, b, c, d, w = W) => line(a, b, c, d, { w });
export const S = (d, o = {}) => path(d, { w: W, ...o });
export const P = (s, o = {}) => S("M" + s + "Z", o);
export const O = (s, o = {}) => S("M" + s, o);
export const F = (s) => path("M" + s + "Z", { fill: INK, w: 1 });
export const C = (x, y, r, o = {}) => circ(x, y, r, { w: W, ...o });
export const E = (x, y, rx, ry, o = {}) => oval(x, y, rx, ry, { w: W, ...o });
export const D = (x, y, r) => circ(x, y, r, { fill: INK, w: 0.3 });
export const R = (a, b, c, d, o) => P(`${a} ${b}H${c}V${d}H${a}`, o);
export const frames = (x0, y0, x1, y1, xs = []) => R(x0, y0, x1, y1) + xs.map((x) => L(x, y0, x, y1)).join("");
let texts = [];
export const T = (s, x, y, size = 19, o = {}) => { texts.push(text(s, (x - 30) / 3, (y - 18) / 3, { s: size, ...o })); return ""; };
export const labs = (y, xs, size) => xs.map((x, i) => T(`(${"abcd"[i]})`, x, y, size)).join("");
export async function pic(name, w, h, body) {
  const t = texts.join("");
  texts = [];
  await save("reasoning-figure-classification__cp-" + name, w, h, `<g transform="translate(-10 -6) scale(0.333333)">${body}</g>${t}`);
}

// line with a solid notched head at (x2, y2)
export const A = (x1, y1, x2, y2, len = 38, half = 14, w = W) => {
  const d = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / d, uy = (y2 - y1) / d;
  const p = (back, side) => `${(x2 - ux * back - uy * side).toFixed(1)} ${(y2 - uy * back + ux * side).toFixed(1)}`;
  return L(x1, y1, x2 - ux * len * 0.6, y2 - uy * len * 0.6, w) + F(`${p(0, 0)}L${p(len, half)}L${p(len * 0.72, 0)}L${p(len, -half)}`);
};
// a leaf from the round end (x1, y1) to the pointed end (x2, y2)
export const leaf = (x1, y1, x2, y2, half = 15) => {
  const dx = x2 - x1, dy = y2 - y1, d = Math.hypot(dx, dy), nx = (-dy / d) * half, ny = (dx / d) * half;
  const p = (t, s) => `${(x1 + dx * t + nx * s).toFixed(1)} ${(y1 + dy * t + ny * s).toFixed(1)}`;
  return S(`M${p(0, 0)}C${p(0, 0.9)} ${p(0.4, 1.5)} ${p(1, 0)}C${p(0.4, -1.5)} ${p(0, -0.9)} ${p(0, 0)}Z`);
};

export const K = { fill: "#1f2937" };
export const segs = (list) => list.map(([p, q, r, s]) => L(p, q, r, s)).join("");
// arc anticlockwise from angle a to b (degrees, 90 = up)
export const ap = (x, y, r, a, b, o = {}) => {
  const p = (d) => `${(x + r * Math.cos((d * Math.PI) / 180)).toFixed(1)} ${(y - r * Math.sin((d * Math.PI) / 180)).toFixed(1)}`;
  return S(`M${p(a)}A${r} ${r} 0 ${b - a > 180 ? 1 : 0} 0 ${p(b)}`, o);
};
