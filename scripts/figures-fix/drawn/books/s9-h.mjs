import * as K from "./kit.mjs";
export * from "./kit.mjs";
/** coordinates are pixels of the ruler picture; s = its scale */
export async function go(i, w, h, s, fs, sw, body) {
  K.start(`b${i}`, w, h, { fs, sw });
  await K.save(`<g transform="scale(${1 / s}) translate(-44 -24)">${body()}</g>`);
  console.log("b" + i);
}
export const grid = (xs, ys, o = {}) => xs.map((x) => K.line(x, ys[0], x, ys[ys.length - 1], o)).join("") + ys.map((y) => K.line(xs[0], y, xs[xs.length - 1], y, o)).join("");
export const A = (a, b, c, d, o = {}) => K.line(a, b, c, d, { arrow: "end", ...o });
