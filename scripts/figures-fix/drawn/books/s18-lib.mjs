import { start, save, path, curve, line, head, INK } from "./kit.mjs";
/** draw in the ruler sheet's screen pixels: (x0,y0) = ruler zero, k = screen px per old px */
export async function pic(i, w, h, x0, y0, k, fs, sw, body) {
  start(`b${i}`, w, h, { fs, sw });
  await save(`<g transform="scale(${1 / k}) translate(${-x0} ${-y0})">${body()}</g>`);
}
/** open arrow head (two strokes), tip at b, coming from a */
export const vee = (a, b, h = 22, o = {}) => {
  const t = Math.atan2(b[1] - a[1], b[0] - a[0]);
  return [-0.5, 0.5].map((d) => line(b[0], b[1], b[0] - h * Math.cos(t + d), b[1] - h * Math.sin(t + d), o)).join("");
};
export const P = (d, o = {}) => path(d, o);
