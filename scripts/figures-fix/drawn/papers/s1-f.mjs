import { start, save, line, arc, path, curve, dot, head, text, F, INK, GREY } from "./kit.mjs";

const RAY = "#2e3192";
const ray = (a, b, o = {}) => line(...a, ...b, { c: RAY, w: 2.6, ...o });
const tip = (x, y, tx, ty, c = RAY) => { const d = Math.hypot(tx - x, ty - y), ux = (tx - x) / d, uy = (ty - y) / d; return head(x - ux * 9, y - uy * 9, x + ux * 9, y + uy * 9, { h: 17, c }); };
const dash = (a, b) => line(...a, ...b, { dash: "5 6", w: 1.8 });
const T = (t, x, y, s = 23) => text(t, x, y, { s });
// mirror: arc of the circle (cx, cy, r) between two heights; side +1 = centre of curvature on the left
const mirror = (cx, cy, r, y0, y1, side, w = 16) => {
  const pt = (y, R) => [cx + side * Math.sqrt(R * R - (y - cy) ** 2), y];
  const a = (R) => [pt(y0, R), pt(y1, R)];
  const R = r + side * (w / 2 + 1), [p, q] = a(R), [u, v] = a(r), sweep = side > 0 ? 1 : 0;
  return path(`M${p}A${R} ${R} 0 0 ${sweep} ${q}`, { c: "#bfc3c9", w, cap: "butt" }) + path(`M${u}A${r} ${r} 0 0 ${sweep} ${v}`, { w: 3 });
};

// 2021 convex lens, object at 2F
start("b2021", 457, 286, { fs: 23, sw: 2.4 });
{
  const A = [33, 51], O = [229, 143], A1 = [425, 235], F2 = [327, 143], M = [229, 51];
  let s = path("M229 33Q266 143 229 255Q192 143 229 33Z", { fill: F.grey, w: 2.6 });
  s += line(1, 143, 442, 143, { w: 2.4 });
  s += ray(A, M) + ray(M, A1) + ray(A, A1) + ray([33, 143], A, { arrow: "end", h: 15 }) + ray([425, 143], A1, { arrow: "end", h: 15 });
  s += tip(127, 51, 200, 51) + tip(117, 90.4, 229, 143) + tip(355, 168.4, 425, 235) + tip(323, 187, 425, 235);
  s += dot(...O, { c: RAY, r: 4.6 }) + dot(...F2, { c: RAY, r: 4.6 });
  s += T("M", 229, 19) + T("N", 229, 272) + T("A", 25, 42) + T("B", 19, 130) + T("2F_1", 27, 161) + T("C_1", 33, 194) + T("F_1", 136, 161) + T("O", 230, 126, 21) + T("F_2", 337, 128) + T("2F_2", 417, 123) + T("C_2", 402, 160) + T("B'", 440, 159) + T("A'", 420, 252);
  await save(s);
}

// 2022 concave mirror, object between F and C
start("b2022", 460, 283, { fs: 23, sw: 2.4 });
{
  const C = [184, 155], A = [246, 124], D = [402.8, 124], E = [381.7, 56.2], A1 = [46, 224.5];
  let s = mirror(184, 155, 221, 42, 246, 1);
  s += line(21, 155, 405, 155, { w: 2.4 });
  s += ray([20, 237.5], E) + ray(A, D) + ray(D, [11, 236.5]);
  s += ray([246, 155], A, { arrow: "end", w: 4.5, h: 17 }) + line(46, 159, ...A1, { arrow: "end", w: 4.5, h: 17 });
  s += tip(306, 94, ...E) + tip(346, 74, ...C) + tip(320, 124, ...D) + tip(362, 135.4, 292, 155) + tip(208, 178.4, 46, 224) + tip(138, 178, ...A1);
  s += dot(...C) + dot(292, 155) + dot(405, 155);
  s += T("M", 388, 23) + T("N", 388, 267) + T("E", 417, 50) + T("D", 437, 125) + T("P", 437, 158) + T("A", 240, 108) + T("B", 252, 180) + T("C", 184, 135) + T("F", 294, 179) + T("B'", 50, 143) + T("A'", 50, 245);
  await save(s);
}

// 2023 concave mirror (top), convex mirror (bottom)
start("b2023", 621, 571, { fs: 23, sw: 2.2 });
{
  const C = [159, 123], A = [321, 77], P = [391, 123], E = [382, 60], A1 = [475, 37];
  let s = mirror(159, 123, 232, 45, 201, 1, 13);
  s += line(131, 123, 496, 123, { w: 2.2 });
  s += ray([132, 130.5], E) + ray(A, P) + ray(P, [295, 225]);
  s += dash(E, A1) + dash([404, 110], A1) + line(475, 123, 475, 41, { c: RAY, w: 2.6, dash: "5 6" }) + head(475, 60, 475, 40, { h: 15, c: RAY });
  s += ray([321, 123], A, { arrow: "end", w: 3.4, h: 16 });
  s += tip(199, 111.6, ...C) + tip(347, 69.6, ...E) + tip(368, 64, ...A) + tip(356, 100, ...P) + tip(341, 176, 295, 225);
  s += dot(...C) + dot(275, 123) + dot(...P);
  s += arc(391, 123, 15, 147, 180, { w: 1.6 }) + arc(391, 123, 12, 180, 227, { w: 1.6 });
  s += text("*i*", 369, 115, { s: 20 }) + text("*r*", 372, 133, { s: 20 });
  s += T("M", 364, 35) + T("E", 407, 40) + T("N", 361, 203) + T("A", 321, 62) + T("B", 321, 138) + T("C", 159, 106) + T("F", 276, 140) + T("P", 416, 138) + T("A'", 478, 22) + T("B'", 478, 138);
  s += line(63, 259, 560, 259, { c: GREY, w: 1.5 });
  const a = [55, 373.5], D = [353.1, 373.5], Q = [343.4, 415], c = [581, 449];
  s += mirror(581, 449, 240, 340, 547, -1, 13);
  s += line(30, 449, 621, 449, { w: 2.2 });
  s += ray(a, D, { w: 3.2 }) + ray(D, [225, 288], { w: 3.2 }) + ray(a, Q, { w: 3.2 }) + ray([55, 449], a, { w: 3.2, arrow: "end", h: 17 });
  s += dash([191, 321], c) + dash(D, [563, 514]) + dash(Q, c) + line(434.5, 449, 434.5, 432, { c: RAY, w: 2.6, dash: "5 6" }) + head(434.5, 445, 434.5, 428.5, { h: 12, c: RAY });
  s += tip(213, 373.5, ...D) + tip(282, 326, 225, 288) + tip(204, 394.9, ...Q) + tip(264, 403.5, ...a) + tip(132, 449, 341, 449, INK) + tip(266, 449, 55, 449, INK);
  s += dot(341, 449) + dot(466, 449) + dot(...c);
  s += arc(353.1, 373.5, 34, 146, 162, { w: 1.6 }) + arc(353.1, 373.5, 40, 162, 180, { w: 1.6 });
  s += text("*r*", 298, 347, { s: 20 }) + text("*i*", 300, 366.5, { s: 21 });
  s += T("M", 372, 321) + T("N", 372, 561) + T("A", 55, 359) + T("B", 55, 466) + T("P", 328, 465) + T("B'", 434, 465) + T("F", 466, 467) + T("C", 581, 470) + T("A'", 441, 412);
  await save(s);
}
