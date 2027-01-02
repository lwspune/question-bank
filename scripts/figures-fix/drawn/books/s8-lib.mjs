import sharp from "sharp";
import * as K from "./kit.mjs";
const S = "C:/Users/vilas/AppData/Local/Temp/claude/s/042107186948/scratchpad/nb";
const CAPS = { 318: "Fig. 3.6", 322: "Fig. 5.9", 324: "Graph 7.6", 329: "Fig. 1.6", 342: "Fig. 14.6", 344: "Fig. 14.9", 346: "Fig. 14.27", 347: "Fig. 14.28", 348: "Fig. 14.25" };
/** Draw in the pixels of the ruler picture (big/<i>.png). */
export async function pic(i, w, h, fs, sw, body) {
  const k = ((await sharp(`${S}/big/${i}.png`).metadata()).width - 44) / w;
  const cap = CAPS[i], z = fs * 0.75;
  const P = K.start(`b${i}`, w, h + (cap ? Math.ceil((z * 1.5) / k) : 0));
  P.fs = fs; P.sw = sw;
  const b = body(K, P, k) + (cap ? K.text(cap, 44 + (w * k) / 2, 24 + h * k + z * 0.65, { s: z }) : "");
  await K.save(`<g transform="scale(${1 / k}) translate(-44 -24)">${b}</g>`);
}
