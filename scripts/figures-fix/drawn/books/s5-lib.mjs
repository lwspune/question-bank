import * as K from "./kit.mjs";
export * from "./kit.mjs";
/** Picture i of old size w x h. The body is written in the pixels of the ruler sheet (big/<i>.png). */
export async function pic(i, w, h, bw, fn, o = {}) {
  const s = (bw - 44) / w, P = K.start(`b${i}`, w, h, o);
  P.fs = o.bfs ?? P.fs * s; P.sw = o.bsw ?? P.sw * s;
  const body = fn(P);
  await K.save(`<g transform="scale(${1 / s}) translate(-44 -24)">${body}</g>`);
}
