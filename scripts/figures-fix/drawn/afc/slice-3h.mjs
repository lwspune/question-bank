import { line, poly, path, circ, dot, text, rect } from "./afc-kit.mjs";

// coordinates as read off a zoom (origin x0,y0 in the 3x picture, scale k); default = the 3x picture itself
export const Z = (x0 = 0, y0 = 0, k = 1) => {
  const X = (v) => (x0 + v / k - 30) / 3;
  const Y = (v) => (y0 + v / k - 18) / 3;
  const pts = (s) => s.trim().split(/\s+/).map((p) => { const [a, b] = p.split(",").map(Number); return [X(a), Y(b)]; });
  return {
    X, Y,
    // "x,y x,y; x,y x,y" open polylines
    L: (s, o = {}) => s.split(";").filter((q) => q.trim()).map((q) => poly(pts(q), { open: true, ...o })).join(""),
    P: (s, o = {}) => poly(pts(s), o),
    T: (t, x, y, o = {}) => text(t, X(x), Y(y), o),
    D: (s, r = 3) => pts(s).map(([a, b]) => dot(a, b, r)).join(""),
    B: (a, b, c, d, o = {}) => rect(X(a), Y(b), X(c) - X(a), Y(d) - Y(b), o),
  };
};

// analogy sheets, in 3x-picture pixels
export const A = Z();
const o = (v) => (v - 30) / 3, p = (v) => (v - 18) / 3;
export const heads = (x1, y1, x2, y2, a = "Problem Figures", b = "Answer Figures") =>
  text(a, o(x1), p(y1), { s: 18.5, b: true, a: "start" }) + text(b, o(x2), p(y2), { s: 18.5, b: true, a: "start" });
export const frame = (x0, y0, x1, y1, divs = []) =>
  A.B(x0, y0, x1, y1, { w: 1.3 }) + divs.map((d) => A.L(`${d},${y0} ${d},${y1}`, { w: 1.3 })).join("");
export const colons = (x1, x2, y1, y2) => A.D(`${x1},${y1} ${x2},${y1} ${x1},${y2} ${x2},${y2}`, 3.2);
export const q = (x, y) => A.T("?", x, y, { s: 30 });
export const labels = (xs, y) => xs.map((x, i) => A.T(`(${"abcd"[i]})`, x, y, { s: 15 })).join("");
export const C = (x, y, r, opt = {}) => circ(o(x), p(y), r / 3, opt);
export const E = (d, opt = {}) => path(d.replace(/([ML])\s*([\d.]+)[ ,]([\d.]+)/g, (_, c, x, y) => `${c}${o(+x)} ${p(+y)}`)
  .replace(/A\s*([\d.]+)[ ,]([\d.]+) (\d+) (\d) (\d) ([\d.]+)[ ,]([\d.]+)/g, (_, rx, ry, rot, la, sw, x, y) => `A${rx / 3} ${ry / 3} ${rot} ${la} ${sw} ${o(+x)} ${p(+y)}`)
  .replace(/([QC])((?:\s*[\d.]+[ ,][\d.]+)+)/g, (_, c, rest) => c + rest.trim().split(/\s+/).map((v) => v.split(",")).map(([x, y]) => `${o(+x)} ${p(+y)}`).join(" ")), opt);
// parts of the lines a*x + b*y = c (c in list) that lie inside the convex polygon pts
export const ruled = (pts, a, b, cs, opt = { w: 1 }) => {
  const P = pts.trim().split(/\s+/).map((s) => s.split(",").map(Number));
  return cs.map((c) => {
    const hit = [];
    for (let i = 0; i < P.length; i++) {
      const [x1, y1] = P[i], [x2, y2] = P[(i + 1) % P.length];
      const f1 = a * x1 + b * y1 - c, f2 = a * x2 + b * y2 - c;
      if (f1 * f2 <= 0 && f1 !== f2) { const t = f1 / (f1 - f2); hit.push([x1 + (x2 - x1) * t, y1 + (y2 - y1) * t]); }
    }
    if (hit.length < 2) return "";
    hit.sort((m, n) => m[0] - n[0] || m[1] - n[1]);
    const s = hit[0], e = hit[hit.length - 1];
    return line(o(s[0]), p(s[1]), o(e[0]), p(e[1]), opt);
  }).join("");
};
export const seq = (a, b, step) => { const r = []; for (let v = a; v <= b + 0.01; v += step) r.push(v); return r; };

// open chevron arrow head with its tip at (x, y), coming from (x0, y0); len in 3x px
export const chev = (x0, y0, x, y, len = 19, spread = 38, opt = { w: 1.2 }) => {
  const a = Math.atan2(y0 - y, x0 - x);
  const pt = (d) => `${x + len * Math.cos(a + (d * Math.PI) / 180)},${y + len * Math.sin(a + (d * Math.PI) / 180)}`;
  return A.L(`${pt(spread)} ${x},${y} ${pt(-spread)}`, opt);
};
// filled swept (barbed) arrow head
export const barb = (x0, y0, x, y, len = 34) => {
  const a = Math.atan2(y0 - y, x0 - x);
  const pt = (l, d) => `${x + l * Math.cos(a + (d * Math.PI) / 180)},${y + l * Math.sin(a + (d * Math.PI) / 180)}`;
  return A.P(`${x},${y} ${pt(len, 27)} ${pt(len * 0.68, 0)} ${pt(len, -27)}`, { w: 0.6, fill: "#1f2937" });
};
// leaf shape from base to tip, h = half width in 3x px
export const lens = (x1, y1, x2, y2, h = 13, opt = { w: 1.2 }) => {
  const d = Math.hypot(x2 - x1, y2 - y1), nx = (-(y2 - y1) / d) * 2 * h, ny = ((x2 - x1) / d) * 2 * h;
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, f = (v) => v.toFixed(1);
  return E(`M${x1} ${y1}Q${f(mx + nx)},${f(my + ny)} ${x2},${y2}Q${f(mx - nx)},${f(my - ny)} ${x1},${y1}`, opt);
};
