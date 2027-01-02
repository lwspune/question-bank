import { readFileSync } from "node:fs";
import { start, save } from "./kit.mjs";
export * from "./kit.mjs";
const S = "C:/Users/vilas/AppData/Local/Temp/claude/s/042107186948/scratchpad/nb";
const list = JSON.parse(readFileSync(`${S}/slice-16.json`, "utf8"));
/** Coordinates in the ruler sheet's pixels: s = sheet pixels per old pixel. fs, sw in sheet pixels. */
export async function pic(i, s, fs, sw, make, o = {}) {
  const r = list.find((x) => x.i === i), [w, h] = r.size;
  const P = start(`b${i}`, o.w ?? w, o.h ?? h);
  P.fs = fs; P.sw = sw;
  await save(`<g transform="scale(${1 / s}) translate(-44 -24)">${make(P)}</g>`);
}
