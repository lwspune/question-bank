import { start, save } from "./kit.mjs";
/** Coordinates in the ruler sheet's image pixels: old = (image - origin) / s. */
export async function pic(i, w, h, s, fs, sw, fn, o = [44, 24]) {
  start(`b${i}`, w, h, { fs, sw });
  await save(`<g transform="scale(${1 / s}) translate(${-o[0]} ${-o[1]})">${fn()}</g>`);
}
