import { start, text, line } from "./kit.mjs";
import sharp from "sharp";
const NB = "C:/Users/vilas/AppData/Local/Temp/claude/s/042107186948/scratchpad/nb/big";
export let k = 1;
export const X = (v) => (v - 44) / k, Y = (v) => (v - 24) / k;
export const p = (a, b) => [X(a), Y(b)];
export const L = (n) => n / k;
export async function S(i, w, h, o = {}) { k = ((await sharp(`${NB}/${i}.png`).metadata()).width - 44) / w; start(`b${i}`, w, h, o); }
/** italic vector letter with a bar, centred on display point (x, y) */
export const vec = (l, x, y, s) => { const tall = "bdfhkl".includes(l), cy = Y(y), top = cy - s * (tall ? 0.52 : 0.34); return text(`*${l}*`, X(x), cy, { s }) + line(X(x) - s * 0.22, top, X(x) + s * 0.34, top, { w: s / 16, cap: "butt" }); };

import { circ, arc, resistor, hatch, poly, dot, head } from "./kit.mjs";
export const T = (s, x, y, o) => text(s, X(x), Y(y), o);
export const ln = (a, b, c, d, o) => line(X(a), Y(b), X(c), Y(d), o);
export const pl = (pts, o = {}) => poly(pts.map((q) => p(...q)), { open: true, ...o });
export const hd = (a, b, c, d, h) => head(X(a), Y(b), X(c), Y(d), { h });
export const v = (a, c, h = 14, o) => ln(...a, ...c, o) + hd(...a, ...c, h);
export const R = (a, b, o = {}) => resistor(p(...a), p(...b), { len: L(Math.hypot(b[0] - a[0], b[1] - a[1])), ...o });
export const D = (x, y, r) => dot(X(x), Y(y), { r: L(r) });
export const C = (x, y, r, o = {}) => circ(X(x), Y(y), L(r), { fill: "white", ...o });
/** galvanometer: circle with a pointer, centre and radius in display px */
export const galv = (x, y, r) => C(x, y, r) + v([x - r * 0.42, y + r * 0.45], [x + r * 0.42, y - r * 0.5], r / 4);
/** plug key: two brackets around a plug; across = "h" (wire runs sideways) or "v"; plug "dot" or "ring" */
export const plug = (x, y, r, across = "h", plug = "dot") => {
  const a = across === "h" ? [[125, 235], [-55, 55]] : [[35, 145], [215, 325]];
  return a.map(([s, e]) => arc(X(x), Y(y), L(r), s, e)).join("") + (plug === "dot" ? D(x, y, r * 0.24) : C(x, y, r * 0.22));
};
/** cell plates across a sideways wire: long at xl, short at xs, half heights */
export const plates = (xl, xs, y, hl, hs) => ln(xl, y - hl, xl, y + hl, { cap: "butt" }) + ln(xs, y - hs, xs, y + hs, { cap: "butt" });
