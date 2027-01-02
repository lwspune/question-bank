// Draw in the pixels of the ruler picture (ruler origin 43,23; s = big pixels per old pixel).
import * as K from "./kit.mjs";
export async function pic(i, w, h, s, fs, sw, body) {
  const P = K.start(`b${i}`, w, h);
  P.fs = fs; P.sw = sw;
  await K.save(`<g transform="scale(${1 / s}) translate(-43 -23)">${body()}</g>`);
}
export const L = (a, b, c, d, o) => K.line(a, b, c, d, o);
export const W = (pts) => K.poly(pts, { open: true });
export const Z = (pts, o) => K.poly(pts, o);
export const S = (t, x, y, o = {}) => K.text(t, x, y, { a: "start", ...o });
export const C = (t, x, y, o = {}) => K.text(t, x, y, o);
export const dash = (x, y, k = 12) => K.line(x - k, y, x + k, y, { cap: "butt" });
/** label "a." with its baseline at y */
export const lb = (t, x, base, fs) => K.text(t, x, base - fs * 0.35, { a: "start", s: fs });
