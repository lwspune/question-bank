import * as k from "./kit.mjs";
// coordinates are those of the ruler sheet: old = (sheet - margin) / K
export function begin(i, w, h, K, fs, sw) {
  k.start("b" + i, w, h, { fs, sw });
  return (body) => k.save(`<g transform="scale(${1 / K}) translate(-44 -24)">${body}</g>`);
}
