import * as k from "./kit.mjs";
const { path, line } = k;
export const R = (h, s) => (h * h + s * s) / (2 * s);
/** arc from (x, y1) down to (x, y2) bulging sideways by sag (+ right, - left) */
export const bow = (x, y1, y2, sag, o = {}) => { const r = R((y2 - y1) / 2, Math.abs(sag)); return path(`M${x} ${y1}A${r} ${r} 0 0 ${sag > 0 ? 1 : 0} ${x} ${y2}`, o); };
export const lens = (x, y1, y2, sag, o = {}) => bow(x, y1, y2, sag, o) + bow(x, y1, y2, -sag, o);
export const ray = (x1, y1, x2, y2, tip, o = {}) => { const d = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / d, uy = (y2 - y1) / d, h = o.h ?? 9, t = Math.hypot(tip - x1, ((tip - x1) * uy) / (ux || 1)); return line(x1, y1, x2, y2, o) + k.head(x1, y1, x1 + ux * t, y1 + uy * t, { h, ...o }); };
/** short strokes along A->B, each going (dx, dy) off the line */
export const strokes = (a, b, gap, dx, dy, w = 1) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]); let s = ""; for (let i = gap * 0.5; i < d; i += gap) { const p = k.mid(a, b, i / d); s += line(p[0], p[1], p[0] + dx, p[1] + dy, { w }); } return s; };
