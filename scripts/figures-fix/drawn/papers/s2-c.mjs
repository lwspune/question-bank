import { start, save, line, path, poly, dot, circ, oval, text, curve, head, on, g, cell, sw, F, INK, GREY, RED } from "./kit.mjs";
import { L } from "./s2-lib.mjs";
const FIELD = "#0369a1", CU = "#a0522d";
/** chevron-free arrow head: tip at p, pointing at angle d (degrees, 90 = up) */
const tip = (x, y, d, o = {}) => { const h = o.h ?? 14, a = (d * Math.PI) / 180; return head(x - Math.cos(a) * h, y + Math.sin(a) * h, x + Math.cos(a) * (h / 2), y - Math.sin(a) * (h / 2), { h, c: o.c ?? INK }).replace("", ""); };
/** arrow head on a bezier (2 to 4 control points) at x, pointing with (dir 1) or against (dir -1) the way the curve is written */
const bez = (p, t) => p.length === 1 ? p[0] : bez(p.slice(1).map((q, i) => [p[i][0] + (q[0] - p[i][0]) * t, p[i][1] + (q[1] - p[i][1]) * t]), t);
const onCurve = (p, x, dir, h = 13) => {
  let best = 0; for (let t = 0; t <= 1; t += 0.002) if (Math.abs(bez(p, t)[0] - x) < Math.abs(bez(p, best)[0] - x)) best = t;
  const a = bez(p, best - 0.01), b = bez(p, best + 0.01), m = bez(p, best), d = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (dir * (b[0] - a[0])) / d, uy = (dir * (b[1] - a[1])) / d;
  return head(m[0] - ux * h, m[1] - uy * h, m[0] + (ux * h) / 2, m[1] + (uy * h) / 2, { h });
};
const magnet = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fca5a5" stroke="${INK}" stroke-width="1.6"/>`;

// bar magnet field (b2040 lower part, b2043 lower part)
const barField = () => {
  const cx = 308, cy = 505, o = { c: FIELD, w: 2.6 };
  let s = "";
  // [top of loop, widest x offset, y of widest, start offset on the end of the magnet]
  const loops = [[345, 150, 430, 12], [386, 128, 450, 9], [417, 107, 465, 6], [446, 90, 478, 3], [465, 76, 486, 0]];
  for (const [T, X, Y] of loops) for (const up of [1, -1]) {
    const m = (y) => (up === 1 ? y : 2 * cy - y);
    for (const sx of [1, -1]) {
      s += path(`M${cx + sx * 68} ${m(503)}C${cx + sx * 92} ${m(482)} ${cx + sx * X} ${m(Y + 26)} ${cx + sx * X} ${m(Y - 4)}C${cx + sx * X} ${m(Y - (Y - T) * 0.62)} ${cx + sx * X * 0.56} ${m(T)} ${cx} ${m(T)}`, o);
    }
    s += tip(cx - 4, m(T), 180, { h: 18 });
  }
  const side = [[[227, 508], [130, 508], [10, 508]], [[227, 504], [120, 500], [30, 476]], [[227, 500], [140, 491], [71, 457]], [[227, 512], [120, 516], [30, 545]], [[227, 516], [140, 526], [71, 564]]];
  const rightSide = [[[390, 508], [480, 508], [626, 508]], [[390, 504], [500, 500], [608, 475]], [[390, 500], [477, 491], [566, 457]], [[390, 512], [500, 516], [608, 545]], [[390, 516], [477, 526], [566, 564]]];
  for (const p of [...side, ...rightSide]) s += path(`M${p[0]}Q${p[1]} ${p[2]}`, o);
  const xs = [125, 133, 149, 148, 163], xr = [492, 488, 474, 488, 473];
  side.forEach((p, i) => { s += onCurve(p, xs[i], -1, 18); });
  rightSide.forEach((p, i) => { s += onCurve(p, xr[i], 1, 18); });
  s += magnet(227, 488, 163, 38) + L("S", 241, 508) + L("N", 372, 508);
  return s;
};
const compass = (x, y, d) => { const a = (d * Math.PI) / 180, ux = Math.cos(a), uy = -Math.sin(a); return circ(x, y, 11.5, { fill: "#e0f2fe", w: 2.6, c: "#ca8a04" }) + line(x - ux * 9, y - uy * 9, x + ux * 9, y + uy * 9, { w: 1.5 }) + head(x, y, x + ux * 10, y + uy * 10, { h: 6 }) + line(x - ux * 9, y - uy * 9, x - ux * 11.5 - uy * 3.5, y - uy * 11.5 + ux * 3.5, { w: 1.1 }) + line(x - ux * 9, y - uy * 9, x - ux * 11.5 + uy * 3.5, y - uy * 11.5 - ux * 3.5, { w: 1.1 }) + dot(x, y, { r: 1.8 }); };
{ // 2040
  start("b2040", 636, 686, { fs: 23, sw: 1.9 });
  let s = "";
  for (const [x, y, d] of [[310, 24, 180], [213, 44, 210], [422, 41, 155], [146, 87, 235], [486, 86, 137], [117, 145, 265], [514, 145, 100], [127, 211, 300], [505, 212, 50]]) s += compass(x, y, d);
  s += magnet(182, 236, 272, 40) + L("S", 206, 256) + L("N", 431, 256) + L("S", 110, 190) + L("N", 133, 238) + L("N", 525, 194) + L("S", 492, 239);
  s += line(63, 306, 574, 306, { c: "#b6bbc2" }) + barField();
  await save(s);
}
// solenoid with its field (b2041, upper part of b2043)
const solenoid = () => {
  const o = { w: 2.4 };
  let s = "";
  // loops: [left x, top, flat bottom]
  for (const [xl, T, Fy] of [[70, 26, 160], [90, 49, 152], [107, 65, 144]]) for (const up of [1, -1]) {
    const m = (y) => (up === 1 ? y : 355 - y), xr = 382 - xl, cx = 191, w = cx - xl;
    const half = (k) => `C${cx + k * (w - 16)} ${m(Fy)} ${cx + k * w} ${m(Fy - 8)} ${cx + k * w} ${m(Fy - 35)}C${cx + k * w} ${m(Fy - 35 - (Fy - 35 - T) * 0.65)} ${cx + k * w * 0.58} ${m(T)} ${cx} ${m(T)}`;
    s += path(`M${cx} ${m(Fy)}L${xr - 40} ${m(Fy)}${half(1)}`, o) + path(`M${cx} ${m(Fy)}L${xl + 40} ${m(Fy)}${half(-1)}`, o);
    const far = (k) => [[cx + k * w, m(Fy - 35)], [cx + k * w, m(Fy - 35 - (Fy - 35 - T) * 0.65)], [cx + k * w * 0.58, m(T)], [cx, m(T)]];
    // arrows: the field runs right to left over the outside of every loop
    if (T === 26) s += onCurve(far(1), 281, 1);
    if (T === 49) s += onCurve(far(1), 192, 1);
    if (T === 65) s += onCurve(far(-1), 139, -1);
  }
  for (const [y0, yi, y1] of [[128, 164, 127], [152, 171, 152], [177, 177, 177], [203, 184, 204], [228, 190, 228]]) {
    const a = [[11, y0], [70, yi + (y0 - yi) * 0.15], [131, yi]], b = [[272, yi], [325, yi + (y1 - yi) * 0.15], [378, y1]];
    s += path(`M${a[0]}Q${a[1]} ${a[2]}H272Q${b[1]} ${b[2]}`, o) + onCurve(a, y0 === 128 || y0 === 228 ? 58 : 51, 1) + onCurve(b, y0 === 128 || y0 === 228 ? 340 : 350, 1);
  }
  const c = { c: CU, w: 2.8 };
  for (let i = 0; i < 8; i++) s += oval(163 + i * 11.7, 175.5, 15, 42.5, c);
  s += path("M131 150Q146 134 163 133", c) + path("M272 150Q260 134 245 133", c);
  s += path("M131 150V249H188M220 249H244", { w: 2.4 }) + path("M272 150V249H268", { w: 2.4 });
  s += cell([188, 249], [220, 249], 3) + L("+", 182, 232) + L("−", 226, 227) + path("M250 238Q238 249 250 260M262 238Q274 249 262 260", { w: 2.4 }) + dot(256, 249, { r: 4 }) + L("K", 249, 272, { s: 16 });
  s += tip(166, 249, 180, { h: 16 });
  s += L("S", 117, 177, { bg: true, s: 17 }) + L("N", 285, 177, { bg: true, s: 17 });
  return s;
};
{ // 2041
  start("b2041", 390, 346, { fs: 18, sw: 1.8 });
  await save(solenoid());
}
{ // 2043
  start("b2043", 636, 745, { fs: 20, sw: 1.9 });
  await save(g(solenoid(), { x: 123 }) + line(63, 365, 575, 365, { c: "#b6bbc2" }) + g(barField(), { y: 60 }));
}
{ // 2042
  start("b2042", 567, 427, { fs: 22, sw: 1.9 });
  const o = { w: 2.8 }, cu = { c: CU, w: 4.5 };
  let s = poly([[10, 260], [164, 163], [363, 236], [206, 337]], { fill: F.grey, w: 5 });
  for (const [rx, ry] of [[26, 20], [58, 46], [78, 60]]) s += `<ellipse cx="178" cy="250" rx="${rx}" ry="${ry}" fill="none" stroke="#0284c7" stroke-width="3" stroke-dasharray="7 5"/>`;
  s += tip(112, 214, 52, { c: "#0284c7" });
  s += circ(100, 259, 14, { fill: "#e0f2fe", c: "#ca8a04", w: 3.5 }) + line(93, 252, 107, 266, { w: 0.9 }) + line(93, 266, 107, 252, { w: 0.9 }) + line(100, 271, 100, 249, { w: 1.5 }) + tip(100, 249, 90, { h: 8 }) + dot(100, 240, { r: 3.6, c: "#0284c7" });
  s += line(178, 96, 178, 245, cu) + line(178, 326, 178, 371, cu) + path("M167 120L178 137L189 120", cu);
  s += path("M178 96H266M335 96H440M470 96H544V200M544 238V371H322M292 371H178", o);
  s += poly([[266, 96], [271, 86], [279, 106], [287, 86], [295, 106], [303, 86], [311, 106], [319, 86], [327, 106], [335, 96]], { open: true, w: 2.8 }) + line(277, 125, 307, 66, { arrow: "end", w: 2.8, h: 14 });
  s += circ(455, 96, 15, { w: 2.8 }) + L("A", 455, 96) + L("−", 433, 81) + L("+", 481, 81);
  for (const [y, h, w] of [[200, 20, 3.5], [213, 12, 5], [225, 20, 3.5], [238, 12, 5]]) s += line(544 - h, y, 544 + h, y, { w, cap: "butt" });
  s += L("+", 523, 189) + L("−", 528, 255);
  s += path("M532 165L544 146L556 165M532 325L544 306L556 325", o);
  s += L("(", 293, 370, { s: 42 }) + L(")", 322, 370, { s: 42 }) + dot(307, 371, { r: 5 });
  s += L("Variable", 303, 18) + L("resistance", 303, 43) + L("X", 155, 92) + L("Y", 155, 374) + L("K", 307, 411) + L("P", 89, 233) + L("Q", 50, 256);
  await save(s);
}
