// coordinates in the ruler picture's own pixels
import { start, save } from "./kit.mjs";
export async function pic(i, w, h, draw, o = {}) {
  const k = Math.min(3, 1300 / Math.max(w, h)), u = Math.min(w, h * 1.6);
  const P = start(`b${i}`, w, h, { fs: (o.fs ?? Math.max(13, Math.min(34, u / 21))) * k, sw: (o.sw ?? Math.max(1.4, u / 330)) * k });
  await save(`<g transform="scale(${1 / k}) translate(-43 -24)">${draw(P)}</g>`);
}
