import * as k from "./kit.mjs";
export const W = { 49:[408,352,1268],50:[753,614,1344],51:[569,426,1344],52:[1131,374,1344],53:[844,454,1344],54:[887,429,1344],55:[460,366,1344],56:[613,488,1344],57:[530,443,1344],58:[407,346,1265],59:[1148,1038,1344],60:[371,436,1150],61:[583,307,1344],62:[673,418,1344],63:[642,415,1344],64:[482,439,1344],65:[480,384,1344],66:[639,533,1344],67:[636,355,1344],68:[800,614,1344],69:[931,703,1344],70:[484,570,1148],72:[533,301,1344],73:[579,311,1344],74:[381,240,1187],75:[501,295,1344],76:[636,363,1344],79:[1433,335,1477],81:[181,196,587],82:[593,267,1344],83:[281,333,887],85:[1286,711,1344],88:[864,471,1344],90:[680,365,1344],91:[1139,611,1344],92:[290,319,914] };
/** start picture i; returns converters from ruler-picture pixels to old pixels */
export function go(i, cap, lw = 6) {
  const [w, h, bw] = W[i], s = (bw - 44) / w;
  const P = k.start(`b${i}`, w, h, { fs: cap / s / 0.72, sw: lw / s });
  const X = (x) => (x - 44) / s, Y = (y) => (y - 24) / s, p = (x, y) => [X(x), Y(y)];
  return { P, s, X, Y, p };
}
/** plain geometry: pts {name:[dx,dy]}, segs "AB CD", labs [[text,dx,dy]] */
export function geo(i, cap, o) {
  const c = go(i, cap, o.lw ?? 7), q = {};
  for (const [n, v] of Object.entries(o.pts)) q[n] = c.p(...v);
  let b = (o.segs ?? []).map(([a, z, opt]) => k.line(...q[a], ...q[z], opt)).join("");
  for (const [t, x, y, opt] of o.labs ?? []) b += k.text(t, c.X(x), c.Y(y), opt);
  if (o.fig) b += k.text(o.fig[0], c.X(o.fig[1]), c.Y(o.fig[2]), { s: c.P.fs * 0.9 });
  if (o.more) b += o.more(q, c);
  return k.save(b);
}
export const S = (str) => str.split(" ").map((x) => [x[0], x[1]]);
