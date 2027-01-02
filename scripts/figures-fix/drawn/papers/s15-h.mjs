import * as K from "./kit.mjs";
export * from "./kit.mjs";
export const L = K.line;
export const T = K.text;
export const I = (s, x, y, o = {}) => K.text(s, x, y, { i: true, ...o });
export const A = (x1, y1, x2, y2, o = {}) => K.line(x1, y1, x2, y2, { arrow: "end", ...o });
export const D = (x1, y1, x2, y2, o = {}) => K.line(x1, y1, x2, y2, { dash: true, ...o });
/** graph line through points */
export const G = (...p) => K.poly(p, { open: true });
/** axes from origin: t axis to xe (starting at xs), y axis up to yt (starting at yb) */
export const ax = (x, y, xe, yt, o = {}) => A(o.xs ?? x, y, xe, y) + A(x, o.yb ?? y, x, yt);
export const tk = (x, y, k = 4) => K.line(x, y - k, x, y + k);
export const tkx = (x, y, k = 4) => K.line(x - k, y, x + k, y);
