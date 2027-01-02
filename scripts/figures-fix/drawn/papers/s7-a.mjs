import { big, start, line, poly, path, rect, circ, dot, text, lines, arc, head, curve, plot, F, INK, BLUE, RED, GREY, on, dim } from "./s7-lib.mjs";

// 2161 convex refracting surface
await big("b2161", 618, 389, 40, 25, 2.105, 44, 3.6, () => {
  const C = [962, 516], R = 481, ay = 516, Mx = C[0] - R;
  const xs = (y) => C[0] - Math.sqrt(R * R - (y - ay) ** 2);
  const N = [xs(285), 285], O = [106, ay], I = [1282, ay], u = [(N[0] - C[0]) / R, (N[1] - C[1]) / R];
  const top = [xs(174), 174], bot = [xs(826), 826];
  let s = path(`M${top[0]} ${top[1]}A${R} ${R} 0 0 0 ${bot[0]} ${bot[1]}L1330 826L1330 174Z`, { fill: "#e0f2fe", w: 0.1, c: "#e0f2fe" });
  s += path(`M${top[0]} ${top[1]}A${R} ${R} 0 0 0 ${bot[0]} ${bot[1]}`, { w: 5 });
  s += line(44, ay, 1338, ay) + head(300, ay, 420, ay) + head(1000, ay, 1165, ay);
  s += line(N[0] + u[0] * 330, N[1] + u[1] * 330, C[0], C[1], { dash: "6 11" });
  s += line(N[0], ay, N[0], N[1], { dash: "7 11", arrow: "end" });
  s += line(...O, ...N, { c: BLUE, w: 5.5, arrow: "mid", h: 24 }) + line(...N, ...I, { c: BLUE, w: 5.5, arrow: "mid", h: 24 });
  const ang = (p) => Math.atan2(N[1] - p[1], p[0] - N[0]) * 180 / Math.PI;
  const out = ang([N[0] + u[0], N[1] + u[1]]), inn = ang(C), a1 = ang(O), a2 = ang(I);
  s += arc(N[0], N[1], 95, out, a1 + 360 * (a1 < 0), { w: 2.4 }) + arc(N[0], N[1], 210, inn, a2, { w: 2.4 });
  s += text("*i*", ...on(N[0], N[1], 130, (out + a1 + 360 * (a1 < 0)) / 2)) + text("*r*", ...on(N[0], N[1], 248, (inn + a2) / 2));
  for (const p of [O, C, I]) s += dot(...p, { r: 10 });
  s += text("O", 100, 472) + text("N", N[0] - 16, 222) + text("C", 978, 482) + text("I", 1288, 480) + text("M", Mx - 36, 547);
  s += text("*n*_1", 217, 272) + text("*n*_2", 1018, 292);
  s += line(108, 545, 108, 732) + line(Mx, 592, Mx, 732) + line(964, 538, 964, 600) + line(1282, 555, 1282, 732);
  s += dim(Mx, 562, 960, 562, "*R*");
  s += dim(111, 694, Mx - 2, 694, "*u*") + dim(Mx + 2, 694, 1278, 694, "*v*");
  return s;
});

// 2162 / 2169 band diagrams
const E = (x, y) => circ(x, y, 7.5, { fill: "#111827", edge: false });
const H = (x, y) => circ(x, y, 7.5, { fill: "white", w: 1.5 });
const band = (x, y, w, h, ys, fill) => rect(x, y, w, h, { fill, edge: false }) + ys.map((v) => line(x, v, x + w, v, { w: 1.8 })).join("");
const LIGHT = "#bfdbfe", MID = "#7dd3fc";
const nType = () => {
  let s = band(178, 47, 324, 67, [61, 75, 89, 102, 114], LIGHT) + band(178, 316, 330, 120, [317, 340, 361, 383, 408], MID);
  for (const p of [[373, 48], [308, 62], [281, 76], [341, 75], [321, 89], [357, 89], [245, 100], [281, 101], [323, 113], [375, 112]]) s += E(...p);
  for (const p of [[383, 316], [430, 317], [306, 340], [383, 361], [430, 361], [258, 380], [305, 381], [235, 407], [282, 408], [356, 435], [404, 436]]) s += E(...p);
  s += H(250, 340);
  s += text("*E*_C", 155, 105) + line(192, 144, 500, 144, { dash: "9 7", w: 1.6 }) + text("*E*_D", 527, 143);
  s += text("{", 184, 131, { s: 34 }) + path("M152 166C140 148 150 131 170 131", { w: 1.6 }) + head(150, 131, 178, 131, { h: 11 }) + text("≈0.01eV", 218, 171);
  s += dim(456, 115, 456, 315, "*E*_g", { r: 0 });
  s += line(89, 370, 89, 117, { arrow: "end" }) + text("Electron energy", 63, 218, { r: -90 }) + text("*E*_V", 157, 311);
  s += text("(a) *T* > 0K", 345, 470) + text("n-type", 345, 503);
  return s;
};
const pType = () => {
  let s = band(823, 47, 324, 68, [62, 76, 90, 102, 115], LIGHT) + band(823, 317, 330, 139, [318, 340, 362, 384, 408, 431].slice(0, 5), MID);
  s += E(966, 90) + E(1039, 319) + E(1087, 320) + E(894, 431) + E(930, 431) + E(1027, 456) + E(1075, 456);
  s += line(823, 431, 1153, 431, { w: 1.8 });
  for (const p of [[945, 340], [984, 340], [896, 361], [933, 361], [991, 383], [1031, 383], [893, 405], [930, 406]]) s += H(...p);
  s += text("*E*_C", 795, 103) + line(825, 301, 1165, 301, { dash: "9 7", w: 1.6 }) + text("*E*_A", 1176, 279);
  s += text("}", 1171, 310, { s: 30 }) + path("M1201 326C1203 310 1195 305 1180 305", { w: 1.6 }) + head(1200, 305, 1176, 305, { h: 11 });
  s += text("≈0.01 - 0.05 eV", 1165, 340, { a: "start" });
  s += dim(943, 116, 943, 316, "*E*_g") + text("*E*_V", 793, 323) + text("(b) *T* > 0K, p-type", 1007, 506);
  return s;
};
await big("b2162", 1327, 532, 44, 24, 1.0, 26, 1.8, () => nType() + pType());
// 2169: the p-type diagram alone, its big picture is 2.155 times the ruler
{
  const S = (x) => x; // positions measured on the 2162 (b) layout, mapped onto 2169
  const P = start("b2169", 604, 532);
  P.fs = 26; P.sw = 1.8;
  const { save } = await import("./s7-lib.mjs");
  // 2162 px -> 2169 ruler: C-band left edge 823 -> 58, top 47 -> 23
  await save(`<g transform="translate(${58 - 823} ${23 - 47})">${pType()}</g>`);
}

// 2164 band diagrams of metals, insulator, semiconductor
await big("b2164", 1387, 755, 40, 25, 1.0, 24, 1.7, () => {
  const b = (x, y, w, h, f = "#7dd3fc") => rect(x, y, w, h, { fill: f, edge: false });
  const l = (x1, x2, y) => line(x1, y, x2, y, { w: 1.8 });
  const ax = (x, y1, y2, ty) => line(x, y1, x, y2, { arrow: "end", h: 16 }) + text("Electron energies", x - 44, ty, { r: -90 });
  let s = ax(111, 276, 55, 165) + l(168, 498, 55) + b(168, 92, 330, 51) + l(168, 498, 143) + l(168, 498, 188) + b(168, 212, 330, 64) + l(168, 498, 277);
  s += text("*E*_C", 143, 140) + text("*E*_V", 143, 190) + lines(["Conduction", "band"], 595, 117, { gap: 31 }) + lines(["Valence", "band"], 568, 253, { gap: 31 }) + text("(i)", 390, 317);
  s += ax(895, 276, 55, 165) + b(967, 123, 330, 40) + b(967, 163, 330, 64, "#a5ddfb") + b(967, 227, 330, 50);
  s += [123, 188, 227, 277].map((y) => l(967, 1299, y)).join("");
  s += lines(["Overlapping", "conduction band"], 1090, 63, { a: "start", gap: 31 }) + line(1082, 47, 1030, 117, { arrow: "end", h: 14 });
  s += text("(*E*_g ≈ 0)", 1372, 127) + text("*E*_V", 944, 188) + text("*E*_C", 944, 226) + lines(["Valence", "band"], 1369, 253, { gap: 31 }) + text("(ii)", 1122, 317) + text("(a) Conductor", 753, 337);
  s += ax(111, 717, 423, 567) + b(197, 424, 322, 22, "#bfdbfe") + l(197, 519, 447) + b(187, 627, 330, 87) + l(187, 517, 626) + l(187, 517, 715);
  s += text("*E*_C", 169, 440) + text("*E*_V", 164, 621) + lines(["Empty", "conduction", "band"], 604, 430, { gap: 31 }) + line(555, 397, 526, 421, { arrow: "end", h: 14 });
  s += dim(407, 449, 407, 624, "") + text("*E*_g > 3 eV", 418, 524, { a: "start" });
  s += lines(["Valence", "band"], 597, 670, { gap: 31 }) + text("(b) Insulator", 352, 752);
  s += ax(937, 718, 473, 592) + b(992, 477, 323, 40, "#bfdbfe") + l(992, 1315, 519) + b(986, 630, 330, 87) + l(986, 1316, 629) + l(986, 1316, 718);
  s += text("*E*_C", 1342, 525) + text("*E*_V", 1344, 635) + line(1084, 558, 1084, 522, { arrow: "end", h: 13 }) + line(1084, 596, 1084, 627, { arrow: "end", h: 13 }) + text("*E*_g < 3 eV", 1096, 577) + text("(c) Semiconductor", 1151, 752);
  return s;
});
