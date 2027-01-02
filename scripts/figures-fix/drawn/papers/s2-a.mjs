import { start, save, line, poly, path, dot, text, arc, on, foot, g, F, BLUE, INK, GREY } from "./kit.mjs";
import { mirror, ah, atX, ray, dash, ang, L } from "./s2-lib.mjs";
const T = (a, b, c, o) => ah(a, b, atX(a, b, c), o);
{ // 2024
  start("b2024", 434, 233, { fs: 21, sw: 1.8 });
  const Fp = [318, 123], c = [201.5, 123], R = 186.4;
  const hit = (y) => [201.5 + Math.sqrt(R * R - (y - 123) ** 2), y];
  let s = mirror(c, R, ang(c, [369, 196]), ang(c, [369, 41]), 13, 2.2);
  s += dash([125, 123], [172, 123]) + line(172, 123, hit(123)[0], 123);
  const ys = [53, 89, 157, 186], ends = [[274, 177], [260, 153], [285, 106], [299, 101]];
  for (let i = 0; i < 4; i++) {
    const h = hit(ys[i]);
    s += dash([123, ys[i]], [172, ys[i]], { c: BLUE }) + ray([172, ys[i]], h);
    const dx = Fp[0] - h[0], dy = Fp[1] - h[1];
    const ex = ends[i][0], e = atX(h, Fp, ex);
    s += ray(h, e) + ah(h, e, e, { h: 11 });
    if (i < 2) { const x = i === 0 ? 331 : 352; s += ah(h, e, atX(h, Fp, x), { h: 11 }); }
    const ix = [247, 247, 346, 311][i];
    s += ah([172, ys[i]], h, [ix, ys[i]], { h: 11 });
  }
  s += dash([229, 123], hit(53), { dash: "4 5" });
  const q = hit(53);
  s += arc(q[0], q[1], 31, 180, 206, { w: 1.4 }) + arc(q[0], q[1], 26, 206, 231, { w: 1.4 });
  s += L("i", 333, 61) + L("r", 344, 79);
  s += line(110, 185, 110, 50, { arrow: "end", c: BLUE, w: 3, h: 12 });
  s += dot(229, 123, { c: BLUE, r: 3.4 }) + dot(...Fp, { c: BLUE, r: 3.4 }) + dot(hit(123)[0], 123, { c: BLUE, r: 3.4 });
  s += L("A", 110, 32) + L("B", 111, 201) + L("At", 48, 147) + L("infinity", 48, 171) + L("M", 373, 22) + L("N", 374, 215) + L("D", 411, 65) + L("P", 417, 117) + L("C", 230, 141) + L("F", 317, 146);
  await save(s);
}
const convexFar = () => {
  const c = [582, 141], R = 212;
  const hit = (y) => [582 - Math.sqrt(R * R - (y - 141) ** 2), y];
  const Fp = [514, 140];
  let s = dash(hit(97), Fp, { dash: "5 5" }) + dash(hit(182), Fp, { dash: "5 5" });
  s += mirror(c, R, ang(c, [395, 44]), ang(c, [395, 244]) + 360, -13, 2.2);
  s += line(383, 140, 662, 140);
  for (const y of [97, 140, 182]) {
    const h = y === 140 ? [370, 140] : hit(y);
    s += dash([56, y], [170, y], { c: BLUE, dash: "4 5" }) + ray([170, y], h) + ah([170, y], h, [201, y]);
  }
  s += ah([370, 140], [170, 140], [283, 140]);
  const t = atX(hit(97), Fp, 194), b = atX(hit(182), Fp, 150);
  s += ray(hit(97), t) + ah(hit(97), t, atX(hit(97), Fp, 310)) + ray(hit(182), b) + ah(hit(182), b, atX(hit(182), Fp, 292));
  s += line(25, 191, 25, 58, { arrow: "end", c: BLUE, w: 3.2, h: 13 });
  s += dot(370, 140, { r: 4 }) + dot(514, 140, { r: 4 }) + dot(650, 140, { r: 4 });
  s += L("A", 25, 40) + L("B", 26, 204) + L("At", 12, 230, { a: "start" }) + L("infinity", 12, 258, { a: "start" }) + L("M", 400, 30) + L("N", 400, 260) + L("P", 356, 153) + L("F", 523, 158) + L("C", 651, 159);
  return s;
};
{ // 2025
  start("b2025", 673, 289, { fs: 23, sw: 1.9 });
  await save(convexFar());
}
{ // 2026
  start("b2026", 591, 304, { fs: 23, sw: 1.9 });
  let s = path("M391 35H474Q449 92 449 149Q449 208 474 265H391Q417 208 417 149Q417 92 391 35Z", { fill: F.grey });
  const O = [431, 149], F1 = [229, 149];
  const up = [431, 70], lo = [431, 228];
  s += ray([0, 149], [581, 149]);
  const ue = atX(F1, up, 578), le = atX(F1, lo, 580);
  s += ray([0, 70], up) + ray(up, ue) + ray([0, 228], lo) + ray(lo, le);
  s += dash(up, atX(F1, up, 192), { dash: "9 6" }) + dash(lo, atX(F1, lo, 196), { dash: "9 6" });
  s += ah([0, 70], up, [188, 70]) + ah([0, 228], lo, [188, 228]) + ah([0, 149], [9, 149], [180, 149]) + ah([0, 149], [9, 149], [553, 149]);
  s += ah(up, ue, atX(up, ue, 526)) + ah(lo, le, atX(lo, le, 538));
  s += dot(26, 149, { r: 4.5, c: BLUE }) + dot(229, 149, { r: 4.5, c: BLUE }) + dot(431, 149, { r: 4.5, c: BLUE });
  s += L("2F_1", 45, 173) + L("F_1", 229, 173) + L("O", 432, 173) + L("M", 432, 18) + L("N", 432, 286);
  await save(s);
}
const lens = (x, y1, y2, hw) => { const m = (y1 + y2) / 2; return path(`M${x} ${y1}C${x + hw * 0.85} ${y1 + (m - y1) * 0.45} ${x + hw} ${m - (m - y1) * 0.35} ${x + hw} ${m}C${x + hw} ${m + (m - y1) * 0.35} ${x + hw * 0.85} ${y2 - (m - y1) * 0.45} ${x} ${y2}C${x - hw * 0.85} ${y2 - (m - y1) * 0.45} ${x - hw} ${m + (m - y1) * 0.35} ${x - hw} ${m}C${x - hw} ${m - (m - y1) * 0.35} ${x - hw * 0.85} ${y1 + (m - y1) * 0.45} ${x} ${y1}Z`, { fill: F.grey, w: 2.4 }); };
const lensBeyond = () => {
  let s = lens(228, 35, 256, 18) + line(6, 145, 528, 145, { w: 2.6 });
  const A = [82, 52], O = [228, 145], Ai = [511, 145 + (283 * 93) / 146], M1 = [228, 52], F2 = atX(M1, Ai, 0);
  const f2x = 228 + ((145 - 52) * (Ai[0] - 228)) / (Ai[1] - 52);
  s += line(82, 145, 82, 55, { arrow: "end", c: BLUE, h: 12 });
  s += ray(A, M1) + ray(M1, Ai) + ray(A, Ai);
  s += ah(A, M1, [135, 52], { h: 12 }) + ah(A, O, atX(A, O, 139), { h: 12 }) + ah(M1, Ai, atX(M1, Ai, 356), { h: 12 }) + ah(A, O, atX(A, O, 328), { h: 12 });
  s += line(511, 145, 511, Ai[1] - 3, { arrow: "end", c: BLUE, h: 12 });
  for (const x of [31, 129, 228, f2x, 432]) s += dot(x, 145, { r: 4.5, c: BLUE });
  s += L("A", 81, 38) + L("M", 228, 20) + L("N", 229, 273) + L("o", 229, 126) + L("C_1", 29, 123) + L("2F_1", 27, 167) + L("F_1", 129, 167) + L("F_2", f2x + 5, 123) + L("2F_2", 432, 123) + L("C_2", 431, 169) + L("B'", 512, 123) + L("A'", 512, Ai[1] + 20);
  return s;
};
{ // 2027
  start("b2027", 533, 711, { fs: 22, sw: 1.9 });
  let s = lensBeyond();
  s += line(53, 372, 481, 372, { c: "#b6bbc2" });
  s += lens(282, 456, 678, 18) + line(21, 565, 512, 565, { w: 2.6 });
  const a = [212, 523], o = [283, 565], m = [283, 523], f2 = [383, 565], Ap = atX(m, f2, 41);
  s += line(212, 565, 212, 527, { arrow: "end", c: BLUE, h: 11 });
  s += ray(a, m) + ray(m, atX(m, f2, 485)) + ray(a, atX(a, o, 456));
  s += dash(m, Ap) + dash(a, Ap);
  s += ah(a, m, [250, 523], { h: 12 }) + ah(m, f2, atX(m, f2, 357), { h: 12 }) + ah(a, o, atX(a, o, 248), { h: 12 }) + ah(a, o, atX(a, o, 342), { h: 12 });
  s += line(41, 565, 41, Ap[1] + 2, { arrow: "end", c: BLUE, dash: "9 8", h: 12 });
  for (const x of [85, 184, 283, 383, 486]) s += dot(x, 565, { r: 4.5, c: BLUE });
  s += L("A'", 69, 408) + L("B'", 40, 598) + L("2F_1", 88, 592) + L("C_1", 88, 625) + L("F_1", 184, 595) + L("A", 196, 537) + L("B", 218, 590) + L("o", 292, 546) + L("M", 282, 442) + L("N", 282, 693) + L("F_2", 386, 540) + L("2F_2", 489, 540) + L("C_2", 494, 590);
  await save(s);
}
{ // 2028
  start("b2028", 493, 322, { fs: 22, sw: 1.8 });
  let s = lens(262, 67, 287, 18) + line(0, 176, 492, 176, { w: 2.6 });
  const a = [192, 134], o = [262, 176], m = [262, 134], f2 = [362, 176], Ap = atX(m, f2, 22);
  s += line(192, 176, 192, 137, { arrow: "end", c: BLUE, h: 11 });
  s += ray(a, m) + ray(m, atX(m, f2, 466)) + ray(a, atX(a, o, 435));
  s += dash(m, Ap) + dash(a, Ap);
  s += ah(a, m, [234, 134], { h: 12 }) + ah(m, f2, atX(m, f2, 343), { h: 12 }) + ah(a, o, atX(a, o, 232), { h: 12 }) + ah(a, o, atX(a, o, 338), { h: 12 });
  s += line(22, 176, 22, Ap[1] + 2, { arrow: "end", c: BLUE, dash: "7 8", h: 12 });
  for (const x of [66, 164, 262, 362, 466]) s += dot(x, 176, { r: 4.5, c: BLUE });
  s += L("A'", 48, 19) + L("B'", 22, 204) + L("2F_1", 69, 203) + L("C_1", 68, 234) + L("F_1", 164, 204) + L("A", 176, 147) + L("B", 198, 199) + L("o", 271, 160) + L("M", 262, 52) + L("N", 262, 305) + L("F_2", 365, 157) + L("2F_2", 466, 157) + L("C_2", 472, 199);
  await save(s);
}
{ // 2029
  start("b2029", 726, 671, { fs: 23, sw: 1.9 });
  let s = poly([[134, 191], [645, 191], [645, 530], [134, 530]], { fill: F.grey });
  const k = 0.545, O = [245, 191], O1 = [379, 530];
  const inc = (y) => [245 + k * (y - 191), y], em = (y) => [379 + k * (y - 530), y];
  const Lp = foot(O1, O, inc(600));
  s += dash([245, 118], [245, 286], { w: 1.5 }) + dash([379, 463], [379, 617], { w: 1.5 });
  s += ray(inc(12), O, { w: 3.4 }) + ray(O, O1, { w: 3.4 }) + ray(O1, em(667), { w: 3.4 });
  s += dash(O, inc(631), { c: BLUE, dash: "16 10", w: 3 });
  s += dash(O1, Lp, { dash: "8 5", w: 1.5 });
  s += ah(inc(12), O, inc(158), { h: 15 }) + ah(O, O1, [318.9, 378], { h: 15 }) + ah(O1, em(667), em(643), { h: 15 });
  s += arc(O[0], O[1], 47, 90, 118.6, { w: 1.5 }) + arc(O[0], O[1], 62, 270, 291.5, { w: 1.5 }) + arc(O1[0], O1[1], 56, 90, 111.5, { w: 1.5 }) + arc(O1[0], O1[1], 48, 270, 298.6, { w: 1.5 });
  for (const p of [inc(33), inc(133), O, em(555), em(627)]) s += dot(...p, { r: 5, c: BLUE });
  s += line(76, 344, 133, 344, { arrow: "end", w: 3, h: 14 }) + L("Glass", 39, 343) + L("slab", 31, 371);
  s += L("E", 132, 33) + L("F", 189, 140) + L("*i*_1", 229, 127) + L("N", 260, 127) + L("A", 119, 197) + L("O", 228, 207) + L("Air", 592, 168) + L("Glass", 592, 216) + L("B", 660, 197) + L("N′", 228, 265) + L("*r*_1", 262, 271);
  s += L("*i*_2", 365, 459) + L("M", 397, 507) + L("L", 435, 500) + L("C", 116, 530) + L("D", 660, 533) + L("Air", 701, 533) + L("O′", 358, 545) + L("G", 409, 551) + L("*r*_2", 397, 598) + L("M′", 356, 603) + L("H", 448, 612) + L("P", 502, 636);
  await save(s);
}
{ // 2030
  start("b2030", 386, 240, { fs: 21, sw: 1.7 });
  const c = [144, 124], R = 195, hit = (y) => [144 + Math.sqrt(R * R - (y - 124) ** 2), y];
  let s = mirror(c, R, ang(c, [320, 207]), ang(c, [320, 40]), 14, 2.4);
  s += line(43, 124, 339, 124);
  const A = [214, 89], C = [89, 124], Fp = [214, 124], E = atX(C, A, 326), D = hit(89);
  s += ray(E, atX(C, A, 52)) + dash(atX(C, A, 52), atX(C, A, 14), { dash: "4 5" });
  s += ray(A, D) + ray(D, atX(D, Fp, 56)) + dash(atX(D, Fp, 56), atX(D, Fp, 16), { dash: "4 5" });
  s += line(214, 124, 214, 92, { arrow: "end", c: BLUE, w: 3, h: 11 });
  s += ah(A, E, atX(C, A, 262), { h: 12 }) + ah(E, C, atX(C, A, 286), { h: 12 }) + ah(E, C, atX(C, A, 60), { h: 12 }) + ah(A, D, [276, 89], { h: 12 }) + ah(D, Fp, atX(D, Fp, 251), { h: 12 }) + ah(D, Fp, atX(D, Fp, 100), { h: 12 });
  for (const p of [C, Fp, [339, 124]]) s += dot(...p, { r: 3.8 });
  s += L("M", 343, 22) + L("E", 354, 51) + L("D", 365, 82) + L("P", 368, 125) + L("N", 346, 224) + L("C", 91, 106) + L("F", 217, 140) + L("B", 199, 107) + L("A", 215, 72) + L("At", 40, 185, { a: "start" }) + L("infinity", 40, 210, { a: "start" });
  await save(s);
}
const conc = (y1, y2, x1, x2, w1, w2) => { const m = (y1 + y2) / 2; return path(`M${x1} ${y1}H${x2}Q${w2} ${y1 + 45} ${w2} ${m}Q${w2} ${y2 - 45} ${x2} ${y2}H${x1}Q${w1} ${y2 - 45} ${w1} ${m}Q${w1} ${y1 + 45} ${x1} ${y1}Z`, { fill: F.grey, w: 2.6 }); };
const concParallel = () => {
  let s = conc(91, 268, 149, 205, 166, 187) + line(0, 180, 378, 180);
  const B = [177, 110], F1 = [42, 180];
  s += ray([0, 110], B, { c: INK }) + ray(B, atX(F1, B, 366), { c: INK }) + dash(B, atX(F1, B, 8), { dash: "4 9" });
  s += ah([0, 110], B, [76, 110], { c: INK }) + ah(F1, B, atX(F1, B, 270), { c: INK });
  for (const x of [42, 177, 312]) s += dot(x, 180, { r: 4.5 });
  s += L("O", 177, 167) + L("F_1", 45, 201) + L("F_2", 315, 201);
  return s;
};
{ // 2031
  start("b2031", 378, 588, { fs: 22, sw: 1.8 });
  let s = concParallel();
  s += line(37, 300, 342, 300, { c: "#b6bbc2" });
  s += conc(402, 580, 182, 237, 199, 220) + line(6, 491, 371, 491, { w: 2.6 });
  const S = [16, 329], F2 = [351, 491], B2 = atX(S, F2, 209);
  s += ray(S, B2, { c: INK, w: 2.8 }) + ray(B2, [371, B2[1]], { c: INK, w: 2.8 }) + dash(B2, F2, { dash: "4 9" });
  s += ah(S, B2, atX(S, F2, 103), { c: INK }) + ah(B2, [371, B2[1]], [327, B2[1]], { c: INK });
  for (const x of [67, 209, 351]) s += dot(x, 491, { r: 4.5 });
  s += L("O", 209, 476) + L("F_1", 70, 513) + L("F_2", 353, 513);
  await save(s);
}
{ // 2032
  start("b2032", 350, 720, { fs: 20, sw: 1.8 });
  let s = "";
  const part = (cy, y) => {
    const c = [331, cy], R = 172, h = [331 - Math.sqrt(R * R - (cy - y) ** 2), y], Fp = [245, cy], C = [331, cy];
    s += mirror(c, R, ang(c, [204, cy - 116]), ang(c, [202, cy + 116]) + 360, -13, 2.6);
    s += ray([2, cy], [350, cy]) + dash(h, Fp, { c: BLUE }) + dash(C, atX(C, h, 12), { c: BLUE });
    return { h, Fp, C };
  };
  let p = part(213, 134);
  s += ray([0, 134], p.h, { w: 2.8 }) + ray(p.h, atX(p.Fp, p.h, 74)) + ah([0, 134], p.h, [106, 134]) + ah(p.h, atX(p.Fp, p.h, 74), atX(p.Fp, p.h, 102));
  s += arc(p.h[0], p.h[1], 39, 152.7, 180, { w: 1.4 }) + arc(p.h[0], p.h[1], 30, 131, 152.7, { w: 1.4 }) + L("i", 129, 126) + L("r", 142, 108);
  for (const x of [159, 245, 331]) s += dot(x, 213, { r: 4 });
  s += L("P", 150, 233) + L("F", 244, 233) + L("C", 332, 233);
  s += line(35, 360, 315, 360, { c: "#b6bbc2" });
  p = part(587, 508);
  const top = atX(p.Fp, p.h, 74);
  s += ray(top, p.h) + ray([0, 508], p.h, { w: 2.8 }) + ah(top, p.h, atX(p.Fp, p.h, 110)) + ah(p.h, [0, 508], [68, 508]);
  s += arc(p.h[0], p.h[1], 30, 131, 152.7, { w: 1.4 }) + arc(p.h[0], p.h[1], 39, 152.7, 180, { w: 1.4 }) + L("i", 142, 479) + L("r", 129, 498);
  for (const x of [159, 245, 331]) s += dot(x, 587, { r: 4 });
  s += L("P", 150, 607) + L("F", 244, 607) + L("C", 332, 607);
  await save(s);
}
// convex mirror, object at a finite distance (b2034 and the lower half of b2035)
const convexNear = () => {
  const C = [581, 173], R = 240, Fp = [461, 173], P = [341, 173], A = [55, 98];
  const hit = (y) => [581 - Math.sqrt(R * R - (y - 173) ** 2), y];
  const H = hit(98);
  let x = 342; for (let i = 0; i < 20; i++) x = hit(atX(A, C, x)[1])[0];
  const H2 = atX(A, C, x);
  const a1 = ang(C, [366, 62]), a2 = ang(C, [366, 272]) + 360;
  let s = dash(H, atX(H, Fp, 563), { dash: "4 6", w: 1.4 }) + dash(H, C, { dash: "4 6", w: 1.4 }) + dash(H2, C, { dash: "4 6", w: 1.4 }) + dash(H, atX(H, C, 191), { dash: "4 6", w: 1.4 });
  s += mirror(C, R, a1, a2, -13, 2.2);
  s += line(29, 173, 621, 173);
  const top = atX(Fp, H, 225);
  s += ray(A, H, { w: 3 }) + ray(H, top, { w: 3 }) + ray(A, H2, { w: 3 });
  s += ah(A, H, [246, 98], { h: 16 }) + ah(H, top, atX(Fp, H, 278), { h: 16 }) + ah(A, H2, atX(A, C, 214), { h: 16 }) + ah(H2, A, atX(A, C, 282), { h: 16 });
  s += ah([0, 173], [1, 173], [158, 173], { c: INK, h: 16 }) + ah([1, 173], [0, 173], [290, 173], { c: INK, h: 16 });
  s += line(55, 173, 55, 101, { arrow: "end", c: BLUE, w: 3, h: 14 });
  const Ap = atX(Fp, H, 0); const m = (() => { const k1 = (Fp[1] - H[1]) / (Fp[0] - H[0]), k2 = (C[1] - A[1]) / (C[0] - A[0]); const xx = (A[1] - k2 * A[0] - (Fp[1] - k1 * Fp[0])) / (k1 - k2); return atX(A, C, xx); })();
  s += line(m[0], 173, m[0], m[1] + 1, { arrow: "end", c: BLUE, w: 2.6, h: 10, dash: "5 4" });
  const na = ang(H, atX(H, C, 191)), ra = ang(H, top);
  s += arc(H[0], H[1], 43, na, 180, { w: 1.5 }) + arc(H[0], H[1], 35, ra, na, { w: 1.5 });
  s += L("*r*", 309, 76) + L("*i*", 300, 91);
  for (const p of [P, Fp, C]) s += dot(...p, { r: 4.2 });
  s += L("A", 55, 81) + L("B", 56, 193) + L("M", 372, 45) + L("N", 372, 289) + L("P", 328, 192) + L("F", 464, 193) + L("C", 581, 196) + L("A'", m[0] + 7, m[1] - 17) + L("B'", m[0] + 1, 189);
  return s;
};
{ // 2033
  start("b2033", 378, 282, { fs: 22, sw: 1.8 });
  await save(concParallel());
}
{ // 2034
  start("b2034", 621, 305, { fs: 24, sw: 1.9 });
  await save(convexNear());
}
{ // 2035
  start("b2035", 673, 628, { fs: 23, sw: 1.9 });
  await save(convexFar() + line(67, 308, 606, 308, { c: "#b6bbc2" }) + g(convexNear(), { x: 26, y: 325 }));
}
{ // 2038
  start("b2038", 533, 353, { fs: 22, sw: 1.9 });
  await save(lensBeyond());
}
