import { start, save } from "./kit.mjs";
export * from "./kit.mjs";
/** Body written in the coordinates of the ruler picture (old px = (image - 44|24) / k). */
export function begin(i, w, h, fs, sw) {
  const k = Math.max(w, h) < 1500 ? Math.max(1, Math.min(3, 1300 / w, 1300 / h)) : 1500 / Math.max(w, h);
  start(`b${i}`, w, h, { fs, sw });
  return (body) => save(`<g transform="scale(${1 / k}) translate(-44 -24)">${body}</g>`);
}
