import * as K from "./kit.mjs";
export * from "./kit.mjs";
export const BL = "#0284c7";
/** Draw in the ruler sheet's own pixels (ruler unit * s + margin). fs, sw in sheet pixels. */
export function pic(i, w, h, fs, sw) {
  const s = Math.min(3, Math.max(1, 1300 / Math.max(w, h)));
  const p = K.start(`b${i}`, w, h); p.fs = fs; p.sw = sw;
  return { p, save: (b) => K.save(`<g transform="scale(${1 / s}) translate(-44,-24)">${b}</g>`) };
}
export const xx = (x, y, r, o = {}) => K.line(x - r, y - r, x + r, y + r, o) + K.line(x - r, y + r, x + r, y - r, o);
/** arrow head only, tip at t, coming from f */
export const hd = (f, t, o = {}) => K.head(...f, ...t, o);
/** head on segment a->b at fraction k */
export const on2 = (a, b, k, o = {}) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]), h = o.h ?? 16, t = [a[0] + (b[0] - a[0]) * k + ((b[0] - a[0]) / d) * h / 2, a[1] + (b[1] - a[1]) * k + ((b[1] - a[1]) / d) * h / 2]; return K.head(...a, ...t, { ...o, h }); };
/** head at the point of segment a->b near p */
export const at2 = (a, b, p, o = {}) => { const dx = b[0] - a[0], dy = b[1] - a[1], k = ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy); return on2(a, b, k, o); };
