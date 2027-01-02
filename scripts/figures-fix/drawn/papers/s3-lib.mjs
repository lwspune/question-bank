import * as K from "./kit.mjs";
export * from "./kit.mjs";
/** Coordinates are read off the big ruler image (k = big-image pixels per old pixel). */
export function view(name, w, h, k) {
  const P = K.start(name, w, h);
  P.sw *= k; P.fs *= k;
  P.save = (body) => K.save(wrap(body, k));
  return P;
}
export const wrap = (body, k, dx = 0, dy = 0) => `<g transform="translate(${dx} ${dy}) scale(${1 / k}) translate(-44 -24)">${body}</g>`;
/** a path with arrow heads: list of [x,y,angleDeg] (screen degrees, 0 = right, 90 = down) */
export const heads = (list, h, o = {}) => list.map(([x, y, a]) => {
  const c = Math.cos((a * Math.PI) / 180), s = Math.sin((a * Math.PI) / 180);
  return K.head(x - c * h, y - s * h, x + c * h / 2, y + s * h / 2, { h, ...o });
}).join("");
