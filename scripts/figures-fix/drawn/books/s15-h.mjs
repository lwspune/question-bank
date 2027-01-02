import { readFileSync } from "node:fs";
import * as K from "./kit.mjs";
export * from "./kit.mjs";
const S = JSON.parse(readFileSync("C:/Users/vilas/AppData/Local/Temp/claude/s/042107186948/scratchpad/nb/slice-15.json", "utf8"));
const BIG = { 750: 1344, 751: 1344, 752: 1269, 763: 950, 766: 822, 768: 874, 772: 1544, 780: 1226, 788: 1238, 794: 713, 796: 1118 };
/** Coordinates in go() are pixels of the RULER picture (big/<i>.png). cap = capital letter height there. */
export async function go(i, cap, fn, W, H) {
  const q = S.find((x) => x.i === i), [w, h] = q.size, s = ((BIG[i] ?? 1344) - 44) / w, fs = (cap / s) * 1.34;
  const P = K.start("b" + i, W ?? w, H ?? h, { fs, sw: Math.max(2.5, w / 270, h / 300) });
  const p = (a) => [(a[0] - 44) / s, (a[1] - 24) / s];
  const k = { p, s, w, h, fs, sw: P.sw, n: (v) => v / s };
  k.l = (a, b, o) => K.line(...p(a), ...p(b), o);
  k.path = (pts, o = {}) => K.poly(pts.map(p), { open: true, ...o });
  k.closed = (pts, o = {}) => K.poly(pts.map(p), o);
  k.t = (str, x, y, o = {}) => K.text(str, ...p([x, y]), o);
  k.rt = (v, a, b, z = 40) => K.right(p(v), p(a), p(b), z / s);
  /** n ticks across segment a-b, centred at point c (default the middle) */
  k.tk = (a, b, n = 1, c) => { const m = c ?? [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], d = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / d, (b[1] - a[1]) / d]; return K.ticks(p([m[0] - u[0], m[1] - u[1]]), p([m[0] + u[0], m[1] + u[1]]), n); };
  k.ang = (v, a, b, r, o = {}) => K.angle(p(v), p(a), p(b), r / s, o);
  k.dot = (a, o) => K.dot(...p(a), o);
  const all = [q.text, q.context, q.solution, JSON.stringify(q.options ?? "")].join(" ");
  k.fig = (num, x, y) => (new RegExp("(fig(ure|\\.)?\\s*)" + num.replace(".", "\\.") + "(?!\\d)", "i").test(all) ? K.text("Fig. " + num, ...p([x, y]), { s: fs * 0.8 }) : "");
  await K.save(fn(k));
}
