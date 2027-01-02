import * as k from "./kit.mjs";
export * from "./kit.mjs";
/* body written in the coordinates of the big ruler sheet; s = sheet pixels per picture pixel */
export async function pic(i, w, h, s, fs, sw, body) {
  k.start(`b${i}`, w, h, { fs, sw });
  await k.save(`<g transform="scale(${1 / s}) translate(-44 -24)">${body()}</g>`);
}
