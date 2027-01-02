import * as K from "./kit.mjs";
export * from "./kit.mjs";
/** Body written in the big (ruler) image's own pixels: ruler 0 at (x0, y0), k big px per picture px. */
export async function big(name, w, h, x0, y0, k, fs, sw, body) {
  const P = K.start(name, w, h);
  P.fs = fs; P.sw = sw;
  await K.save(`<g transform="scale(${1 / k}) translate(${-x0} ${-y0})">${body(P)}</g>`);
}
/** Same body frame, but as a nested part: ruler units of another picture placed at (dx, dy) */
export const sub = (x0, y0, k, x, y, k2, body) => `<g transform="translate(${x} ${y}) scale(${k2 / k}) translate(${-x0} ${-y0})">${body}</g>`;
/** Draw a part with another letter size and line width (for a part that is then scaled) */
export const inSize = (P, fs, sw, fn) => { const a = P.fs, b = P.sw; P.fs = fs; P.sw = sw; const s = fn(); P.fs = a; P.sw = b; return s; };
