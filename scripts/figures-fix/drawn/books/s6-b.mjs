import { BLUE, F, INK, start, save, line, poly, path, text, circ, arc, dot, plot, head, on, ticks } from "./kit.mjs";

const xt = (xs, y, h = 8) => xs.map((x) => line(x, y - h, x, y + h, { w: 2.6 })).join("");
const yt = (ys, x, h = 8) => ys.map((y) => line(x - h, y, x + h, y, { w: 2.6 })).join("");
const open = (x, y, r = 6.5) => circ(x, y, r, { c: BLUE, w: 3, fill: "white" });
const full = (x, y, r = 7) => dot(x, y, { r, c: BLUE });
const B = { c: BLUE, w: 3 };

start("b231", 468, 452, { fs: 23, sw: 2.3 });
await save(line(37, 227.3, 426, 227.3, { arrow: "both", h: 15 }) + line(231, 422, 231, 33, { arrow: "both", h: 15 })
  + xt([94, 139.5, 185.5, 277, 323, 369], 227.3) + yt([135, 180, 272, 318, 364], 231)
  + line(59, 310.4, 276, 85.5, B) + full(276.5, 85) + line(278, 272.7, 431, 116, B) + open(278, 272.7)
  + ["-3", "-2", "-1", "1", "2", "3"].map((s, i) => text(s, [87, 138, 192, 268, 321, 369][i], 252)).join("")
  + text("(1, 3)", 315, 64) + text("(1, −1)", 313, 307) + text("O", 248, 243) + text("X′", 22, 227) + text("X", 446, 227) + text("Y", 231, 17) + text("Y′", 235, 438));

start("b232", 464, 457, { fs: 23, sw: 2.3 });
await save(line(38, 228, 427, 228, { arrow: "both", h: 15 }) + line(233, 424, 233, 34, { arrow: "both", h: 15 })
  + xt([95, 141, 187.5, 279, 325, 371], 228) + yt([135, 181, 273, 319, 365], 233)
  + line(62, 312.5, 279, 86.5, B) + open(280, 86) + line(281.5, 274, 434, 116, B) + open(281.5, 274.5)
  + ["-3", "-2", "-1", "1", "2", "3"].map((s, i) => text(s, [88, 140, 193, 275, 324, 370][i], 253)).join("")
  + text("(1, 3)", 315, 64) + text("(1, −1)", 315, 307) + text("O", 250, 243) + text("X′", 23, 228) + text("X", 446, 228) + text("Y", 233, 17) + text("Y′", 237, 441));

start("b233", 460, 448, { fs: 23, sw: 2.3 });
await save(line(40, 224, 429, 224, { arrow: "both", h: 15 }) + line(234.5, 419, 234.5, 29, { arrow: "both", h: 15 })
  + xt([97, 143, 189, 281, 327, 373], 224) + yt([177, 269, 315, 361], 234.5)
  + poly([[63, 306], [234.5, 131], [408, 306]], { open: true, ...B }) + open(234.5, 131)
  + ["−3", "−2", "−1", "1", "2", "3"].map((s, i) => text(s, [88, 139, 186, 274, 325, 372][i], 248)).join("")
  + text("O", 250, 240) + text("X′", 22, 224) + text("X", 445, 224) + text("Y", 234, 14) + text("Y′", 239, 435));

start("b234", 516, 381, { fs: 24, sw: 2.3 });
{
  const X = (x) => 252 + 51.3 * x, Y = (y) => 274 - 51.5 * y, d = { c: BLUE, w: 2.8, dash: "6 7", cap: "butt" };
  await save(line(36, 274, 480, 274, { arrow: "both", h: 15 }) + line(252, 347, 252, 34, { arrow: "both", h: 15 })
    + xt([-3, -2, -1, 1, 2, 3, 4].map(X), 274, 9) + yt([1, 2, 3, 4].map(Y), 252, 9)
    + line(X(-2), Y(4), 252, Y(4), d) + line(X(-2), Y(4), X(-2), 274, d)
    + line(252, Y(2), X(2), Y(2), d) + line(X(2), Y(2), X(2), 274, d)
    + line(X(-1), Y(1), X(1), Y(1), d) + line(X(-1), Y(1), X(-1), 274, d) + line(X(1), Y(1), X(1), 274, d)
    + line(X(-1), Y(1), 125, Y(1), { arrow: "end", h: 13, w: 2.6 })
    + plot((x) => x * x, -Math.sqrt(4.68), 0, X, Y, B) + line(252, 274, 400, Y((400 - 252) / 51.3), B)
    + text("(−2,4)", 103, 71) + text("(2,2)", 323, 147) + text("(1,1)", 283, 201) + text("(−1,1)", 81, 222)
    + text("O", 269, 292) + text("X′", 22, 273) + text("X", 497, 273) + text("Y", 252, 18) + text("Y′", 256, 364));
}

start("b235", 703, 543, { fs: 26, sw: 2.6 });
{
  const X = (n) => 362.7 + 51.3 * n, Y = (k) => 271.4 - 50.9 * k;
  let s = line(55, 271.4, 671, 271.4, { arrow: "both", h: 16 }) + line(362.7, 502, 362.7, 41, { arrow: "both", h: 16 })
    + xt([-4, -3, -2, -1, 2, 3, 4, 5].map(X), 271.4, 9) + yt([3, 2, 1, -2, -3].map(Y), 362.7, 9);
  for (let n = -3; n <= 3; n++) s += line(X(n), Y(n), X(n + 1) - 8, Y(n), { c: BLUE, w: 4.5 }) + full(X(n), Y(n), 8.5) + circ(X(n + 1), Y(n), 7.2, { c: BLUE, w: 3.6, fill: n === -1 ? "white" : "white" });
  s += text("(0, 3)", 307, Y(3) + 2) + text("(0, 2)", 307, Y(2) + 2) + text("(0, 1)", 309, Y(1))
    + text("(0, −1)", 422, Y(-1) + 1) + text("(0, −2)", 422, Y(-2)) + text("(0, −3)", 422, Y(-3) + 3)
    + text("(−3, 0)", 209, 243) + text("(1,0)", 404, 245) + text("(2,0)", 468, 245) + text("(4,0)", 565, 243)
    + text("(−4,0)", 143, 302) + text("(−2,0)", 233, 302) + text("(−1,0)", 318, 296) + text("(3,0)", 513, 302) + text("(5,0)", 621, 302)
    + text("O", 380, 293) + text("X′", 37, 270) + text("X", 687, 272) + text("Y", 364, 20) + text("Y′", 367, 524);
  await save(s);
}

start("b251", 442, 287, { fs: 23, sw: 2.6 });
{
  const r = 85.4, h = Math.sqrt(r * r - 47.5 * 47.5), t = 149.6 - h, b = 149.6 + h, a = { h: 14 };
  const ar = (x1, y1, x2, y2) => line(x1, y1, x2, y2, { arrow: "end", h: 14, w: 3 });
  await save(poly([[13, 22.5], [439, 22.5], [439, 277.5], [13, 277.5]], { w: 3 })
    + circ(178.5, 149.6, r, { fill: F.sky, edge: false }) + circ(273.5, 149.6, r, { fill: F.sky, edge: false })
    + path(`M226 ${t.toFixed(2)}A${r} ${r} 0 0 1 226 ${b.toFixed(2)}A${r} ${r} 0 0 1 226 ${t.toFixed(2)}Z`, { fill: "white" })
    + circ(178.5, 149.6, r, { w: 3 }) + circ(273.5, 149.6, r, { w: 3 })
    + ar(83, 78, 104, 96) + ar(365, 78, 344, 96) + ar(133.7, 181, 98, 217) + ar(224.5, 193, 224.5, 242) + ar(324, 193, 360, 229)
    + text("E", 72, 61) + text("F", 378, 76) + text("S", 415, 44) + text("(E′∩F′)", 279, 45)
    + text("(E∩F′)", 80, 243) + text("(E∩F)", 224, 258) + text("(E′∩F)", 375, 249));
}

start("b252", 398, 403, { fs: 24, sw: 2.6 });
{
  const O = [342, 94.7], P = [229.5, 374.5], ang = (Math.atan2(P[1] - O[1], O[0] - P[0]) * 180) / Math.PI;
  const tip = [230.6, 371.8], tk = (t) => { const x = O[0] + (P[0] - O[0]) * t, y = O[1] + (P[1] - O[1]) * t, d = Math.hypot(P[0] - O[0], P[1] - O[1]), nx = (P[1] - O[1]) / d, ny = -(P[0] - O[0]) / d; return line(x - nx * 14, y - ny * 14, x + nx * 14, y + ny * 14, { w: 3 }); };
  await save(line(342, 378, 342, 24, { arrow: "both", h: 15 }) + line(398, 94.7, 133, 94.7, { arrow: "end", h: 15 })
    + line(...O, ...tip, { arrow: "end", h: 15, c: BLUE, w: 3.4 }) + dot(229.3, 375, { r: 4.5 }) + tk(0.5) + tk(0.745)
    + arc(O[0], O[1], 74, 180 + ang, 270, { arrow: "start", h: 12 })
    + line(19, 196, 92, 196, { w: 3 }) + line(19, 188, 19, 204, { w: 3 }) + line(92, 188, 92, 204, { w: 3 })
    + text("Scale", 55, 167) + text("10 km", 54, 227) + text("30°", 319, 210) + text("40 km", 250, 256, { r: -ang })
    + text("N", 341, 12) + text("S", 342, 391) + text("W", 117, 96) + text("O", 361, 79) + text("P", 214, 387));
}

start("b253", 340, 303, { fs: 24, sw: 2.4 });
{
  const m = 3.07, A0 = [76.7, 190], J = [273.3, 124.7], up = (p, y) => [p[0] - (p[1] - y) / m, y], a = up(A0, 65), c = up(J, 2), d = up(J, 297), bl = { c: BLUE, w: 3.2, arrow: "end", h: 15 };
  const tk = (x, y, vx, vy) => { const k = 13 / Math.hypot(vx, vy); return line(x + vy * k, y - vx * k, x - vy * k, y + vx * k, { w: 2.6 }); };
  const on = (p, y) => tk(...up(p, y), 1, m);
  const onb = (x) => tk(x, J[1] + ((J[0] - x) / m), m, -1);
  const v = (s, x, y) => text(`*${s}*`, x, y, { over: "arrow", r: -18, s: 28 });
  await save(line(...A0, ...a, bl) + line(...J, ...c, bl) + line(...J, ...d, bl) + line(...J, ...A0, { ...bl, h: 16 })
    + dot(...A0, { r: 4.5 }) + dot(...J, { r: 4.5 })
    + on(A0, 129.5) + on(J, 65) + on(J, 181) + on(J, 243) + onb(215) + onb(146)
    + v("a", 34, 144) + v("b", 179, 197) + v("c", 286, 64) + v("d", 323, 199)
    + text("Fig 10.5", 124, 286, { s: 20 }));
}

start("b254", 469, 633, { fs: 34, sw: 2.6 });
{
  const a = { c: BLUE, w: 3.4, arrow: "end", h: 18 }, v = (s, x, y) => text(`*${s}*`, x, y, { over: "arrow", s: 40 });
  await save(line(47, 113, 415, 113, a) + line(415, 113, 415, 478, a) + line(415, 478, 47, 478, a) + line(47, 113, 47, 478, a)
    + v("a", 227, 94) + v("b", 441, 299) + v("c", 227, 519) + v("d", 20, 299)
    + text("Fig 10.6", 231, 570, { s: 30 }));
}

start("b255", 378, 244, { fs: 26, sw: 2.4 });
{
  const A = [23.7, 156.7], Bp = [254.7, 160], C = [338, 22];
  const at = (p, q, x, y) => line(...p, ...q, { c: BLUE, w: 3.4 }) + head(...p, x, y, { c: BLUE, h: 17 });
  const along = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
  await save(at(A, Bp, ...along(A, Bp, 0.985)) + at(A, C, ...along(A, C, 0.94)) + at(Bp, C, ...along(Bp, C, 0.87))
    + text("A", 12, 162) + text("B", 273, 162) + text("C", 361, 20) + text("Fig 10.18", 189, 219, { s: 22 }));
}

start("b256", 714, 461, { fs: 26, sw: 2.6 });
{
  const O = [257, 224], r = 137.6, P = on(...O, r, 41.1), d = { c: BLUE, w: 2.8, dash: "7 6", cap: "butt" };
  const ang = -41.1, Q = on(...O, 113, 41.1), hat = (x, y) => poly([[x - 5, y - 9], [x, y - 15], [x + 5, y - 9]], { open: true, w: 2.4 });
  await save(circ(...O, r, { c: BLUE, w: 3 }) + line(70, 224, 441, 224, { arrow: "both", h: 16 }) + line(257, 415, 257, 32, { arrow: "both", h: 16 })
    + line(...O, ...P, { c: BLUE, w: 3 }) + head(...O, ...Q, { c: BLUE, h: 14 })
    + line(P[0], 224, P[0], P[1], d) + head(P[0], 224, P[0], 178, { c: BLUE, h: 14 })
    + arc(...O, 40, 0, 47, { c: BLUE, w: 2.8, arrow: "end", h: 11 })
    + text("|", 272, 188, { r: ang }) + text("*r*", 287, 175, { r: ang, over: "arrow" }) + text("|=1", 315, 151, { r: ang })
    + text("θ", 313, 209) + text("*x*", 314, 239) + text("*y*", 378, 194) + text("O", 240, 240) + text("P′", 364, 240)
    + text("P(cosθ, sinθ)", 365, 121, { a: "start" })
    + text("OP′", 500, 171, { a: "start", over: "arrow" }) + text("= cosθ", 560, 171, { a: "start" }) + text("ı", 647, 171, { i: true }) + hat(649, 171)
    + text("P′P", 500, 220, { a: "start", over: "arrow" }) + text("= sinθ", 556, 220, { a: "start" }) + text("ȷ", 639, 220, { i: true }) + hat(641, 220)
    + text("X′", 55, 223) + text("X", 456, 224) + text("Y", 257, 17) + text("Y′", 260, 431));
}
