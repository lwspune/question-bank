import sharp from "sharp";
import * as K from "./kit.mjs";
export * from "./kit.mjs";
const S = "C:/Users/vilas/AppData/Local/Temp/claude/s/042107186948/scratchpad/b3";
import { readFileSync } from "node:fs";
const slice = JSON.parse(readFileSync(`${S}/slice-8.json`, "utf8"));
let k = 1;
/** Draw in the pixels of the ruler picture (as shown); fs, sw are in those pixels too. extra = [right, bottom] in old pixels */
export async function pic(i, fs, sw, body, extra = [0, 0]) {
  const [w, h] = slice.find((r) => r.i === i).size;
  const bw = (await sharp(`${S}/big/${i}.png`).metadata()).width;
  k = (bw - 44) / w;
  K.start(`b${i}`, w + extra[0], h + extra[1], { fs: fs * 1, sw });
  await K.save(`<g transform="scale(${1 / k}) translate(-44 -24)">${body()}</g>`);
}
export const T = (s, x, y, o = {}) => K.text(s, x, y, o);
export const L = (x1, y1, x2, y2, o = {}) => K.line(x1, y1, x2, y2, o);
export const A = (x1, y1, x2, y2, o = {}) => K.line(x1, y1, x2, y2, { arrow: "end", ...o });
export const P = (pts, o = {}) => K.poly(pts, { open: true, ...o });
export const chev = (x, y, d, h = 16, o = {}) => { const a = (typeof d === "number" ? d : { r: 0, l: 180, u: -90, d: 90 }[d]) * Math.PI / 180, p = (da) => [x - h * Math.cos(a + da), y - h * Math.sin(a + da)]; return P([p(-0.62), [x, y], p(0.62)], o); };
