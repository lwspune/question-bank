// coordinates below are pixels of the ruler picture: old = (px - 44, py - 24) / k
import * as K from "./kit.mjs";
export * from "./kit.mjs";
export async function pic(i, w, h, k, fs, sw, body) {
  K.start("b" + i, w, h, { fs: fs * k, sw: sw * k });
  // start() sizes are in ruler pixels; the group scales them back to old pixels
  await K.save(`<g transform="scale(${1 / k}) translate(-44 -24)">${body()}</g>`);
}
export const seg = (pts, o = {}) => K.poly(pts, { open: true, ...o });
export const T = (s, x, y, o = {}) => K.text(s, x, y, o);
