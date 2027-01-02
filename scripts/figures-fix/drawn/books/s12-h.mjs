import * as K from "./kit.mjs";
export * from "./kit.mjs";
/** k = displayed pixels per old pixel on the ruler sheet; every helper takes sheet pixels */
export const sheet = (k) => {
  const X = (x) => (x - 44) / k, Y = (y) => (y - 24) / k, p = (x, y) => [X(x), Y(y)];
  const L = (a, b, c, d, o) => K.line(X(a), Y(b), X(c), Y(d), o);
  const T = (s, x, y, o) => K.text(s, X(x), Y(y), o);
  const PL = (pts, o = {}) => K.poly(pts.map((q) => p(...q)), { open: true, ...o });
  const C = (pts, o) => K.curve(pts.map((q) => p(...q)), o);
  const H = (a, b, c, d, o) => K.head(X(a), Y(b), X(c), Y(d), o);
  const D = (x, y, o) => K.dot(X(x), Y(y), o);
  return { X, Y, p, L, T, PL, C, H, D, U: (v) => v / k };
};
