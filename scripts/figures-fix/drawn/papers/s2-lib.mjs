import * as k from "./kit.mjs";
const { line, path, head, text, dot, arc, BLUE, INK } = k;
export const ang = (c, p) => (Math.atan2(c[1] - p[1], p[0] - c[0]) * 180) / Math.PI;
/** Curved mirror: centre c, through P at angle, from end point a to end point b (anticlockwise a->b); t = backing thickness, + outward */
export const mirror = (c, R, a1, a2, t, w) => {
  const A = k.on(c[0], c[1], R, a1), B = k.on(c[0], c[1], R, a2), C = k.on(c[0], c[1], R + t, a2), D = k.on(c[0], c[1], R + t, a1);
  return `<path d="M${A}A${R} ${R} 0 0 0 ${B}L${C}A${R + t} ${R + t} 0 0 1 ${D}Z" fill="#cbd0d6"/>` + arc(c[0], c[1], R, a1, a2, { w });
};
/** arrow head sitting at fraction-point p along direction a->b */
export const ah = (a, b, p, o = {}) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / d, uy = (b[1] - a[1]) / d, h = o.h ?? 14; return head(p[0] - ux * h, p[1] - uy * h, p[0] + (ux * h) / 2, p[1] + (uy * h) / 2, { h, c: o.c ?? BLUE }); };
/** point on line ab at x */
export const atX = (a, b, x) => [x, a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0])];
export const ray = (a, b, o = {}) => line(...a, ...b, { c: BLUE, ...o });
export const dash = (a, b, o = {}) => line(...a, ...b, { dash: "7 6", cap: "butt", ...o });
export const L = (s, x, y, o = {}) => text(s, x, y, o);
